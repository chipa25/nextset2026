# AI Process Log

## Week 1 (Nov 24, 2026 - Nov 30, 2026)
- **Task:** Set up the project environment, build a first working version of NextSet, and write the repo documentation.
- **Tool used:** [Name the tool, e.g. Perplexity AI assistant. Note that the proposal planned OpenCode with MiMo-V2.6-Flash Free.]
- **Prompts (summary):**
  - Gave the AI my project proposal and asked for a starter code.
  - Asked for the whole app on Expo Web with hardcoded data and no authentication, after Git would not install.
- **What the AI produced:** A demo script, a first database layer using expo-sqlite, then a single-file `App.tsx` with Home, Workout, and History screens, a fixed exercise list, seeded sample workouts, input validation, and localStorage saving.
- **What I changed or rejected, and why:**
  - Switched from SQLite and mobile to localStorage and Expo Web, because Git would not install on my Windows computer.
- **Bugs and problems:**
  - `git --version` was not recognized in PowerShell, so Git was not installed.
  - The Git installer did nothing when opened, and a file could not be deleted because the installer was still running. The winget install waited on the admin prompt.
  - Pasting TypeScript into Snack's default `App.js` gave a parsing error at line 31. Renaming it to `App.tsx` fixed it.
- **How I tested it:** Ran the app in Snack on my phone and in the web preview. Results for each check: previous entry showed for Bench Press, sets added, bad input showed an error, finish went to History, a second workout showed the new previous entry, a new exercise showed "No previous entry".
- **What I learned:** I learned that the "previous entry" feature depends on how the data is filtered and sorted. The getPreviousEntry function skips the current and unfinished workouts, sorts the rest from newest to oldest, and returns the sets from the first workout that includes the chosen exercise. I also learned that a fixed exercise list prevents spelling mismatches like "Bench press" versus "bench", which would break the lookup, and that TypeScript syntax only works in a .tsx file, so pasting it into App.js caused a parsing error.

## Week 2 (Nov 30 , 2026 - )
- **Task:**
- **Prompts (summary):**
- **What the AI produced:**
- **What I changed or rejected, and why:**
- **Bugs and problems:**
- **How I tested it:**
- **What I learned:**
