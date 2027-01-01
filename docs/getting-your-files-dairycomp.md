# Getting your three files out of DairyComp 305

You are making three files: a cow report, an events list, and your item list. Together they are your herd's record in a form Second Cow and your own AI can read. Nothing here changes anything in DairyComp. You are only saving reports you could print today.

## Before you start

1. Make a folder on your Desktop and name it with today's date, like `Second Cow 2027-01-01`. All three files go in it.
2. Run all three reports in one sitting, one right after the other. The three files then describe the same herd on the same day, and their dates line up.
3. Use SHOW, never LIST. In DairyComp, LIST sends the report to the printer. SHOW puts it on your screen, where you can save it.

## 1. The cow report

One row per cow: her birth date, her pen, her dates, and her latest test numbers. It includes cows that have left the herd, because their events are in the second file.

1. Click into the DairyComp command line and type:

```
SHOW ID BDAT LACT CBRD PEN PN FDAT PFDAT DDAT CDAT ARDAT TBRD RPRO DIM DCC CSEX FSEX EASE MILK PMILK PEAK DMLK1 PCTF PCTP SCC GNM$ UREA CFDIF HFSCR PADPR CONDSC LMAST SMILK FOR ID>0 \B
```

2. Press Enter. The `\B` at the end is what brings in the sold and dead cows. Without it you get only the cows still in the herd, and their old events would point at cows this file never mentions.
3. Save the report: Export, then Save as CSV. Name the file `cows.csv` and put it in your folder.
4. The last row of the file says Total. Leave it there. The reader knows to skip it.

If DairyComp stops partway and asks you to select an item, one of the items in that long list is not defined on your system. Cancel, and run the short form instead:

```
SHOW ID BDAT ARDAT FOR ID>0 \B
```

If your cows carry barn names in DairyComp, add BNAME after BDAT. The short form has everything the reader needs at minimum. The long form adds the test and lactation numbers.

DairyComp writes dates month first, like 10/28/26. That is what the reader expects. Four-digit years are even better if your system shows them.

## 2. The events list

This is the herd's diary: every breeding, pregnancy check, calving, treatment, and hoof visit, one event per line, going back three years.

1. On the command line, type:

```
EVENTS\2S1095-0B ID BDAT LACT
```

2. Press Enter. The command covers three years of events (1095 days), for cows in the herd and cows that have left, and it puts her birth date on every line. Birth dates matter here: cow numbers get reused, and the birth date is what tells two cows with the same number apart.
3. If DairyComp asks which events to include, select all of them.
4. Save the list the same way: Export, then Save as CSV. Name it `events.csv`, in the same folder.

## 3. The item list

Your item list is your farm's dictionary. It says what your items and codes mean on your farm, and two farms rarely mean exactly the same thing by the same code.

1. On the command line, type `ALTER\2`. Your item list appears: every item, its number, and its description.
2. Export it: Tools, then Export, then CSV. Name the file `items.csv`, in the same folder.

That is the set. Three files, one folder.

## What to do with them

**Hand them to your own AI.** Open the [aim your agent page](https://danieloleary.github.io/second-cow/answers/aim-your-agent.html), copy the prompt there, and attach the three files to the chat. The Second Cow pack reads the DairyComp shapes just as they are, and your files stay in your chat.

**Use the live demo.** The [demo](https://danieloleary.github.io/second-cow/demo/) reads the standard three files, and one small tool in this repo turns your DairyComp reports into them:

```
python3 tools/import_dc305.py cows.csv events.csv items.csv second-cow-out
```

It writes `cows.csv`, `events.csv`, and `items.csv` in the new folder, plus an `unmapped.csv` listing any event rows it could not place, with the reason. Drop the three standard files into the demo and your morning brief builds in the browser. The full walk-through of the tools is in the [import and export runbook](import-export-runbook.md).

**Keep the originals.** The three reports you saved are the record. Do not edit them by hand; if something looks wrong, run the report again. And keep real herd files on your own machine and in your own chats. This public repo takes invented example files only.

## If a step looks different on your system

DairyComp has been installed a lot of ways over a lot of years, and three things vary from farm to farm: the menu names over the report window, the route that exports the item list, and which items your farm has defined. The commands above and the three file shapes stay the same across versions. Two helps while you work: press F1 on the command line to see the items your own system offers, and if a report comes out as a spreadsheet file instead of CSV, save it again and pick CSV. What matters is the three files at the end, with the headings DairyComp gave them.
