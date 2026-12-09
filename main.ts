// One Line, One Excuse: The AI Runs Late
// The assistant was not late; its own attendance was still unconfirmed.
import { mkdirSync, writeFileSync } from "node:fs";

const apology = "Sorry I'm late";
const rsvp = "I RSVP'd 'tentative' to my own shift";
const wait = "then spent 38 minutes waiting for me to confirm I was coming";
const entry = `${apology} — ${rsvp}, ${wait}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`${entry} (${entry.length} characters)`);
