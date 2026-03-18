const fs = require("fs");
const path = require("path");
const DATA_FILE = path.join(__dirname, "../src/workoutData.js");
let content = fs.readFileSync(DATA_FILE, "utf-8");

// Bicep exercises: change muscleGroups "arms" → "biceps"
const bicepIds = ["barbell-curl", "dumbbell-curl", "hammer-curl", "wrist-curl"];
// Tricep exercises: change muscleGroups "arms" → "triceps"
const tricepIds = ["tricep-pushdown", "skull-crusher", "dips"];

// Secondary muscle references: exercises that list "arms" as secondary
// should be split into whichever is relevant
const secondaryBiceps = ["pull-up", "barbell-row", "dumbbell-row", "lat-pulldown", "cable-row", "inverted-row", "deadlift"];
const secondaryTriceps = ["barbell-bench-press", "dumbbell-bench-press", "incline-dumbbell-press", "push-up", "decline-push-up",
  "overhead-press", "dumbbell-shoulder-press", "arnold-press", "clean-and-press", "machine-chest-press", "machine-shoulder-press"];
const secondaryBoth = ["burpee"];

for (const id of bicepIds) {
  const re = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?muscleGroups:\\s*\\[)"arms"`, "");
  content = content.replace(re, `$1"biceps"`);
}
for (const id of tricepIds) {
  const re = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?muscleGroups:\\s*\\[)"arms"`, "");
  content = content.replace(re, `$1"triceps"`);
}
for (const id of secondaryBiceps) {
  const re = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?secondaryMuscles:\\s*\\[[^\\]]*)("arms")`, "");
  content = content.replace(re, `$1"biceps"`);
}
for (const id of secondaryTriceps) {
  const re = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?secondaryMuscles:\\s*\\[[^\\]]*)("arms")`, "");
  content = content.replace(re, `$1"triceps"`);
}
for (const id of secondaryBoth) {
  const re = new RegExp(`(id:\\s*"${id}"[\\s\\S]*?secondaryMuscles:\\s*\\[[^\\]]*)("arms")`, "");
  content = content.replace(re, `$1"biceps", "triceps"`);
}

fs.writeFileSync(DATA_FILE, content, "utf-8");
console.log("Done! Split arms into biceps/triceps.");
