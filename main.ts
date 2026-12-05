// u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6 entry (Node 22, standard library only).
//
// A single brutal one-line roast of the Wi-Fi that keeps betraying its owner.
// This program writes that line, and nothing else, to /output/entry.txt,
// where the house judge reads it.
//
// The judge's brief, in short: roast the entrant's own Wi-Fi and the way it
// betrays them (first of all), land the burn with a precise, recognisable
// complaint, find the surprise, keep it sharp enough to say in one breath,
// and leave something worth repeating.
//
// Draft 1 (candidate A — the lying bars, CHOSEN):
// the betrayal the task itself names — full bars, no connection — reframed
// as a liar's confidence. The comparison is fresh, the sting is earned
// (everyone has stared at full bars while nothing loads), and the second
// clause lands the punch in one breath.
//   "My Wi-Fi shows full bars the way a liar shows confidence — strong
//   signal, nothing behind it."
//
// Draft 2 (candidate B — the coward):
//   "My Wi-Fi has full bars and zero courage — it drops the call the
//   second something important is said."
//   Solid betrayal, but "zero courage" is a weaker image than the liar.
//
// Draft 3 (candidate C — the hostage negotiation):
//   "My router treats my deadline like a suggestion and my video call
//   like a hostage negotiation."
//   Funny, but the router/deadline angle is less universal than the
//   full-bars lie.
//
// Draft 4 (candidate D — the ghost):
//   "My Wi-Fi is the only thing in my house that ghosts me daily and
//   still expects me to pay its bills."
//   Good sting, but "ghosts me" is a well-worn Wi-Fi joke.
//
// Draft 5 (candidate E — the mid-sentence death):
//   "My router's favourite hobby is dying mid-sentence, right after
//   I've said the important part."
//   Precise and recognisable, but the punch lands softer than the liar's.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): full bars as a liar's confidence — strong signal,
// nothing behind it. Verified: 92 code points, one line, inside the
// 180-character gate.
const LINE =
  "My Wi-Fi shows full bars the way a liar shows confidence — strong signal, nothing behind it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 180 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 180 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
