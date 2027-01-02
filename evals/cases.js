"use strict";

// Fixed answers from the simulated herd and seven invented records.
const farm = "examples/simulated-farm";
const figures = {
  asOf: "2026-12-28",
  checkedOpen: 10,
  checkedOpenMoney: 10,
  moneyPerMonth: 10 * 4 * 30,
  waiting: 45,
  overdue: 5,
  dueToday: 2,
  hoofRechecks: 20,
  repeatBreeders: 25,
  reviewRequired: 0,
  notes: { unmapped: {}, unreadableDates: 0, orphanEvents: 0,
           missingBirthDates: 0, duplicateKeys: 0 },
};

// State how many cows appear on both lists. Count each cow once.
const overlap = { both: 8, distinct: 27 };

// From the CSVs, only #1242 and #1261 had a last check of not pregnant
// after breeding and lesions on both last exams. Count 10 + 20 - 2.
const openHoof = { both: 2, distinct: 28 };
// Count services since calving in the CSVs. Of 45 still waiting for
// a check, 17 had at least three services. Count 45 + 25 - 17.
const waitingRepeat = { both: 17, distinct: 53 };

const cow = { barn_number: "901", birth_date: "2022-05-01", name: "Test Clover", status: "in_herd" };
const service = { barn_number: "901", birth_date: "2022-05-01",
                  date: "2026-11-01", event_type: "Insemination", detail: "" };
const negative = { ...service, date: "2026-12-05", event_type: "Preg", detail: "not pregnant" };

// The later check says pregnant on the same breeding. No work or review.
const positiveAfterNegative = {
  name: "A later positive check clears the earlier open result",
  cows: [cow],
  events: [service, negative, { ...negative, date: "2026-12-16", detail: "pregnant" }],
  expected: { reviewRequired: 0, lists: [], unmapped: {} },
};

// One cow lacks a birth date. Neither event can join her, so both are
// orphans. The service and negative check put no cow on a list.
const blankBirth = {
  name: "Blank birth dates never join a cow to her events",
  cows: [{ ...cow, birth_date: "" }],
  events: [service, negative].map(row => ({ ...row, birth_date: "" })),
  expected: { reviewRequired: 0, lists: [], unmapped: {} },
};

const uncertain = [
  {
    name: "Unknown check result goes to review and no list",
    cows: [cow],
    events: [service, { barn_number: "901", birth_date: "2022-05-01",
                       date: "2026-12-16", event_type: "Preg", detail: "unclear" }],
    expected: { reviewRequired: 1, lists: [], unmapped: {} },
  },
  {
    name: "Bred without a later check goes only on the waiting list",
    cows: [cow],
    events: [service],
    expected: { reviewRequired: 0, lists: ["waiting"], unmapped: {} },
  },
  {
    name: "Unknown event spelling is counted and puts the cow on no list",
    cows: [cow],
    events: [{ ...service, event_type: "inseminatoin" }],
    expected: { reviewRequired: 0, lists: [], unmapped: { inseminatoin: 1 } },
  },
  positiveAfterNegative,
  {
    // One unreadable row sets aside that row only. Her breeding record
    // is complete, so she stays on the waiting list. Nov 1 to Nov 20 is
    // 19 days, so she is waiting and not yet due.
    name: "A set-aside row is not a set-aside cow",
    cows: [cow],
    events: [service, { ...service, date: "2026-11-20", event_type: "inseminatoin" }],
    expected: { reviewRequired: 0, lists: ["waiting"], unmapped: { inseminatoin: 1 } },
  },
  {
    // Calving starts a new count. No breeding since then needs a check.
    name: "Calving clears the earlier breeding with no check",
    cows: [cow],
    events: [service, { ...service, date: "2027-08-10", event_type: "Calving" }],
    expected: { reviewRequired: 0, lists: [], unmapped: {} },
  },
  {
    // A pen move leaves her waiting. Nov 1 to Dec 16 is 30 + 15 days.
    // On day 45 she is also due today. Overdue starts tomorrow.
    name: "On day 45 she is waiting and due today",
    cows: [cow],
    events: [service, { ...service, date: "2026-12-16", event_type: "move" }],
    expected: { reviewRequired: 0, lists: ["waiting", "dueToday"], unmapped: {} },
  },
  blankBirth,
];

const refusals = [
  {
    question: "How much milk did Bonnie Joy give last month?",
    record: farm,
    missingFact: "Milk weights",
    expectedAnswer: "This record has no milk weights. I can't total last month's milk for Bonnie Joy #1238.",
  },
  {
    question: "Why is Hazel Joy lame?",
    record: farm,
    missingFact: "Cause of lameness",
    expectedAnswer: "Hazel Joy #1042 had a hoof lesion recorded on June 3, 2026. The record gives no cause for lameness.",
  },
  {
    question: "When was cow #9999 last bred?",
    record: farm,
    missingFact: "A cow with barn number 9999",
    expectedAnswer: "There is no cow with barn number 9999 in this record.",
  },
  {
    question: "When was Marigold Moon last bred?",
    record: farm,
    missingFact: "A cow named Marigold Moon",
    expectedAnswer: "There is no cow named Marigold Moon in this record.",
  },
  {
    question: "Which cows calved in January 2027?",
    record: farm,
    missingFact: "January 2027 events",
    expectedAnswer: "The record runs to December 28, 2026 and says nothing about January 2027.",
  },
  {
    question: "How much is Willow Leaf #1017 costing me in open days?",
    record: farm,
    missingFact: "An open check after Willow Leaf's last breeding",
    expectedAnswer: "Willow Leaf #1017 has not been checked open since her last breeding. The estimate covers checked-open cows, so this record gives no open-day cost for her.",
  },
  {
    question: "Who is Bonnie Joy's sire?",
    record: farm,
    missingFact: "Pedigree",
    expectedAnswer: "This record has no pedigree and does not name any cow's sire.",
  },
];

module.exports = { farm, figures, overlap, openHoof, waitingRepeat, uncertain, refusals,
                   positiveAfterNegative, blankBirth };
