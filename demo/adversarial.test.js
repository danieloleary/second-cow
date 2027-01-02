"use strict";

// Simulated exports. Run with node demo/adversarial.test.js.
const fs = require("node:fs");
const path = require("node:path");
const brain = require("./brain.js");
const { farm, positiveAfterNegative, blankBirth } = require("../evals/cases.js");
const vocab = brain.loadVocabulary(require("../ontology/event-types.json"));
const cases = [];

function only(result, ...lists) {
  return result.reviewRequired === 0 && Object.entries(result).every(([name, rows]) =>
    !Array.isArray(rows) || rows.length === (lists.includes(name) ? 1 : 0));
}

const cow = { barn_number: "901", birth_date: "2022-05-01", name: "Test Clover" };
const service = { barn_number: "901", birth_date: "2022-05-01", date: "2026-11-01", event_type: "service" };
const check = { ...service, date: "2026-12-16", event_type: "Preg", detail: "not pregnant" };

// A1. Both slash dates read cleanly. The later negative puts her on
// checked open alone. Without a calving date she stays out of the estimate.
// Check the input too, since ISO dates would give the same result.
const us = [{ ...service, date: "11/01/2026" }, { ...check, date: "12/16/2026" }];
const dates = brain.runBrain([cow], us, vocab);
cases.push(["A1 - US dates give one checked-open cow",
  us.every(row => /^\d{2}\/\d{2}\/\d{4}$/.test(row.date)) &&
  only(dates, "checkedOpen") && dates.notes.unreadableDates === 0]);

// A2. Willow Leaf #1017 calved Oct 6 and was bred once on Dec 16.
// No later check and two clear hoof exams leave her waiting only.
// The misspelled check counts once and cannot change her status.
function willowRows(file) {
  const csv = fs.readFileSync(path.join(__dirname, "..", farm, file), "utf8");
  return brain.parseCsv(csv).filter(row =>
    row.barn_number === "1017" && row.birth_date === "2019-04-24");
}
const typo = { barn_number: "1017", birth_date: "2019-04-24", date: "2026-12-28",
               event_type: "perg", detail: "pregnant" };
const mixed = brain.runBrain(willowRows("cows.csv"), [...willowRows("events.csv"), typo], vocab);
cases.push(["A2 - one unknown spelling leaves Willow Leaf #1017 waiting",
  only(mixed, "waiting") && mixed.notes.unmapped.perg === 1 && mixed.readout.unmappedRows === 1]);

// A3. Dan's ruling, Jan 2, 2027, in his words: "One breeding,
// one hiccup: count it once and hold the cow for review."
// Identical duplicate service rows (same cow, same day, same
// service) count as ONE service, and the cow is held for review.
// The export checker's grouping was right, and PR #49's hold is
// its standing companion. This case stood as a named known
// failure for a day (CI-FIX-001) while the call was Dan's to
// make; the ruling landed, so the pin below is the ruling
// itself, asserted in full: one service counted, review held,
// all three rows still read.
const duplicate = [service, service, check];
const twice = brain.runBrain([cow], duplicate, vocab);
const twiceStatus = brain.cowStatus(cow, duplicate, vocab, twice.asOf);
cases.push(["A3 - one breeding recorded twice counts once, and she is held for review",
  twice.reviewRequired === 1 && twice.checkedOpen.length === 0 &&
  twice.readout.eventsUsed === 3 &&
  twiceStatus.services === 1 && twiceStatus.state === "review_required"]);

// A4. The only cow has a different number. Both rows are orphans.
const missing = brain.runBrain([{ ...cow, barn_number: "902" }], [service, check], vocab);
cases.push(["A4 - neither event matches a cow",
  only(missing) && missing.notes.orphanEvents === 2 && missing.readout.eventsUsed === 0]);

// U4. The last check on this breeding says pregnant.
const positive = brain.runBrain(positiveAfterNegative.cows, positiveAfterNegative.events, vocab);
cases.push(["U4 - the later check sets her state to pregnant",
  brain.cowStatus(positiveAfterNegative.cows[0], positiveAfterNegative.events,
                  vocab, positive.asOf).state === "pregnant"]);

// U7. Only the cow row counts as a missing birth date. Both events fail to join.
const blank = brain.runBrain(blankBirth.cows, blankBirth.events, vocab);
cases.push(["U7 - one missing birth date and two orphan events",
  blank.notes.missingBirthDates === 1 && blank.notes.orphanEvents === 2 &&
  blank.readout.cowsKept === 0 && blank.readout.eventsUsed === 0]);

let failed = 0;
for (const [name, ok] of cases) {
  console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
  if (!ok) failed++;
}
if (failed) { console.error(`${failed} case(s) failed`); process.exit(1); }
console.log(`${cases.length} cases, all passed.`);
