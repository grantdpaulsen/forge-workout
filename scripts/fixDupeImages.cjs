const fs = require("fs");
let content = fs.readFileSync("src/workoutData.js", "utf-8");

// Count occurrences of each imageUrl
const urlCounts = {};
const re = /imageUrl:\s*"([^"]+)"/g;
let m;
while ((m = re.exec(content)) !== null) {
  urlCounts[m[1]] = (urlCounts[m[1]] || 0) + 1;
}

const dupes = Object.keys(urlCounts).filter(u => urlCounts[u] > 1 && u.includes("github") && u.endsWith("/0.jpg"));
console.log(`Found ${dupes.length} duplicate image URLs to fix`);

let fixed = 0;
for (const url of dupes) {
  let count = 0;
  const escaped = url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  content = content.replace(new RegExp(escaped, "g"), (match) => {
    count++;
    if (count % 2 === 0) {
      fixed++;
      return match.replace("/0.jpg", "/1.jpg");
    }
    return match;
  });
}

fs.writeFileSync("src/workoutData.js", content);
console.log(`Alternated ${fixed} images to /1.jpg for different angles`);
