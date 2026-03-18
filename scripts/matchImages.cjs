const fs = require("fs");
const path = require("path");
const https = require("https");

const DATA_FILE = path.join(__dirname, "../src/workoutData.js");
const BASE_URL = "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises";

function fetchJSON(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = "";
      res.on("data", (c) => data += c);
      res.on("end", () => resolve(JSON.parse(data)));
    }).on("error", reject);
  });
}

// Normalize a name for matching
function normalize(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\b(dumbbell|barbell|cable|band|machine|kettlebell|resistance|single arm|single leg)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Compute similarity score (number of matching words)
function similarity(a, b) {
  const wordsA = new Set(a.split(" "));
  const wordsB = new Set(b.split(" "));
  let matches = 0;
  for (const w of wordsA) if (wordsB.has(w) && w.length > 2) matches++;
  // Bonus for exact substring match
  if (a.includes(b) || b.includes(a)) matches += 3;
  return matches;
}

async function main() {
  console.log("Fetching free-exercise-db...");
  const exercises = await fetchJSON("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json");
  console.log(`Loaded ${exercises.length} exercises from free-exercise-db`);

  // Build lookup: normalized name → {id, images}
  const db = exercises
    .filter(e => e.images && e.images.length > 0)
    .map(e => ({
      id: e.id,
      name: e.name,
      norm: normalize(e.name),
      imageUrl: `${BASE_URL}/${e.images[0]}`,
    }));
  console.log(`${db.length} exercises have images`);

  // Read our workoutData.js and extract exercise IDs and names
  let content = fs.readFileSync(DATA_FILE, "utf-8");

  const ourExercises = [...content.matchAll(/id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"/g)]
    .map(m => ({ id: m[1], name: m[2] }));
  console.log(`Found ${ourExercises.length} exercises in our database`);

  // Manual overrides for common exercises
  const manualMap = {
    "barbell-bench-press": "Barbell_Bench_Press_-_Medium_Grip",
    "dumbbell-bench-press": "Dumbbell_Bench_Press",
    "incline-dumbbell-press": "Incline_Dumbbell_Press",
    "push-up": "Pushups",
    "decline-push-up": "Decline_Push-Up",
    "pull-up": "Pullups",
    "chin-up": "Chin-Up",
    "barbell-row": "Bent_Over_Barbell_Row",
    "dumbbell-row": "Bent_Over_Two-Dumbbell_Row",
    "lat-pulldown": "Wide-Grip_Lat_Pulldown",
    "cable-row": "Seated_Cable_Rows",
    "face-pull": "Face_Pull",
    "overhead-press": "Barbell_Shoulder_Press",
    "dumbbell-shoulder-press": "Dumbbell_Shoulder_Press",
    "lateral-raise": "Side_Lateral_Raise",
    "front-raise": "Front_Dumbbell_Raise",
    "arnold-press": "Arnold_Dumbbell_Press",
    "barbell-curl": "Barbell_Curl",
    "dumbbell-curl": "Dumbbell_Bicep_Curl",
    "hammer-curl": "Hammer_Curls",
    "tricep-pushdown": "Triceps_Pushdown",
    "skull-crusher": "Lying_Triceps_Press",
    "dips": "Dips_-_Triceps_Version",
    "plank": "Plank",
    "russian-twist": "Russian_Twist",
    "barbell-squat": "Barbell_Squat",
    "goblet-squat": "Goblet_Squat",
    "romanian-deadlift": "Romanian_Deadlift_With_Dumbbells",
    "leg-press": "Leg_Press",
    "leg-curl": "Lying_Leg_Curls",
    "leg-extension": "Leg_Extensions",
    "lunge": "Dumbbell_Lunges_Walking",
    "calf-raise": "Standing_Calf_Raises",
    "hip-thrust": "Barbell_Hip_Thrust",
    "glute-bridge": "Barbell_Glute_Bridge",
    "deadlift": "Barbell_Deadlift",
    "kettlebell-swing": "Kettlebell_Sumo_Deadlift_High_Pull",
    "burpee": "Burpee",
    "clean-and-press": "Clean_and_Press",
    "mountain-climbers": "Mountain_Climbers",
    "box-jump": "Box_Jump_Multiple_Response",
    "incline-barbell-press": "Barbell_Incline_Bench_Press_-_Medium_Grip",
    "close-grip-bench": "Close-Grip_Barbell_Bench_Press",
    "preacher-curl": "Preacher_Curl_-_With_Cable",
    "concentration-curl": "Concentration_Curls",
    "cable-fly": "Cable_Crossover",
    "dumbbell-fly": "Dumbbell_Flyes",
    "cable-crunch": "Cable_Crunch",
    "hanging-knee-raise": "Hanging_Leg_Raise",
    "ab-wheel-rollout": "Ab_Roller",
    "inverted-row": "Inverted_Row",
    "sumo-squat": "Sumo_Deadlift",
    "step-up": "Barbell_Step_Ups",
    "spider-curl": "Spider_Curl",
    "reverse-fly-db": "Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench",
    "upright-row": "Upright_Barbell_Row",
    "t-bar-row": "Bent_Over_Two-Arm_Long_Bar_Row",
    "bulgarian-split-squat": "Single_Leg_Squat",
    "front-squat": "Front_Barbell_Squat",
    "bench-dip": "Bench_Dips",
    "diamond-push-up": "Close-Grip_Push-Up",
    "chest-dip": "Dips_-_Chest_Version",
    "dumbbell-pullover": "Bent-Arm_Dumbbell_Pullover",
    "bicycle-crunch": "Air_Bike",
    "v-up": "Jackknife_Sit-Up",
    "hack-squat": "Barbell_Hack_Squat",
    "wide-push-up": "Push-Up_Wide",
    "reverse-curl": "Barbell_Curl",
    "overhead-tricep-ext-db": "Standing_Dumbbell_Triceps_Extension",
    "tricep-kickback": "Tricep_Dumbbell_Kickback",
    "cable-crossover-high": "Cable_Crossover",
    "cable-crossover-low": "Cable_Crossover",
    "rope-pushdown": "Triceps_Pushdown_-_Rope_Attachment",
    "dumbbell-floor-press": "Alternating_Floor_Press",
    "dead-bug": "Cross-Body_Crunch",
    "cable-lateral-raise": "Bent_Over_Low-Pulley_Side_Lateral",
    "straight-arm-pulldown": "Straight-Arm_Dumbbell_Pullover",
    "bird-dog": "Superman",
    "wall-sit": "Thigh_Abductor",
    "jumping-jacks": "Jumping_Jacks",
    "high-knees": "High_Knee_Jog",
    "squat-jump": "Freehand_Jump_Squat",
    "kettlebell-snatch": "Kettlebell_One-Arm_Snatch",
    "close-grip-push-up": "Close-Grip_Push-Up",
  };

  // Build ID → image URL map from free-exercise-db
  const dbById = {};
  for (const e of db) dbById[e.id] = e.imageUrl;

  let updated = 0;
  let matched = 0;

  for (const { id, name } of ourExercises) {
    let imageUrl = null;

    // Try manual map first
    if (manualMap[id] && dbById[manualMap[id]]) {
      imageUrl = dbById[manualMap[id]];
    }

    // Try fuzzy match
    if (!imageUrl) {
      const norm = normalize(name);
      let bestScore = 0;
      let bestMatch = null;
      for (const entry of db) {
        const score = similarity(norm, entry.norm);
        if (score > bestScore) {
          bestScore = score;
          bestMatch = entry;
        }
      }
      if (bestScore >= 2 && bestMatch) {
        imageUrl = bestMatch.imageUrl;
      }
    }

    if (imageUrl) {
      matched++;
      // Replace the imageUrl for this exercise
      const regex = new RegExp(
        `(id:\\s*"${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?imageUrl:\\s*)"[^"]*"|` +
        `(id:\\s*"${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?imageUrl:\\s*)null`
      );
      const newContent = content.replace(regex, (match, g1, g2) => {
        updated++;
        return (g1 || g2) + `"${imageUrl}"`;
      });
      if (newContent !== content) content = newContent;
    }
  }

  fs.writeFileSync(DATA_FILE, content, "utf-8");
  console.log(`\nMatched: ${matched}/${ourExercises.length}`);
  console.log(`Updated: ${updated} image URLs`);
  console.log("Done!");
}

main().catch(console.error);
