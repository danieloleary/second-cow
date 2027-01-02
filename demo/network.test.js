"use strict";
/*
 * Check the demo's connection policy and record its fetch calls.
 *
 *     node demo/network.test.js
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const read = (file) => fs.readFileSync(path.join(__dirname, file), "utf8");
const html = read("index.html");
const head = html.split("</head>")[0].replace(/<!--[\s\S]*?-->/g, "");
const policy = `<meta http-equiv="Content-Security-Policy" content="connect-src 'self'">`;

const csv = ["cows.csv", "events.csv", "items.csv"].map(
  (name) => "../examples/simulated-farm/" + name
);
const expected = ["../ontology/event-types.json", ...csv];
const contents = new Map(expected.map((url) => [url, read(url)]));
const requests = [];

async function fetch(url) {
  requests.push(url);
  if (!contents.has(url)) return { ok: false };
  return {
    ok: true,
    text: async () => contents.get(url),
    json: async () => JSON.parse(contents.get(url)),
  };
}

class File {
  constructor(parts, name) {
    this.name = name;
    this.contents = parts.join("");
  }
  async text() { return this.contents; }
}

const elements = new Map();
function getElementById(id) {
  if (!elements.has(id)) {
    elements.set(id, {
      textContent: "", innerHTML: "", hidden: true, style: {}, value: "",
      scrollIntoView() {},
      querySelectorAll() { return []; },
      handlers: {},
      addEventListener(type, handler) {
        if (!this.handlers[type]) this.handlers[type] = [];
        this.handlers[type].push(handler);
      },
    });
  }
  return elements.get(id);
}

// The page starts each run without returning its promise.
// All file reads resolve before the next turn of the event loop.
const settle = () => new Promise((resolve) => setImmediate(resolve));

async function main() {
  const context = vm.createContext({ fetch, File, document: { getElementById }, navigator: {} });
  const inline = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInContext(read("brain.js"), context, { filename: "brain.js" });
  vm.runInContext(inline, context, { filename: "index.html" });
  await settle();

  const brief = getElementById("brief");
  const rendered = () => !brief.hidden && brief.innerHTML.includes("Checked open");
  const urls = new Set(requests);
  const cases = [
    ["the page sets connect-src to 'self'", head.includes(policy)],
    ["all fetch calls use relative paths on this site",
      requests.every((url) => typeof url === "string" && url.startsWith("../"))],
    ["the example fetches only the vocabulary and the three herd files",
      urls.size === expected.length && expected.every((url) => urls.has(url))],
    ["the example herd gives a brief", rendered()],
  ];

  const before = requests.length;
  brief.innerHTML = "";
  const files = csv.map((url) => new File([contents.get(url)], path.basename(url)));
  const drop = getElementById("drop");
  for (const handler of drop.handlers.drop) {
    handler.call(drop, { preventDefault() {}, dataTransfer: { files } });
  }
  await settle();
  cases.push(["the dropped files give a fresh brief", rendered()]);
  cases.push(["dropping files makes no fetch calls", requests.length === before]);

  let failed = 0;
  for (const [name, ok] of cases) {
    console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
    if (!ok) failed++;
  }
  console.log(`${cases.length} cases, ${failed} failed.`);
  if (failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error("FAIL - could not run the demo", error);
  process.exitCode = 1;
});
