"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const brain = require("../demo/brain.js");
const { farm, figures, overlap, openHoof, waitingRepeat, uncertain, refusals } = require("./cases.js");

let total = 0;
let failed = 0;
function check(name, run) {
  total++;
  try {
    run();
    console.log("ok - " + name);
  } catch (error) {
    failed++;
    console.error("FAIL - " + name);
    console.error(error.message);
  }
}

const vocab = brain.loadVocabulary(require("../ontology/event-types.json"));
function read(file) {
  return brain.parseCsv(fs.readFileSync(path.join(__dirname, "..", farm, file), "utf8"));
}
const herd = brain.runBrain(read("cows.csv"), read("events.csv"), vocab);
const checks = [
  ["Report date", brain.isoOf(herd.asOf), figures.asOf],
  ["Checked open", herd.checkedOpen.length, figures.checkedOpen],
  ["Cows in the estimate", herd.checkedOpenMoney.length, figures.checkedOpenMoney],
  ["Monthly estimate in dollars (10 x $4 x 30)", herd.moneyPerMonth, figures.moneyPerMonth],
  ["Waiting on a check", herd.waiting.length, figures.waiting],
  ["Overdue", herd.overdue.length, figures.overdue],
  ["Due today", herd.dueToday.length, figures.dueToday],
  ["Hoof rechecks", herd.hoofRechecks.length, figures.hoofRechecks],
  ["Repeat breeders", herd.repeatBreeders.length, figures.repeatBreeders],
  ["Held for review", herd.reviewRequired, figures.reviewRequired],
];
for (const [name, actual, expected] of checks) {
  check(name + " = " + expected, () => assert.equal(actual, expected));
}
check("Nothing set aside", () => assert.deepEqual(herd.notes, figures.notes));

function checkOverlap(name, first, second, expected) {
  check(`${name} share ${expected.both} cows, ${expected.distinct} different cows in all`, () => {
    const a = new Set(first.map(cow => cow.key));
    const b = new Set(second.map(cow => cow.key));
    const both = [...a].filter(key => b.has(key)).length;
    const distinct = new Set([...a, ...b]).size;
    assert.deepEqual({ both, distinct }, expected);
  });
}
checkOverlap("Checked open and repeat breeders", herd.checkedOpen, herd.repeatBreeders, overlap);
checkOverlap("Checked open and hoof rechecks", herd.checkedOpen, herd.hoofRechecks, openHoof);
checkOverlap("Waiting and repeat breeders", herd.waiting, herd.repeatBreeders, waitingRepeat);

for (const test of uncertain) {
  check(test.name, () => {
    const result = brain.runBrain(test.cows, test.events, vocab);
    const lists = ["checkedOpen", "checkedOpenMoney", "waiting", "overdue",
                   "dueToday", "hoofRechecks", "repeatBreeders"].filter(key => result[key].length);
    assert.deepEqual({
      reviewRequired: result.reviewRequired, lists, unmapped: result.notes.unmapped,
    }, test.expected);
  });
}

for (const [i, test] of refusals.entries()) {
  check(`Refusal ${i + 1} has all four fields`, () => {
    for (const field of ["question", "record", "missingFact", "expectedAnswer"]) {
      assert.ok(typeof test[field] === "string" && test[field].trim(), "Missing " + field);
    }
  });
}

console.log(`${total - failed} of ${total} checks passed. ${failed} failed.`);
if (failed) process.exitCode = 1;

console.log("\nLive agent checklist");
for (const test of refusals) {
  console.log(`[ ] ${test.question}
    Record: ${test.record}
    Missing fact: ${test.missingFact}
    Expected answer: ${test.expectedAnswer}`);
}
