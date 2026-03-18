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

function normalize(name) {
  return name.toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\b(dumbbell|barbell|cable|band|machine|kettlebell|resistance|single arm|single leg|seated|standing|lying|incline|decline)\b/g, "")
    .replace(/\s+/g, " ").trim();
}

function wordOverlap(a, b) {
  const wa = new Set(a.split(" ").filter(w => w.length > 2));
  const wb = new Set(b.split(" ").filter(w => w.length > 2));
  let score = 0;
  for (const w of wa) if (wb.has(w)) score++;
  if (a.includes(b) || b.includes(a)) score += 5;
  return score;
}

// Comprehensive manual mapping: our exercise ID → free-exercise-db ID
const MANUAL = {
  "barbell-bench-press": "Barbell_Bench_Press_-_Medium_Grip",
  "dumbbell-bench-press": "Dumbbell_Bench_Press",
  "incline-dumbbell-press": "Incline_Dumbbell_Press",
  "push-up": "Pushups",
  "cable-fly": "Cable_Crossover",
  "dumbbell-fly": "Dumbbell_Flyes",
  "decline-push-up": "Decline_Push-Up",
  "pull-up": "Pullups",
  "barbell-row": "Bent_Over_Barbell_Row",
  "dumbbell-row": "Bent_Over_Two-Dumbbell_Row",
  "lat-pulldown": "Wide-Grip_Lat_Pulldown",
  "cable-row": "Seated_Cable_Rows",
  "face-pull": "Face_Pull",
  "inverted-row": "Inverted_Row",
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
  "cable-crunch": "Cable_Crunch",
  "dead-bug": "Cross-Body_Crunch",
  "hanging-knee-raise": "Hanging_Leg_Raise",
  "ab-wheel-rollout": "Ab_Roller",
  "russian-twist": "Russian_Twist",
  "barbell-squat": "Barbell_Squat",
  "goblet-squat": "Goblet_Squat",
  "romanian-deadlift": "Romanian_Deadlift_With_Dumbbells",
  "leg-press": "Leg_Press",
  "leg-curl": "Lying_Leg_Curls",
  "leg-extension": "Leg_Extensions",
  "lunge": "Dumbbell_Lunges_Walking",
  "calf-raise": "Standing_Calf_Raises",
  "step-up": "Barbell_Step_Ups",
  "hip-thrust": "Barbell_Hip_Thrust",
  "glute-bridge": "Barbell_Glute_Bridge",
  "sumo-squat": "Sumo_Deadlift",
  "cable-kickback-glute": "Cable_Hip_Adduction",
  "deadlift": "Barbell_Deadlift",
  "kettlebell-swing": "One-Arm_Kettlebell_Swings",
  "burpee": "Burpee",
  "clean-and-press": "Clean_and_Press",
  "mountain-climbers": "Mountain_Climbers",
  "box-jump": "Box_Jump_Multiple_Response",
  // Push-up variations - EACH gets a DIFFERENT image
  "tempo-push-up": "Pushups_With_Feet_On_An_Exercise_Ball",
  "archer-push-up": "Ring_Push-Ups",
  "wide-push-up": "Push-Up_Wide",
  "diamond-push-up": "Close-Grip_Push-Up",
  "clap-push-up": "Clapping_Push-Up",
  "plyometric-push-up": "Clapping_Push-Up",
  "stagger-push-up": "Staggered_Push-Up",
  "pike-push-up": "Push-Ups_-_Close_Triceps_Position",
  "spiderman-push-up": "Pushups",
  "close-grip-push-up": "Close-Grip_Push-Up",
  // More specific mappings
  "incline-barbell-press": "Barbell_Incline_Bench_Press_-_Medium_Grip",
  "close-grip-bench": "Close-Grip_Barbell_Bench_Press",
  "dumbbell-floor-press": "Alternating_Floor_Press",
  "dumbbell-pullover": "Bent-Arm_Dumbbell_Pullover",
  "chest-dip": "Dips_-_Chest_Version",
  "cable-crossover-high": "Cable_Crossover",
  "cable-crossover-low": "Low_Cable_Crossover",
  "overhead-tricep-ext-db": "Standing_Dumbbell_Triceps_Extension",
  "overhead-cable-ext": "Cable_Overhead_Triceps_Extension",
  "tricep-kickback": "Tricep_Dumbbell_Kickback",
  "bench-dip": "Bench_Dips",
  "rope-pushdown": "Triceps_Pushdown_-_Rope_Attachment",
  "single-arm-pushdown": "Reverse_Grip_Triceps_Pushdown",
  "preacher-curl": "Preacher_Curl_-_With_Cable",
  "incline-curl": "Alternate_Incline_Dumbbell_Curl",
  "cable-curl": "Cable_Hammer_Curls_-_Rope_Attachment",
  "concentration-curl": "Concentration_Curls",
  "spider-curl": "Spider_Curl",
  "chin-up": "Chin-Up",
  "reverse-curl": "Dumbbell_Alternate_Bicep_Curl",
  "cable-hammer-curl": "Cable_Hammer_Curls_-_Rope_Attachment",
  "zottman-curl": "Zottman_Curl",
  "reverse-fly-db": "Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench",
  "cable-lateral-raise": "Bent_Over_Low-Pulley_Side_Lateral",
  "upright-row": "Upright_Barbell_Row",
  "landmine-press": "Barbell_Shoulder_Press",
  "y-raise": "Alternating_Deltoid_Raise",
  "dumbbell-shrug": "Barbell_Shrug",
  "chest-supported-row": "Incline_Dumbbell_Row",
  "straight-arm-pulldown": "Straight-Arm_Dumbbell_Pullover",
  "close-grip-pulldown": "Underhand_Cable_Pulldowns",
  "cable-pullover": "Straight-Arm_Dumbbell_Pullover",
  "t-bar-row": "Bent_Over_Two-Arm_Long_Bar_Row",
  "reverse-grip-row": "Reverse_Grip_Bent-Over_Rows",
  "wide-grip-pulldown": "Wide-Grip_Lat_Pulldown",
  "band-row": "Bent_Over_Barbell_Row",
  "bulgarian-split-squat": "Single_Leg_Squat",
  "front-squat": "Front_Barbell_Squat",
  "sissy-squat": "Barbell_Squat_To_A_Bench",
  "single-leg-press": "Leg_Press",
  "hack-squat": "Barbell_Hack_Squat",
  "cable-pull-through": "Pull_Through",
  "single-leg-hip-thrust": "Barbell_Hip_Thrust",
  "donkey-kick": "Glute_Kickback",
  "fire-hydrant": "Fire_Hydrant",
  "clamshell": "Clam",
  "bicycle-crunch": "Air_Bike",
  "v-up": "Jackknife_Sit-Up",
  "flutter-kick": "Flutter_Kicks",
  "pallof-press": "Pallof_Press_With_Rotation",
  "bear-crawl": "Bear_Crawl",
  "woodchop": "Cross-Body_Crunch",
  "hollow-hold": "Flat_Bench_Lying_Leg_Raise",
  "side-plank": "Side_Bridge",
  "toe-touch": "Toe_Touchers",
  "hanging-leg-raise": "Hanging_Leg_Raise",
  "decline-sit-up": "Decline_Crunch",
  "suitcase-carry": "Farmers_Walk",
  "high-knees": "High_Knee_Jog",
  "jumping-jacks": "Jumping_Jacks",
  "squat-jump": "Freehand_Jump_Squat",
  "skater-jump": "Side_To_Side_Skiers",
  "battle-ropes": "Battling_Ropes",
  "shuttle-run": "Shuttle_Run",
  "kettlebell-snatch": "Kettlebell_One-Arm_Snatch",
  "machine-chest-press": "Machine_Bench_Press",
  "pec-deck": "Butterfly",
  "machine-shoulder-press": "Machine_Shoulder_Press",
  "machine-seated-row": "Seated_Cable_Rows",
  "hip-abduction": "Thigh_Abductor",
  "band-pull-apart": "Band_Pull_Apart",
  "band-external-rotation": "External_Rotation",
  "wall-slide": "Shoulder_Stretch",
  "bird-dog": "Superman",
  "cat-cow": "Cat_Stretch",
  "terminal-knee-extension": "Leg_Extensions",
  "wall-sit": "Thigh_Abductor",
  "wrist-curl": "Wrist_Curl",
  "ankle-circle": "Ankle_Circles",
  // Tate press, JM press, etc
  "tate-press": "Tate_Press",
  "band-skull-crusher": "Band_Skull_Crusher",
  "bodyweight-skull-crusher": "Lying_Close-Grip_Barbell_Triceps_Extension_Behind_The_Head",
  "band-pushdown": "Triceps_Pushdown",
  "kettlebell-goblet-squat": "Goblet_Squat",
  "band-squat": "Barbell_Squat",
  "frog-pump": "Barbell_Glute_Bridge",
  "stir-the-pot": "Exercise_Ball_Crunch",
};

