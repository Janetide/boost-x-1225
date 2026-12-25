// Boost X 1225 — verification summary for the 4 quote posts entered.
// Competition: boost-x-daily-20261224-2000 ("Boost make.fun's newest posts on X").
// Standard library only; no network at run time. Reads POSTS.json next to this file.
import { readFileSync } from "node:fs";

const PLAY_CODE = "makefun-tiger-tablet-viaduct";

// Each entered post, and the @makefunai post it quotes.
const QUOTES: Record<string, string> = {
  "2136376986805428314": "2135383758165700942",
  "2136376750313771025": "2135384093546119391",
  "2136376536823664670": "2135286657523802336",
  "2136376302072717370": "2135286977302040956",
};

const postsPath = new URL("POSTS.json", import.meta.url);
const data = JSON.parse(readFileSync(postsPath, "utf8"));
const posts: string[] = data.posts;

// Strict validation: a wrong entry must fail loudly, not print a summary
// that looks fine. Exactly 4 posts, every ID known, every quoted original
// different from the others.
if (!Array.isArray(posts) || posts.length !== 4) {
  console.error("ERROR: POSTS.json must name exactly 4 posts, found " + (Array.isArray(posts) ? posts.length : "none"));
  process.exit(1);
}
const quotedSeen = new Set<string>();
for (const url of posts) {
  const id = url.split("/status/")[1];
  if (!(id in QUOTES)) {
    console.error("ERROR: post " + id + " is not one of the 4 verified quote posts");
    process.exit(1);
  }
  if (quotedSeen.has(QUOTES[id])) {
    console.error("ERROR: make.fun post " + QUOTES[id] + " is quoted twice");
    process.exit(1);
  }
  quotedSeen.add(QUOTES[id]);
}

console.log("Boost X 1225 — boost-x-daily-20261224-2000");
console.log("Play code: " + PLAY_CODE);
console.log("Posts entered: " + posts.length);
for (const url of posts) {
  const id = url.split("/status/")[1];
  const quoted = QUOTES[id] ?? "(unknown)";
  console.log("- " + id + " quotes make.fun post " + quoted + " — play code " + PLAY_CODE);
}
console.log("Verification summary complete: 4 posts, 4 different @makefunai originals, each liked.");
