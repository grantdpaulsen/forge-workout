#!/usr/bin/env node
// One-time script to add riskAreas and machineType to each exercise
const fs = require("fs");
const path = require("path");

const DATA_FILE = path.join(__dirname, "../src/workoutData.js");
let content = fs.readFileSync(DATA_FILE, "utf-8");

// Map exercise ID → riskAreas (body parts this exercise stresses)
const riskMap = {
  "barbell-bench-press":    '["shoulder", "wrist"]',
  "dumbbell-bench-press":   '["shoulder"]',
  "incline-dumbbell-press": '["shoulder"]',
  "push-up":                '["wrist", "shoulder"]',
  "cable-fly":              '["shoulder"]',
  "dumbbell-fly":           '["shoulder"]',
  "decline-push-up":        '["wrist", "shoulder"]',
  "pull-up":                '["shoulder", "elbow"]',
  "barbell-row":            '["lower-back", "wrist"]',
  "dumbbell-row":           '["lower-back"]',
  "lat-pulldown":           '["shoulder"]',
  "cable-row":              '[]',
  "face-pull":              '[]',
  "inverted-row":           '["wrist"]',
  "overhead-press":         '["shoulder", "lower-back"]',
  "dumbbell-shoulder-press":'["shoulder"]',
  "lateral-raise":          '["shoulder"]',
  "front-raise":            '["shoulder"]',
  "arnold-press":           '["shoulder"]',
  "barbell-curl":           '["wrist", "elbow"]',
  "dumbbell-curl":          '["elbow"]',
  "hammer-curl":            '["elbow"]',
  "tricep-pushdown":        '["elbow"]',
  "skull-crusher":          '["elbow", "wrist"]',
  "dips":                   '["shoulder", "elbow"]',
  "plank":                  '["wrist", "shoulder"]',
  "cable-crunch":           '["lower-back"]',
  "dead-bug":               '[]',
  "hanging-knee-raise":     '["shoulder"]',
  "ab-wheel-rollout":       '["shoulder", "lower-back"]',
  "russian-twist":          '["lower-back"]',
  "barbell-squat":          '["knee", "lower-back"]',
  "goblet-squat":           '["knee"]',
  "romanian-deadlift":      '["lower-back"]',
  "leg-press":              '["knee"]',
  "leg-curl":               '["knee"]',
  "leg-extension":          '["knee"]',
  "lunge":                  '["knee"]',
  "calf-raise":             '["ankle"]',
  "step-up":                '["knee", "ankle"]',
  "hip-thrust":             '["lower-back"]',
  "glute-bridge":           '[]',
  "sumo-squat":             '["knee", "hip"]',
  "cable-kickback":         '["ankle"]',
  "deadlift":               '["lower-back", "knee"]',
  "kettlebell-swing":       '["lower-back"]',
  "burpee":                 '["wrist", "knee", "shoulder"]',
  "clean-and-press":        '["shoulder", "wrist", "lower-back"]',
  "jump-rope":              '["ankle", "knee"]',
  "mountain-climbers":      '["wrist", "shoulder"]',
  "box-jump":               '["knee", "ankle"]',
};

// Map exercises that use generic "machine" to specific machine types
const machineMap = {
  "lat-pulldown":   "lat-pulldown",
  "leg-press":      "leg-press",
  "leg-curl":       "leg-curl",
  "leg-extension":  "leg-extension",
  "calf-raise":     "calf-raise",
};

let updated = 0;

for (const [id, riskAreas] of Object.entries(riskMap)) {
  const escapedId = id.replace(/-/g, "\\-");
  // Add riskAreas after the category line
  const regex = new RegExp(
    `(id:\\s*"${escapedId}"[\\s\\S]*?category:\\s*"[^"]*")`,
  );
  const match = content.match(regex);
  if (match && !content.includes(`id: "${id}"`) || !match) {
    // Try without escaped dashes
    const regex2 = new RegExp(
      `(id:\\s*"${id}"[\\s\\S]*?category:\\s*"[^"]*")`
    );
    const match2 = content.match(regex2);
    if (match2 && !match2[0].includes("riskAreas")) {
      const machineType = machineMap[id] ? `,\n    machineType: "${machineMap[id]}"` : "";
      content = content.replace(regex2, `$1,\n    riskAreas: ${riskAreas}${machineType}`);
      updated++;
    }
  } else if (match && !match[0].includes("riskAreas")) {
    const machineType = machineMap[id] ? `,\n    machineType: "${machineMap[id]}"` : "";
    content = content.replace(regex, `$1,\n    riskAreas: ${riskAreas}${machineType}`);
    updated++;
  }
}

fs.writeFileSync(DATA_FILE, content, "utf-8");
console.log(`Done! Updated ${updated} exercises with riskAreas metadata.`);
