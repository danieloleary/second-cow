"use strict";
/*
 * Acceptance test for the reference brain: run it on the example
 * herd and check it against the published morning brief
 * (examples/brief.html, December 28, 2026).
 *
 *     node demo/brain.test.js
 */
const fs = require("fs");
const { isDeepStrictEqual } = require("node:util");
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
  ["295 cows read", r.readout.cowsRead === 295],
  ["8,631 events read", r.readout.eventsRead === 8631],
  ["295 cows kept", r.readout.cowsKept === 295],
  ["8,631 events used", r.readout.eventsUsed === 8631],
  ["0 unmapped rows", r.readout.unmappedRows === 0],
];

// Synthetic record with one row for each reason to set a row aside.
const cow = { barn_number: "1", birth_date: "2022-01-01" };
const event = { ...cow, date: "2026-01-01", event_type: "service" };
const tiny = brain.runBrain(
  [cow, { ...cow, birth_date: "" }, { ...cow }],
  [{ ...event, event_type: "unknown" }, { ...event, date: "unreadable" },
   { ...event, barn_number: "2" }],
  vocab
);
cases.push(["one of each set-aside reason in the synthetic record",
  tiny.readout.cowsRead === 3 && tiny.readout.cowsKept === 1 &&
  tiny.readout.eventsRead === 3 && tiny.readout.eventsUsed === 2 &&
  tiny.readout.unmappedRows === 1 && tiny.notes.unmapped.unknown === 1 &&
  tiny.notes.unreadableDates === 1 && tiny.notes.orphanEvents === 1 &&
  tiny.notes.missingBirthDates === 1 && tiny.notes.duplicateKeys === 1]);

// The Python suite reads the same histories and hand-figured answers.
const folder = path.join(root, "tools", "conformance");
const corpus = JSON.parse(read(path.join(folder, "status.json")));
const june = corpus.cow;
const cutoff = brain.parseDate(corpus.as_of);
for (const test of corpus.cases) {
  let rows;
  if (test.fixture) {
    const csv = file => brain.parseCsv(read(path.join(folder, test.fixture, file + ".csv")));
    const result = brain.runBrain(csv("cows"), csv("events"), vocab, csv("items"));
    const held = result.reviewCows.some(entry => entry.num === june.barn_number);
    cases.push([test.name + " in herd", held === (test.expected.state === "review_required")]);
    if (test.fixture === "06-wrong-animal") continue;
    rows = csv("events").filter(row => row.barn_number === june.barn_number);
  } else {
    rows = test.events.map(([date, event_type, detail]) => ({ ...june, date, event_type, detail }));
  }
  const s = brain.cowStatus(june, rows, vocab, cutoff);
  const actual = {
    state: s.state, services: s.services,
    last_service: s.lastService == null ? null : brain.isoOf(s.lastService),
    last_check: s.lastCheck == null ? null : brain.isoOf(s.lastCheck),
    days_since_calving: s.daysSinceCalving, repeat: s.repeatBreeder, hoof: s.hoofFlag,
  };
  cases.push([test.name, isDeepStrictEqual(actual, test.expected)]);
}

let failed = 0;
for (const [name, ok] of cases) {
  console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
  if (!ok) failed++;
}
if (failed) { console.error(`${failed} case(s) failed`); process.exit(1); }
console.log(`${cases.length} cases, all passed.`);
