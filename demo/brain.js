"use strict";
/*
 * Second Cow reference brain.
 *
 * Reads the standard farm export (cows, events, and, if supplied,
 * items) and works out the morning lists: checked open, waiting on
 * a check, hoof rechecks, and repeat breeders. The rules are the
 * same rules the repository's Python tools use (tools/cow_status.py),
 * and every rule prints on the brief it produces.
 *
 * One brain, many homes: this file runs in the demo page in the
 * visitor's own browser, from the command line under Node, or
 * anywhere else JavaScript runs. Records are read in memory and
 * never sent anywhere by this code.
 */

// ---------- small date helpers (all arithmetic in whole days) ----------

function dayNumber(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 86400000); }

function isoOf(day) {
  const t = new Date(day * 86400000);
  const p = (n) => String(n).padStart(2, "0");
  return `${t.getUTCFullYear()}-${p(t.getUTCMonth() + 1)}-${p(t.getUTCDate())}`;
}

// Read an ISO date or timestamp, MM/DD/YYYY or MM/DD/YY.
// Slash years use the DairyComp 50-year pivot (50-99 -> 19xx).
// Blank and unreadable values return null; callers report them.
function parseDate(raw) {
  if (raw == null) return null;
  const text = String(raw).trim();
  if (!text) return null;
  let m = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return dayNumber(+m[1], +m[2], +m[3]);
  m = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return dayNumber(+m[3], +m[1], +m[2]);
  m = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
  if (m) { const yy = +m[3]; return dayNumber((yy >= 50 ? 1900 : 2000) + yy, +m[1], +m[2]); }
  return null;
}

// ---------- CSV ----------

// A small CSV reader: quoted fields, embedded commas and quotes,
// LF or CRLF line endings. Returns a list of header-keyed rows.
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  const src = String(text).replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; }
        else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && src[i + 1] === "\n") i++;
      row.push(field); field = "";
      rows.push(row); row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const clean = rows.filter((r) => r.some((v) => String(v).trim() !== ""));
  if (!clean.length) return [];
  const head = clean[0].map((h) => String(h).trim());
  return clean.slice(1).map((r) => {
    const o = {};
    head.forEach((h, i) => { o[h] = r[i] != null ? String(r[i]) : ""; });
    return o;
  });
}

// ---------- vocabulary ----------

// Build the spelling map from ontology/event-types.json:
// every accepted spelling (lowercased) points at its canonical type.
function loadVocabulary(vocabJson) {
  const map = {};
  for (const entry of vocabJson.event_types) {
    for (const spelling of entry.accepted_spellings) {
      map[String(spelling).trim().toLowerCase()] = entry.canonical;
    }
  }
  return map;
}

function animalKey(row) {
  const num = String(row.barn_number || "").trim();
  const birth = parseDate(row.birth_date);
  return { num, birth, key: birth == null ? null : `${num}|${birth}` };
}

// ---------- one cow ----------

