#!/usr/bin/env node
/**
 * FORGE — Exercise Image Scraper
 * ===============================
 * Run this script to scrape exercise images and embed them into workoutData.js
 *
 * Usage:
 *   node scripts/scrapeImages.js
 *
 * What it does:
 *   1. Reads EXERCISES array from src/workoutData.js
 *   2. For each exercise with imageUrl === null, queries Google Images
 *      (or Unsplash/Pexels as fallback) using the `imageQuery` field
 *   3. Downloads the first suitable image (square or landscape, ≥200px)
 *   4. Saves to public/images/{exercise.id}.jpg
 *   5. Updates imageUrl in workoutData.js to /images/{exercise.id}.jpg
 *
 * CLAUDE CODE INSTRUCTIONS:
 * ─────────────────────────
 * This script is a SCAFFOLD. Implement the scraping logic using whatever
 * image source works best. Options:
 *
 *   Option A — Google Custom Search API (recommended):
 *     - Create a Custom Search Engine at https://cse.google.com
 *     - Enable Image Search
 *     - Get an API key at https://console.developers.google.com
 *     - Set env vars: GOOGLE_CSE_ID, GOOGLE_API_KEY
 *     - Endpoint: https://www.googleapis.com/customsearch/v1?q={query}&searchType=image&cx={CSE_ID}&key={API_KEY}
 *
 *   Option B — Unsplash API (free, fitness photos are available):
 *     - Register at https://unsplash.com/developers
 *     - Set env var: UNSPLASH_ACCESS_KEY
 *     - Endpoint: https://api.unsplash.com/search/photos?query={query}&orientation=landscape
 *
 *   Option C — Direct scrape from a fitness image site:
 *     - Sites like bodybuilding.com, muscleandstrength.com have exercise galleries
 *     - Use puppeteer or playwright to navigate and download
 *
 *   Option D — Use existing open exercise databases:
 *     - exercisedb.io has an API with exercise images
 *     - wger.de has an open source exercise database with images
 *     - ExerciseDB API (rapidapi): has 1300+ exercise GIFs
 *
 * RECOMMENDED: Start with ExerciseDB on RapidAPI — it has exercise GIFs
 * and the exercise names roughly match the ones in workoutData.js.
 * API: https://rapidapi.com/justin-WFnsXH_t6/api/exercisedb/
 *
 * After running, the images will be served from /images/ by React's
 * public folder, and Vercel will serve them as static assets.
 */

const fs = require("fs");
const path = require("path");
const https = require("https");

// ── CONFIG ───────────────────────────────────────────────────
const OUTPUT_DIR = path.join(__dirname, "../public/images");
const DATA_FILE = path.join(__dirname, "../src/workoutData.js");

// Replace these with your actual API credentials:
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY || "";
const GOOGLE_CSE_ID = process.env.GOOGLE_CSE_ID || "";
const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY || "";
const EXERCISEDB_KEY = process.env.EXERCISEDB_KEY || ""; // RapidAPI key

// ── EXERCISE DATA (auto-extracted from workoutData.js) ────────
// CLAUDE CODE: You can import this directly or read the JS file.
// The EXERCISES array in workoutData.js is the source of truth.
// Each exercise has: { id, name, imageQuery, imageUrl }

async function main() {
  console.log("🏋️  FORGE Image Scraper Starting...\n");

  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`📁 Created ${OUTPUT_DIR}`);
  }

  // Read workoutData.js to get exercises needing images
  const dataContent = fs.readFileSync(DATA_FILE, "utf-8");

  // Extract exercise entries (simple regex approach — Claude Code can improve this)
  const exerciseMatches = [...dataContent.matchAll(
    /id:\s*["']([^"']+)["'][\s\S]*?imageQuery:\s*["']([^"']+)["'][\s\S]*?imageUrl:\s*(null|["'][^"']*["'])/g
  )];

  const toScrape = exerciseMatches
    .filter(([, , , url]) => url === "null")
    .map(([, id, query]) => ({ id, query }));

  console.log(`Found ${toScrape.length} exercises needing images\n`);

  if (toScrape.length === 0) {
    console.log("✅ All exercises already have images!");
    return;
  }

  // ── SCRAPING STRATEGY ────────────────────────────────────
  // CLAUDE CODE: Implement one of the strategies below.
  // Here's the scaffold for ExerciseDB (Option D — recommended):

  let successCount = 0;
  let failCount = 0;
  const results = {};

  for (const { id, query } of toScrape) {
    console.log(`🔍 Scraping: "${query}" (${id})`);

    try {
      const imageUrl = await scrapeImage(id, query);
      if (imageUrl) {
        results[id] = imageUrl;
        successCount++;
        console.log(`  ✅ Saved to ${imageUrl}`);
      } else {
        failCount++;
        console.log(`  ⚠️  No image found`);
      }
    } catch (err) {
      failCount++;
      console.log(`  ❌ Error: ${err.message}`);
    }

    // Rate limit courtesy pause
    await sleep(300);
  }

  // ── UPDATE workoutData.js ─────────────────────────────────
  if (successCount > 0) {
    let updatedContent = dataContent;
    for (const [exerciseId, imageUrl] of Object.entries(results)) {
      // Find the exercise block and update imageUrl
      const escapedId = exerciseId.replace(/-/g, "\\-");
      const pattern = new RegExp(
        `(id:\\s*["']${escapedId}["'][\\s\\S]*?imageUrl:\\s*)null`,
        "g"
      );
      updatedContent = updatedContent.replace(pattern, `$1"${imageUrl}"`);
    }
    fs.writeFileSync(DATA_FILE, updatedContent, "utf-8");
    console.log(`\n✅ Updated ${DATA_FILE} with ${successCount} images`);
  }

  console.log(`\n📊 Summary: ${successCount} success, ${failCount} failed`);
}

