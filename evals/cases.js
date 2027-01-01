"use strict";

// Fixed answers from the simulated herd and three invented records.
const farm = "examples/simulated-farm";
const figures = {
  asOf: "2026-12-28",
  checkedOpen: 10,
  checkedOpenMoney: 10,
  moneyPerMonth: 1200,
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

const cow = { barn_number: "901", birth_date: "2022-05-01", name: "Test Clover", status: "in_herd" };
const service = { barn_number: "901", birth_date: "2022-05-01",
                  date: "2026-11-01", event_type: "Insemination", detail: "" };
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
];

module.exports = { farm, figures, overlap, uncertain, refusals };