// Read one cow through the report date, without inventing event
// order. A port of tools/cow_status.py's _status, same rules.
function cowStatus(cow, events, vocab, asOf, holds = []) {
  const history = [];
  const evidence = new Set(holds);
  const birth = cow && parseDate(cow.birth_date);
  for (const row of events) {
    const when = parseDate(row.date);
    const code = String(row.event_type || "").trim().toLowerCase();
    const kind = Object.hasOwn(vocab, code) ? vocab[code] : null;
    if (when != null && when > asOf) continue;
    if (when == null) evidence.add("Check the event date.");
    if (birth != null && when != null && when < birth) evidence.add("An event predates her birth.");
    if (!kind) evidence.add("Check the event code: " + (row.event_type || "blank"));
    if (when != null && kind) {
      history.push([when, kind, String(row.detail || "").trim().toLowerCase()]);
    }
  }
  history.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) ||
    (a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0));
  const days = new Map();
  for (const [when, kind, detail] of history) {
    if (!days.has(when)) days.set(when, []);
    days.get(when).push([kind, detail]);
  }

  if (birth != null && asOf != null && birth > asOf) evidence.add("Check her birth date.");
  if (cow && cow.exit_date && parseDate(cow.exit_date) == null) evidence.add("Check her exit date.");
  const review = new Set(evidence);
  let left = cow ? parseDate(cow.exit_date) : null;
  let exited = left != null && left <= asOf;
  if (cow && left == null && ["exited", "sold", "culled", "dead"]
      .includes(String(cow.status || "").toLowerCase())) {
    review.add("Her record says she left the herd. Check the exit date.");
  }
  let calving = null, lastService = null, lastCheck = null;
  let dryOff = null, loss = null, positiveCheck = null;
  let subsequentService = false, result = "", services = 0;
  const hooves = [];

  for (const [when, entries] of days) {
    const kinds = new Set(entries.map(([k]) => k));
    if (kinds.has("exit") || kinds.has("death")) exited = true;
    if ((kinds.has("calving") && (kinds.has("service") || kinds.has("pregnancy_check") ||
          kinds.has("dry_off") || kinds.has("abortion") || kinds.has("pregnancy_loss"))) ||
        ((kinds.has("abortion") || kinds.has("pregnancy_loss")) &&
          (kinds.has("service") || kinds.has("pregnancy_check") || kinds.has("dry_off")))) {
      review.add("Her records disagree on the same date.");
    }
    if (kinds.has("calving")) {
      calving = when; services = 0;
      lastService = lastCheck = dryOff = loss = null;
      result = ""; positiveCheck = null; subsequentService = false;
    }
    for (const [kind, detail] of entries) {
      if (kind === "hoof_inspection") hooves.push(detail === "lesion");
      else if (kind === "service") {
        if (lastService !== when) services += 1;
        lastService = when;
        if (positiveCheck != null && when >= positiveCheck) subsequentService = true;
      } else if (kind === "dry_off") dryOff = when;
      else if (kind === "abortion" || kind === "pregnancy_loss") {
        loss = when; positiveCheck = null; subsequentService = false;
      } else if (kind === "do_not_breed") {
        review.add("She’s marked do not breed. Is that still the plan?");
      }
    }
    if (kinds.has("pregnancy_check")) {
      const values = new Set(entries.filter(([k]) => k === "pregnancy_check").map(([, d]) => d));
      lastCheck = when;
      result = values.size === 1 ? [...values][0] : "";
      if (lastService === when) {
        review.add("She was bred and checked on the same day. Which came first?");
      }
      if (values.size !== 1) review.add("Her pregnancy checks disagree on the same date.");
      else if (result === "pregnant") {
        positiveCheck = when;
        if (lastService != null && when > lastService) subsequentService = false;
      } else if (result === "not pregnant") {
        positiveCheck = null; subsequentService = false;
      }
    }
    if (entries.filter(([k]) => k === "hoof_inspection").length > 1) {
      review.add("She had more than one hoof exam that day. Which came first?");
    }
    if (entries.filter(([k]) => k === "service").length > 1) {
      review.add("Check the service rows on " + isoOf(when) + ".");
    }
  }

  if (subsequentService) review.add("She was bred after a positive preg check. Is she still pregnant?");
  if (loss != null && (lastService == null || loss >= lastService)) {
    review.add("Pregnancy loss on record. Check where she stands now.");
  }
  if (dryOff != null && lastService != null && dryOff >= lastService) {
    if (lastCheck == null || lastCheck > dryOff || result !== "pregnant") {
      review.add("Her dry-off date and pregnancy record don’t line up.");
    }
  }
  if (lastCheck != null && (lastService == null || lastCheck >= lastService) &&
      result !== "not pregnant" && result !== "pregnant") {
    review.add("Pregnancy result unclear. Check the record.");
  }

  let state;
  if (cow == null) state = "no_record";
  else if (exited && !evidence.size) {
    state = "exited";
    review.clear();
  }
  else if (review.size) state = "review_required";
  else if (lastService == null) state = "not_yet_served";
  else if (lastCheck == null || lastCheck <= lastService) state = "waiting_on_check";
  else if (result === "not pregnant") state = "checked_open";
  else if (result === "pregnant") state = (dryOff != null && dryOff >= lastCheck) ? "dry" : "pregnant";
  else state = "review_required";

  if (state === "review_required") {
    return {
      state, daysSinceCalving: null, services: null, repeatBreeder: false,
      lastService: null, lastCheck: null, hoofFlag: false,
      reviewReasons: [...review].sort(),
    };
  }
  return {
    state,
    daysSinceCalving: calving == null ? null : asOf - calving,
    services,
    repeatBreeder: services >= 3 &&
      !["pregnant", "dry", "exited", "review_required", "no_record"].includes(state),
    lastService, lastCheck,
    hoofFlag: state !== "review_required" &&
      hooves.length >= 2 && hooves[hooves.length - 1] && hooves[hooves.length - 2],
    reviewReasons: [...review].sort(),
  };
}

// ---------- the herd ----------