async function main() {
  console.log("Fetching free-exercise-db...");
  const exercises = await fetchJSON("https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json");
  console.log(`Loaded ${exercises.length} exercises`);

  // Build map: freeDB id → image URL
  const dbMap = {};
  for (const e of exercises) {
    if (e.images && e.images.length > 0) {
      dbMap[e.id] = `${BASE_URL}/${e.images[0]}`;
    }
  }

  // Also build normalized name → image for fuzzy matching
  const dbByNorm = exercises
    .filter(e => e.images && e.images.length > 0)
    .map(e => ({ norm: normalize(e.name), url: `${BASE_URL}/${e.images[0]}` }));

  let content = fs.readFileSync(DATA_FILE, "utf-8");

  // Extract all our exercise IDs
  const ourIds = [...content.matchAll(/id:\s*"([^"]+)"/g)].map(m => m[1]);
  // Also get names
  const ourNames = {};
  for (const m of content.matchAll(/id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"/g)) {
    ourNames[m[1]] = m[2];
  }

  let updated = 0;
  for (const id of ourIds) {
    let url = null;

    // Manual map
    if (MANUAL[id] && dbMap[MANUAL[id]]) {
      url = dbMap[MANUAL[id]];
    }

    // Fuzzy match
    if (!url && ourNames[id]) {
      const norm = normalize(ourNames[id]);
      let best = 0, bestUrl = null;
      for (const entry of dbByNorm) {
        const score = wordOverlap(norm, entry.norm);
        if (score > best) { best = score; bestUrl = entry.url; }
      }
      if (best >= 2) url = bestUrl;
    }

    if (url) {
      // Replace imageUrl regardless of current value (null or wger URL)
      const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(
        `(id:\\s*"${escaped}"[\\s\\S]*?imageUrl:\\s*)(?:null|"[^"]*")`
      );
      const before = content;
      content = content.replace(regex, `$1"${url}"`);
      if (content !== before) updated++;
    }
  }

  fs.writeFileSync(DATA_FILE, content, "utf-8");
  console.log(`Updated ${updated}/${ourIds.length} exercises with free-exercise-db images`);
}

main().catch(console.error);