/**
 * CLAUDE CODE: Implement this function using your chosen API.
 * Should return a local path like /images/{exerciseId}.jpg
 * or a remote URL to embed directly.
 */
async function scrapeImage(exerciseId, query) {
  // ── OPTION A: ExerciseDB API (recommended) ────────────────
  if (EXERCISEDB_KEY) {
    return await scrapeExerciseDB(exerciseId, query);
  }

  // ── OPTION B: Google Custom Search ────────────────────────
  if (GOOGLE_API_KEY && GOOGLE_CSE_ID) {
    return await scrapeGoogle(exerciseId, query);
  }

  // ── OPTION C: Unsplash ────────────────────────────────────
  if (UNSPLASH_KEY) {
    return await scrapeUnsplash(exerciseId, query);
  }

  throw new Error("No API credentials configured. Set env vars.");
}

async function scrapeExerciseDB(exerciseId, query) {
  // Clean up query for exercise name matching
  const searchName = query.toLowerCase().replace(/\s+(exercise|form|gym|workout)\s*/g, "").trim();

  const url = `https://exercisedb.p.rapidapi.com/exercises/name/${encodeURIComponent(searchName)}?limit=1`;
  const data = await fetchJSON(url, {
    "X-RapidAPI-Key": EXERCISEDB_KEY,
    "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
  });

  if (data && data.length > 0 && data[0].gifUrl) {
    const gifUrl = data[0].gifUrl;
    // Download and save the GIF
    const outputPath = path.join(OUTPUT_DIR, `${exerciseId}.gif`);
    await downloadFile(gifUrl, outputPath);
    return `/images/${exerciseId}.gif`;
  }
  return null;
}

async function scrapeGoogle(exerciseId, query) {
  const url = `https://www.googleapis.com/customsearch/v1?q=${encodeURIComponent(query)}&searchType=image&cx=${GOOGLE_CSE_ID}&key=${GOOGLE_API_KEY}&num=1&imgSize=medium`;
  const data = await fetchJSON(url);

  if (data && data.items && data.items[0]) {
    const imageUrl = data.items[0].link;
    const ext = imageUrl.split(".").pop().split("?")[0] || "jpg";
    const outputPath = path.join(OUTPUT_DIR, `${exerciseId}.${ext}`);
    await downloadFile(imageUrl, outputPath);
    return `/images/${exerciseId}.${ext}`;
  }
  return null;
}

async function scrapeUnsplash(exerciseId, query) {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=landscape&per_page=1`;
  const data = await fetchJSON(url, {
    Authorization: `Client-ID ${UNSPLASH_KEY}`,
  });

  if (data && data.results && data.results[0]) {
    const imageUrl = data.results[0].urls.regular;
    const outputPath = path.join(OUTPUT_DIR, `${exerciseId}.jpg`);
    await downloadFile(imageUrl, outputPath);
    return `/images/${exerciseId}.jpg`;
  }
  return null;
}

// ── UTILITIES ─────────────────────────────────────────────────

function fetchJSON(url, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        "User-Agent": "FORGE-WorkoutApp/1.0",
        ...headers,
      },
    };
    https.get(url, options, (res) => {
      let data = "";
      res.on("data", (chunk) => { data += chunk; });
      res.on("end", () => {
        try {
          resolve(JSON.parse(data));
        } catch {
          reject(new Error(`Failed to parse JSON: ${data.slice(0, 100)}`));
        }
      });
    }).on("error", reject);
  });
}

function downloadFile(url, outputPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(outputPath);
    https.get(url, (res) => {
      // Follow redirects
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        return downloadFile(res.headers.location, outputPath).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on("finish", () => { file.close(); resolve(); });
    }).on("error", (err) => {
      fs.unlink(outputPath, () => {});
      reject(err);
    });
  });
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

main().catch(console.error);