// Run the brain over the three export row sets. Returns the counts,
// the named lists behind them, and the record notes: everything the
// brain could not read, said out loud instead of dropped.
function runBrain(cowRows, eventRows, vocab, items = null) {
  const notes = { unmapped: {}, unreadableDates: 0, orphanEvents: 0,
                  missingBirthDates: 0, duplicateKeys: 0 };

  let asOf = null;
  for (const row of eventRows) {
    const d = parseDate(row.date);
    if (d == null) { if (String(row.date || "").trim()) notes.unreadableDates++; }
    else if (asOf == null || d > asOf) asOf = d;
  }

  const cows = new Map();
  const byNumber = new Map();
  const globalHolds = [];
  const uncertainNumbers = new Set();
  for (const row of cowRows) {
    const { num, birth, key } = animalKey(row);
    if (!num || birth == null) {
      notes.missingBirthDates++;
      if (!num) globalHolds.push("A cow row has no barn number.");
      else uncertainNumbers.add(num);
      continue;
    }
    if (cows.has(key)) {
      notes.duplicateKeys++;
      cows.get(key).holds.push("Two cow rows share this number and birth date.");
      cows.get(key).duplicate = true;
      continue;
    }
    const entry = { row, num, birth, holds: [] };
    cows.set(key, entry);
    if (!byNumber.has(num)) byNumber.set(num, []);
    byNumber.get(num).push(entry);
  }

  for (const num of uncertainNumbers) {
    for (const entry of byNumber.get(num) || []) entry.holds.push("Check the birth date on another cow row.");
  }
  const codes = items && new Set(items.map(item => String(item.code || "").trim().toLowerCase()));
  const byCow = new Map();
  for (const row of eventRows) {
    const spelling = String(row.event_type || "").trim().toLowerCase();
    if (spelling && !Object.hasOwn(vocab, spelling)) {
      const count = Object.hasOwn(notes.unmapped, spelling) ? notes.unmapped[spelling] : 0;
      Object.defineProperty(notes.unmapped, spelling, {
        value: count + 1, enumerable: true, configurable: true,
      });
    }
    const { key, num } = animalKey(row);
    if (!num) globalHolds.push("An event has no barn number.");
    if (key == null || !cows.has(key)) {
      notes.orphanEvents++;
      for (const entry of byNumber.get(num) || []) entry.holds.push("Check the birth date on an event row.");
      continue;
    }
    if (codes && !codes.has(spelling)) cows.get(key).holds.push("Check the item list for " + spelling);
    if (!byCow.has(key)) byCow.set(key, []);
    byCow.get(key).push(row);
  }

  const out = { asOf, checkedOpen: [], checkedOpenMoney: [], waiting: [],
                overdue: [], dueToday: [], hoofRechecks: [], repeatBreeders: [],
                reviewRequired: 0, reviewCows: [], notes };
  for (const [key, entry] of cows) {
    const holds = globalHolds.concat(entry.holds);
    const s = cowStatus(entry.row, byCow.get(key) || [], vocab, asOf, holds);
    const label = { name: entry.row.name || "", num: entry.num, key };
    if (s.state === "review_required") {
      out.reviewRequired++;
      if (entry.duplicate) label.name = "";
      out.reviewCows.push({ ...label, reasons: s.reviewReasons });
      continue;
    }
    if (s.state === "exited") continue;
    if (s.state === "checked_open") {
      out.checkedOpen.push(label);
      if (s.daysSinceCalving != null && s.daysSinceCalving > 150) out.checkedOpenMoney.push(label);
    } else if (s.state === "waiting_on_check") {
      const wait = { ...label, lastService: s.lastService,
                     services: s.services, daysSinceCalving: s.daysSinceCalving,
                     lastCheck: s.lastCheck };
      out.waiting.push(wait);
      const days = asOf - s.lastService;
      if (days > 45) out.overdue.push(wait);
      else if (days === 45) out.dueToday.push(wait);
    }
    if (s.repeatBreeder) out.repeatBreeders.push(label);
    if (s.hoofFlag) out.hoofRechecks.push(label);
  }
  out.waiting.sort((a, b) => a.lastService - b.lastService);
  out.moneyPerMonth = out.checkedOpenMoney.length * 4 * 30;
  out.readout = {
    cowsRead: cowRows.length,
    eventsRead: eventRows.length,
    cowsKept: cows.size,
    eventsUsed: eventRows.length - notes.orphanEvents,
    unmappedRows: Object.values(notes.unmapped).reduce((sum, count) => sum + count, 0),
  };
  return out;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseCsv, parseDate, isoOf, loadVocabulary, cowStatus, runBrain };
}
