# NextSet

A simple workout log for beginner gym-goers. When you pick an exercise, NextSet shows what you lifted last time, so you can log your next sets without digging through notes.

## Features
- Pick an exercise from a fixed list: Bench Press, Squat, Deadlift, Overhead Press, Barbell Row, Lat Pulldown
- See the sets (weight x reps) from your most recent finished workout containing that exercise, or "No previous entry"
- Log weight and reps for each set, with input validation (weight above 0, reps a whole number of 1 or more)
- Finish a workout and review it in History
- Data persists in the browser's localStorage, with no accounts or backend
- Starts with hardcoded sample workouts so the previous-entry feature works immediately

## Not included
Accounts, cloud sync, workout recommendations, social features, templates, rest timer, and progress charts.

## Tech
- React Native with TypeScript (Expo), run as a web app
- Storage: localStorage
- No outside APIs

## How to run
**Option 1: Expo Snack**
1. Go to https://snack.expo.dev
2. Paste the contents of `App.tsx` into a file named `App.tsx`
3. Open the Web preview

**Option 2: Locally** (requires Node.js)
1. `npm install`
2. `npx expo start --web`

## How the previous-entry lookup works
`getPreviousEntry` ignores the current workout and any unfinished workouts. It sorts the remaining workouts by start time, newest first, and returns the sets for the chosen exercise from the first workout that contains it.

## Using the app
1. Tap **Start Workout** and choose an exercise.
2. Check the "Last time" card for your previous sets.
3. Enter weight and reps, then tap **Add Set**.
4. Tap **Finish Workout** to save it and see it in **History**.
5. Tap **Reset sample data** on the Home screen to restore the starting data.

## Changes from the original proposal
The proposal planned a mobile app with SQLite. Because of Git and Node setup problems on my computer, I built it for Expo Web and used localStorage instead. The core feature is unchanged.

## AI use
I used an AI assistant for code generation, debugging, and documentation. I reviewed and tested the generated code. See [AI_LOG.md](AI_LOG.md) for the full process log.

## Known limitations
- Fixed exercise list; no custom exercises
- Data is stored in one browser on one device
- No data export
- No automated tests yet
