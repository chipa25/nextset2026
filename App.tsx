import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const EXERCISES = ['Bench Press', 'Squat', 'Deadlift', 'Overhead Press', 'Barbell Row', 'Lat Pulldown'];

type SetRow = { exercise: string; setNumber: number; weight: number; reps: number };
type Workout = { id: number; startedAt: string; finishedAt?: string; sets: SetRow[] };

const SEED: Workout[] = [
  {
    id: 1, startedAt: '2026-11-20T17:00:00Z', finishedAt: '2026-11-20T18:00:00Z',
    sets: [
      { exercise: 'Bench Press', setNumber: 1, weight: 95, reps: 10 },
      { exercise: 'Bench Press', setNumber: 2, weight: 95, reps: 8 },
      { exercise: 'Bench Press', setNumber: 3, weight: 95, reps: 6 },
      { exercise: 'Squat', setNumber: 1, weight: 135, reps: 8 },
      { exercise: 'Squat', setNumber: 2, weight: 135, reps: 8 },
    ],
  },
  {
    id: 2, startedAt: '2026-11-24T17:00:00Z', finishedAt: '2026-11-24T18:00:00Z',
    sets: [
      { exercise: 'Bench Press', setNumber: 1, weight: 100, reps: 8 },
      { exercise: 'Bench Press', setNumber: 2, weight: 100, reps: 7 },
      { exercise: 'Deadlift', setNumber: 1, weight: 185, reps: 5 },
    ],
  },
];

const KEY = 'nextset_workouts';
const store: any = (globalThis as any).localStorage;

function load(): Workout[] {
  try {
    const raw = store?.getItem(KEY);
    return raw ? JSON.parse(raw) : SEED;
  } catch {
    return SEED;
  }
}
function save(w: Workout[]) {
  try { store?.setItem(KEY, JSON.stringify(w)); } catch {}
}

// Sets from the most recent finished workout (other than the current one) containing this exercise
function getPreviousEntry(workouts: Workout[], exercise: string, currentId: number): SetRow[] {
  const past = workouts
    .filter(w => w.id !== currentId && w.finishedAt)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  for (const w of past) {
    const sets = w.sets.filter(s => s.exercise === exercise);
    if (sets.length) return sets.sort((a, b) => a.setNumber - b.setNumber);
  }
  return [];
}

