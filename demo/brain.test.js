"use strict";
/*
 * Acceptance test for the reference brain: run it on the example
 * herd and check it against the published morning brief
 * (examples/brief.html, December 28, 2026).
 *
 *     node demo/brain.test.js
 */
const fs = require("fs");
const path = require("path");
const brain = require("./brain.js");

const root = path.join(__dirname, "..");
const farm = path.join(root, "examples", "simulated-farm");
const read = (p) => fs.readFileSync(p, "utf8");
const vocab = brain.loadVocabulary(JSON.parse(read(path.join(root, "ontology", "event-types.json"))));
const cows = brain.parseCsv(read(path.join(farm, "cows.csv")));
const events = brain.parseCsv(read(path.join(farm, "events.csv")));

const r = brain.runBrain(cows, events, vocab);
const cases = [
  ["as-of is the newest record date, 2026-12-28", brain.isoOf(r.asOf) === "2026-12-28"],
  ["10 cows checked open", r.checkedOpen.length === 10],
  ["all 10 carry the money estimate", r.checkedOpenMoney.length === 10],
  ["estimate is $1,200 a month (10 x $4 x 30)", r.moneyPerMonth === 1200],
  ["45 cows waiting on a check", r.waiting.length === 45],
  ["5 overdue", r.overdue.length === 5],
  ["2 due today", r.dueToday.length === 2],
  ["20 hoof rechecks", r.hoofRechecks.length === 20],
  ["25 repeat breeders", r.repeatBreeders.length === 25],
  ["no cow held for review", r.reviewRequired === 0],
  ["nothing unmapped in the example herd",
    Object.keys(r.notes.unmapped).length === 0 && r.notes.unreadableDates === 0 &&
    r.notes.orphanEvents === 0 && r.notes.missingBirthDates === 0 && r.notes.duplicateKeys === 0],
  ["waiting cows carry their story (services, days since calving)",
    r.waiting.every((c) => typeof c.services === "number" && typeof c.daysSinceCalving === "number")],
  ["first waiting cow is Bonnie Joy #1238, last bred Oct 16",
    r.waiting[0].name === "Bonnie Joy" && r.waiting[0].num === "1238" &&
    brain.isoOf(r.waiting[0].lastService) === "2026-10-16"],
];
let failed = 0;
for (const [name, ok] of cases) {
  console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
  if (!ok) failed++;
}
if (failed) { console.error(`${failed} case(s) failed`); process.exit(1); }
console.log(`${cases.length} cases, all agree with the published brief.`);
