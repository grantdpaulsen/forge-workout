# FORGE — Workout Randomizer

A smart workout randomizer with muscle group targeting, equipment filtering, and auto-balanced exercise selection.

## Features

- Select target muscle groups (chest, back, legs, arms, shoulders, core, glutes, full body, cardio)
- Filter by available equipment
- Choose session duration (15–90 min)
- Set intensity level (Light → Max)
- Auto-generates a balanced workout — legs will never just give you 10 calf raises
- Exercise cards with sets, reps, rest periods, and how-to descriptions
- Image slots ready for scraper population
- Re-roll for a different workout with same parameters

## Project Structure

```
workout-randomizer/
├── src/
│   ├── App.jsx          — Main UI (config + results views)
│   ├── workoutData.js   — Exercise database + generation logic
│   └── index.css        — Full styling (industrial dark theme)
├── scripts/
│   └── scrapeImages.js  — Image scraper scaffold
├── public/
│   ├── index.html
│   └── images/          — Downloaded exercise images go here
└── vercel.json
```

## Setup

```bash
npm install
npm start
```

## Deploy to Vercel

```bash
# One-time setup
npm install -g vercel
vercel login

# Deploy
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deploys.

## Claude Code: Image Scraping

The exercise database in `src/workoutData.js` has `imageQuery` and `imageUrl` fields on every exercise. `imageUrl` starts as `null` — the scraper populates it.

### Recommended approach: ExerciseDB API

1. Go to https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb/
2. Subscribe to the free tier (1000 req/day)
3. Copy your RapidAPI key
4. Run:

```bash
EXERCISEDB_KEY=your_key_here node scripts/scrapeImages.js
```

The scraper will:
- Match exercise names to the ExerciseDB
- Download GIF animations of each exercise
- Save them to `public/images/`
- Update `imageUrl` fields in `workoutData.js`

### Alternative: Google Custom Search

```bash
GOOGLE_API_KEY=xxx GOOGLE_CSE_ID=xxx node scripts/scrapeImages.js
```

### Alternative: Direct imageUrl assignment

You can also manually set `imageUrl` for any exercise in `workoutData.js` to any valid URL (including hotlinks if you're not worried about hosting).

## Exercise Database

~50 exercises across all muscle groups:
- **Chest**: Bench press (barbell/dumbbell), incline press, push-ups, cable fly, dumbbell fly
- **Back**: Pull-ups, barbell row, dumbbell row, lat pulldown, cable row, face pull
- **Shoulders**: OHP, dumbbell press, lateral raise, front raise, Arnold press
- **Arms**: Barbell curl, hammer curl, tricep pushdown, skull crusher, dips
- **Core**: Plank, cable crunch, dead bug, hanging knee raise, ab wheel, Russian twist
- **Legs**: Back squat, goblet squat, RDL, leg press, leg curl, leg extension, lunges, calf raise
- **Glutes**: Hip thrust, glute bridge, sumo squat, cable kickback
- **Full Body**: Deadlift, kettlebell swing, burpee, clean & press
- **Cardio**: Jump rope, mountain climbers, box jump

## Adding Exercises

Add to the `EXERCISES` array in `workoutData.js`:

```js
{
  id: "unique-kebab-case-id",
  name: "Exercise Name",
  muscleGroups: ["chest"],          // primary
  secondaryMuscles: ["shoulders"],  // secondary
  equipment: ["dumbbells", "bench"],
  difficulty: 2,                    // 1=easy, 2=moderate, 3=hard
  sets: 3,
  reps: "10-12",                    // or null + duration (seconds)
  duration: null,
  restSecs: 90,
  description: "How to perform the exercise...",
  imageQuery: "descriptive search query for scraper",
  imageUrl: null,                   // populated by scraper
  category: "compound",            // compound|isolation|isometric|cardio|plyometric
}
```

## Muscle Group Balance Logic

The generator in `generateWorkout()` ensures balance:
- **Legs**: Forces coverage of quads, hamstrings, calves, and glutes (not all the same muscle)
- **Full Body**: Distributes across 6 major groups proportionally
- **Focused**: Allocates remaining exercises to requested groups evenly
- **Cardio finisher**: Added automatically for intensity 3-4 or when explicitly requested