export default function App() {
  const [screen, setScreen] = useState<'home' | 'workout' | 'history'>('home');
  const [workouts, setWorkouts] = useState<Workout[]>(load);
  const [current, setCurrent] = useState<Workout | null>(null);
  const [exercise, setExercise] = useState(EXERCISES[0]);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { save(workouts); }, [workouts]);

  const startWorkout = () => {
    const id = Math.max(0, ...workouts.map(w => w.id)) + 1;
    setCurrent({ id, startedAt: new Date().toISOString(), sets: [] });
    setExercise(EXERCISES[0]);
    setWeight(''); setReps(''); setError('');
    setScreen('workout');
  };

  const addSet = () => {
    const w = parseFloat(weight);
    const r = Number(reps);
    if (!(w > 0)) return setError('Weight must be greater than 0.');
    if (!Number.isInteger(r) || r < 1) return setError('Reps must be a whole number of 1 or more.');
    if (!current) return;
    const n = current.sets.filter(s => s.exercise === exercise).length + 1;
    setCurrent({ ...current, sets: [...current.sets, { exercise, setNumber: n, weight: w, reps: r }] });
    setReps(''); setError('');
  };

  const finishWorkout = () => {
    if (!current) return;
    if (current.sets.length === 0) return setError('Add at least one set before finishing.');
    setWorkouts([...workouts, { ...current, finishedAt: new Date().toISOString() }]);
    setCurrent(null);
    setScreen('history');
  };

  const resetData = () => setWorkouts(SEED);

  if (screen === 'home') {
    return (
      <View style={s.container}>
        <Text style={s.title}>NextSet</Text>
        <Text style={s.sub}>See what you lifted last time.</Text>
        <TouchableOpacity style={s.btn} onPress={startWorkout}><Text style={s.btnText}>Start Workout</Text></TouchableOpacity>
        <TouchableOpacity style={s.btnAlt} onPress={() => setScreen('history')}><Text style={s.btnAltText}>History</Text></TouchableOpacity>
        <TouchableOpacity onPress={resetData}><Text style={s.link}>Reset sample data</Text></TouchableOpacity>
      </View>
    );
  }

  if (screen === 'history') {
    const done = workouts.filter(w => w.finishedAt).sort((a, b) => b.startedAt.localeCompare(a.startedAt));
    return (
      <ScrollView contentContainerStyle={s.container}>
        <Text style={s.title}>History</Text>
        {done.length === 0 && <Text style={s.sub}>No finished workouts yet.</Text>}
        {done.map(w => (
          <View key={w.id} style={s.card}>
            <Text style={s.cardTitle}>{new Date(w.startedAt).toLocaleDateString()}</Text>
            {EXERCISES.filter(e => w.sets.some(x => x.exercise === e)).map(e => (
              <View key={e} style={{ marginTop: 6 }}>
                <Text style={s.bold}>{e}</Text>
                {w.sets.filter(x => x.exercise === e).map(x => (
                  <Text key={x.setNumber}>Set {x.setNumber}: {x.weight} x {x.reps}</Text>
                ))}
              </View>
            ))}
          </View>
        ))}
        <TouchableOpacity style={s.btnAlt} onPress={() => setScreen('home')}><Text style={s.btnAltText}>Back</Text></TouchableOpacity>
      </ScrollView>
    );
  }

  const prev = current ? getPreviousEntry(workouts, exercise, current.id) : [];
  const thisExerciseSets = current ? current.sets.filter(x => x.exercise === exercise) : [];

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.title}>Workout</Text>

      <View style={s.row}>
        {EXERCISES.map(e => (
          <TouchableOpacity key={e} style={[s.chip, e === exercise && s.chipOn]} onPress={() => setExercise(e)}>
            <Text style={e === exercise ? s.chipTextOn : s.chipText}>{e}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>Last time: {exercise}</Text>
        {prev.length === 0 ? <Text>No previous entry</Text> :
          prev.map(x => <Text key={x.setNumber}>Set {x.setNumber}: {x.weight} x {x.reps}</Text>)}
      </View>

      <View style={s.row}>
        <TextInput style={s.input} placeholder="Weight" keyboardType="numeric" value={weight} onChangeText={setWeight} />
        <TextInput style={s.input} placeholder="Reps" keyboardType="numeric" value={reps} onChangeText={setReps} />
      </View>
      {error ? <Text style={s.error}>{error}</Text> : null}
      <TouchableOpacity style={s.btn} onPress={addSet}><Text style={s.btnText}>Add Set</Text></TouchableOpacity>

      <View style={s.card}>
        <Text style={s.cardTitle}>Today: {exercise}</Text>
        {thisExerciseSets.length === 0 ? <Text>No sets yet</Text> :
          thisExerciseSets.map(x => <Text key={x.setNumber}>Set {x.setNumber}: {x.weight} x {x.reps}</Text>)}
      </View>

      <TouchableOpacity style={s.btn} onPress={finishWorkout}><Text style={s.btnText}>Finish Workout</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => { setCurrent(null); setError(''); setScreen('home'); }}>
        <Text style={s.link}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, paddingTop: 50, maxWidth: 600, width: '100%', alignSelf: 'center' },
  title: { fontSize: 28, fontWeight: '700', marginBottom: 6 },
  sub: { color: '#555', marginBottom: 20 },
  btn: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center', marginVertical: 8 },
  btnText: { color: '#fff', fontWeight: '600' },
  btnAlt: { borderWidth: 1, borderColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center', marginVertical: 8 },
  btnAltText: { color: '#2563eb', fontWeight: '600' },
  link: { color: '#2563eb', textAlign: 'center', marginTop: 12 },
  card: { backgroundColor: '#f3f4f6', padding: 12, borderRadius: 8, marginVertical: 8 },
  cardTitle: { fontWeight: '700', marginBottom: 4 },
  bold: { fontWeight: '600' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 8 },
  chip: { borderWidth: 1, borderColor: '#9ca3af', borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 },
  chipOn: { backgroundColor: '#2563eb', borderColor: '#2563eb' },
  chipText: { color: '#111' },
  chipTextOn: { color: '#fff' },
  input: { flex: 1, minWidth: 120, borderWidth: 1, borderColor: '#9ca3af', borderRadius: 8, padding: 10 },
  error: { color: '#b91c1c', marginVertical: 4 },
});