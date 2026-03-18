#!/usr/bin/env node
// One-time script to populate imageUrl fields from wger.de open exercise database
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../src/workoutData.js");
let content = fs.readFileSync(DATA_FILE, "utf-8");

const BASE = "https://wger.de";
const mapping = {
  "barbell-bench-press": `${BASE}/media/exercise-images/192/Bench-press-1.png`,
  "dumbbell-bench-press": `${BASE}/media/exercise-images/97/Dumbbell-bench-press-1.png`,
  "incline-dumbbell-press": `${BASE}/media/exercise-images/1277/9f3c7817-3e3d-417d-8b08-2c0a1aa5fe03.jpg`,
  "push-up": `${BASE}/media/exercise-images/1551/a6a9e561-3965-45c6-9f2b-ee671e1a3a45.png`,
  "cable-fly": `${BASE}/media/exercise-images/122/Incline-cable-flyes-1.png`,
  "dumbbell-fly": `${BASE}/media/exercise-images/238/2fc242d3-5bdd-4f97-99bd-678adb8c96fc.png`,
  "decline-push-up": `${BASE}/media/exercise-images/1112/81f40bee-4adf-4317-8476-1a87706e3031.png`,
  "pull-up": `${BASE}/media/exercise-images/475/b0554016-16fd-4dbe-be47-a2a17d16ae0e.jpg`,
  "barbell-row": `${BASE}/media/exercise-images/109/Barbell-rear-delt-row-1.png`,
  "dumbbell-row": `${BASE}/media/exercise-images/1637/a1fbe83a-a3e5-49f6-a2c2-5d5b533c2be8.png`,
  "lat-pulldown": `${BASE}/media/exercise-images/158/02e8a7c3-dc67-434e-a4bc-77fdecf84b49.webp`,
  "cable-row": `${BASE}/media/exercise-images/1117/e74255c0-67a0-4309-b78d-2d79e6ff8c11.png`,
  "face-pull": `${BASE}/media/exercise-images/1732/d13b9adb-968e-4f73-95e6-b16690bcf616.jpg`,
  "inverted-row": `${BASE}/media/exercise-images/1198/864906ac-4ac7-4e52-a886-c6bb97950a9f.jpg`,
  "overhead-press": `${BASE}/media/exercise-images/1893/7dbad19e-0616-41fd-9d7d-3e21649c0eea.png`,
  "dumbbell-shoulder-press": `${BASE}/media/exercise-images/123/dumbbell-shoulder-press-large-1.png`,
  "lateral-raise": `${BASE}/media/exercise-images/148/lateral-dumbbell-raises-large-2.png`,
  "front-raise": `${BASE}/media/exercise-images/256/b7def5bc-2352-499b-b9e5-fff741003831.png`,
  "arnold-press": `${BASE}/media/exercise-images/1337/981ec266-966e-4e16-8e9a-7b1c04979039.webp`,
  "barbell-curl": `${BASE}/media/exercise-images/74/Bicep-curls-1.png`,
  "dumbbell-curl": `${BASE}/media/exercise-images/81/Biceps-curl-1.png`,
  "hammer-curl": `${BASE}/media/exercise-images/86/Bicep-hammer-curl-1.png`,
  "tricep-pushdown": `${BASE}/media/exercise-images/1185/c5ca283d-8958-4fd8-9d59-a3f52a3ac66b.jpg`,
  "skull-crusher": `${BASE}/media/exercise-images/84/Lying-close-grip-triceps-press-to-chin-1.png`,
  "dips": `${BASE}/media/exercise-images/194/34600351-8b0b-4cb0-8daa-583537be15b0.png`,
  "plank": `${BASE}/media/exercise-images/458/b7bd9c28-9f1d-4647-bd17-ab6a3adf5770.png`,
  "cable-crunch": `${BASE}/media/exercise-images/91/Crunches-1.png`,
  "hanging-knee-raise": `${BASE}/media/exercise-images/125/Leg-raises-2.png`,
  "russian-twist": `${BASE}/media/exercise-images/1079/bdacc8ed-8fb0-4684-a28d-0348ec098bdf.jpg`,
  "barbell-squat": `${BASE}/media/exercise-images/191/Front-squat-1-857x1024.png`,
  "goblet-squat": `${BASE}/media/exercise-images/203/1c052351-2af0-4227-aeb0-244008e4b0a8.jpeg`,
  "romanian-deadlift": `${BASE}/media/exercise-images/1750/c5ff74e1-b494-4df0-a13f-89c630b88ef9.webp`,
  "leg-press": `${BASE}/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp`,
  "leg-curl": `${BASE}/media/exercise-images/364/b318dde9-f5f2-489f-940a-cd864affb9e3.png`,
  "leg-extension": `${BASE}/media/exercise-images/369/78c915d1-e46d-4d30-8124-65d68664c3ef.png`,
  "lunge": `${BASE}/media/exercise-images/113/Walking-lunges-1.png`,
  "calf-raise": `${BASE}/media/exercise-images/622/9a429bd0-afd3-4ad0-8043-e9beec901c81.jpeg`,
  "step-up": `${BASE}/media/exercise-images/984/5c7ffe68-e7b2-47f3-a22a-f9cc28640432.png`,
  "hip-thrust": `${BASE}/media/exercise-images/1642/a81ad922-caf5-47f8-99b4-640cb0717436.webp`,
  "glute-bridge": `${BASE}/media/exercise-images/1614/7f3cfae2-e062-4211-9a6b-5a10851ce7f4.jpg`,
  "sumo-squat": `${BASE}/media/exercise-images/1653/c10c4e17-1e14-4cf9-930b-cc3a614f15dd.webp`,
  "cable-kickback": `${BASE}/media/exercise-images/1131/3bcf3024-2dcc-4995-9694-55aa2c2e4a9a.png`,
  "deadlift": `${BASE}/media/exercise-images/184/1709c405-620a-4d07-9658-fade2b66a2df.jpeg`,
  "kettlebell-swing": `${BASE}/media/exercise-images/1612/3dc33f57-2786-4305-8b91-e011d7055923.jpg`,
  "clean-and-press": `${BASE}/media/exercise-images/1901/046f0f42-0ed5-48c5-a9ee-41de25e3b6a0.png`,
  "burpee": `${BASE}/media/exercise-images/1554/49207a62-8799-4b47-8c0b-7bde02926f3d.png`,
};

let updated = 0;
for (const [id, url] of Object.entries(mapping)) {
  const escapedId = id.replace(/-/g, "\\-");
  const regex = new RegExp(
    `(id:\\s*"${escapedId}"[\\s\\S]*?imageUrl:\\s*)null`
  );
  if (regex.test(content)) {
    content = content.replace(regex, `$1"${url}"`);
    updated++;
    console.log(`  ✅ ${id}`);
  } else {
    console.log(`  ⚠️  ${id} — not found or already set`);
  }
}

fs.writeFileSync(DATA_FILE, content, "utf-8");
console.log(`\nDone! Updated ${updated} exercises with images.`);
