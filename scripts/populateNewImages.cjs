const fs = require("fs");
const path = require("path");
const DATA_FILE = path.join(__dirname, "../src/workoutData.js");
let content = fs.readFileSync(DATA_FILE, "utf-8");

const BASE = "https://wger.de";
const mapping = {
  "incline-barbell-press": `${BASE}/media/exercise-images/41/Incline-bench-press-1.png`,
  "close-grip-bench": `${BASE}/media/exercise-images/1897/9abec4e4-90ba-44f9-9e6e-5e35f7273078.png`,
  "diamond-push-up": `${BASE}/media/exercise-images/1086/b2ee8d9b-0480-4992-8494-c223b37c2696.jpg`,
  "cable-crossover-high": `${BASE}/media/exercise-images/71/Cable-crossover-2.png`,
  "cable-crossover-low": `${BASE}/media/exercise-images/1296/c42782fe-337a-44f4-9079-7f6dedab4885.png`,
  "dumbbell-floor-press": `${BASE}/media/exercise-images/1084/91dd5a95-1c45-46f2-a074-de41b6ad599b.jpg`,
  "dumbbell-pullover": `${BASE}/media/exercise-images/1634/9a4704d3-1b25-43e3-b244-3885f4d3db87.png`,
  "chest-dip": `${BASE}/media/exercise-images/194/34600351-8b0b-4cb0-8daa-583537be15b0.png`,
  "machine-chest-press": `${BASE}/media/exercise-images/1655/b263c968-e067-4750-916a-d8758a7df23e.webp`,
  "pec-deck": `${BASE}/media/exercise-images/98/Butterfly-machine-2.png`,
  "overhead-tricep-ext-db": `${BASE}/media/exercise-images/1336/ebf88217-df26-4ef7-94cb-f0c2220c6abe.webp`,
  "overhead-cable-ext": `${BASE}/media/exercise-images/1519/fab7f641-27d4-40b5-8edd-1a0a137bfd94.gif`,
  "rope-pushdown": `${BASE}/media/exercise-images/1900/a8243245-8f8f-4e2b-93ca-694d416cb11d.png`,
  "single-arm-pushdown": `${BASE}/media/exercise-images/659/a60452f1-e2ea-43fe-baa6-c1a2208d060c.png`,
  "bench-dip": `${BASE}/media/exercise-images/83/Bench-dips-1.png`,
  "preacher-curl": `${BASE}/media/exercise-images/193/Preacher-curl-3-1.png`,
  "incline-curl": `${BASE}/media/exercise-images/1192/651a4535-8210-4dbd-8f06-61d95fdd9963.png`,
  "cable-curl": `${BASE}/media/exercise-images/129/Standing-biceps-curl-1.png`,
  "concentration-curl": `${BASE}/media/exercise-images/1649/441cc0e5-eca2-4828-8b0a-a0e554abb2ff.jpg`,
  "chin-up": `${BASE}/media/exercise-images/181/Chin-ups-2.png`,
  "reverse-curl": `${BASE}/media/exercise-images/94/6dee2f60-aea2-4f2d-9bf6-aef50c4f9483.png`,
  "cable-hammer-curl": `${BASE}/media/exercise-images/138/Hammer-curls-with-rope-1.png`,
  "zottman-curl": `${BASE}/media/exercise-images/1225/39a0b7e7-9780-425d-84f5-56d10d1690ac.gif`,
  "reverse-fly-db": `${BASE}/media/exercise-images/822/74affc0d-03b6-4f33-b5f4-a822a2615f68.png`,
  "cable-lateral-raise": `${BASE}/media/exercise-images/1378/7c1fcf34-fb7e-45e7-a0c1-51f296235315.jpg`,
  "upright-row": `${BASE}/media/exercise-images/693/05c91bd2-7814-40b6-b2d1-51ae942b8321.png`,
  "landmine-press": `${BASE}/media/exercise-images/478/70a2d72c-a822-45f3-8de2-54ea85951b84.jpg`,
  "y-raise": `${BASE}/media/exercise-images/829/ad724e5c-b1ed-49e8-9279-a17545b0dd0b.png`,
  "dumbbell-shrug": `${BASE}/media/exercise-images/1645/9e730259-1dcd-4b5e-b4cc-9ebc0cfda75c.webp`,
  "chest-supported-row": `${BASE}/media/exercise-images/1283/e7262f70-7512-408a-8d00-4c499ef632fc.jpg`,
  "straight-arm-pulldown": `${BASE}/media/exercise-images/1726/2e7e541b-5f55-405a-ae78-3e71b3f42db4.png`,
  "cable-pullover": `${BASE}/media/exercise-images/1634/9a4704d3-1b25-43e3-b244-3885f4d3db87.png`,
  "t-bar-row": `${BASE}/media/exercise-images/106/T-bar-row-1.png`,
  "reverse-grip-row": `${BASE}/media/exercise-images/109/Barbell-rear-delt-row-1.png`,
  "band-row": `${BASE}/media/exercise-images/959/53a5e008-bc31-4ee0-9463-69a858c2ec18.png`,
  "bulgarian-split-squat": `${BASE}/media/exercise-images/988/6283b258-a4d7-4833-84f7-a38987022d3d.png`,
  "front-squat": `${BASE}/media/exercise-images/191/Front-squat-1-857x1024.png`,
  "single-leg-press": `${BASE}/media/exercise-images/371/d2136f96-3a43-4d4c-9944-1919c4ca1ce1.webp`,
  "hack-squat": `${BASE}/media/exercise-images/130/Narrow-stance-hack-squats-1-1024x721.png`,
  "machine-shoulder-press": `${BASE}/media/exercise-images/53/Shoulder-press-machine-2.png`,
  "machine-seated-row": `${BASE}/media/exercise-images/1770/b1ed4763-3b45-45bc-8248-9265c9238e9f.png`,
  "wide-grip-pulldown": `${BASE}/media/exercise-images/158/02e8a7c3-dc67-434e-a4bc-77fdecf84b49.webp`,
  "close-grip-pulldown": `${BASE}/media/exercise-images/1350/10d40662-86eb-4b7d-99f5-a7fba47bb660.webp`,
  "decline-sit-up": `${BASE}/media/exercise-images/56/Decline-crunch-1.png`,
  "clamshell": `${BASE}/media/exercise-images/1613/a851fe9d-771f-44da-82f0-799e02ae3fd1.jpg`,
  "hip-abduction": `${BASE}/media/exercise-images/1735/43bca7d9-2333-43f3-8554-2d0b39fa2a07.png`,
};

let updated = 0;
for (const [id, url] of Object.entries(mapping)) {
  const regex = new RegExp(
    `(id:\\s*"${id}"[\\s\\S]*?imageUrl:\\s*)null`
  );
  if (regex.test(content)) {
    content = content.replace(regex, `$1"${url}"`);
    updated++;
  }
}

fs.writeFileSync(DATA_FILE, content, "utf-8");
console.log(`Updated ${updated} new exercises with images.`);
