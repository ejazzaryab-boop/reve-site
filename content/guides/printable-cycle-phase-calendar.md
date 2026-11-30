+++
slug = "printable-cycle-phase-calendar"
title = "Printable Cycle Phase Calendar | Revé"
h1 = "A printable cycle phase calendar *you fill in yourself*"
crumb = "Cycle phase calendar"
category = "Cycle logging"
description = "Blank calendar for one cycle, 38 rows on one page. You write the cycle day, the phase, and what you logged."
lede = "Checked Nov 30, 2026. One blank page for one cycle. You write the day, the phase, and your own notes."
published = 2026-11-30
updated = 2026-11-30
omit_sources_date = true
about = ["Menstrual cycle", "Cycle phase"]
related_guides = ["peptide-and-cycle-tracking-glossary", "can-clue-track-peptides", "is-reve-legit"]
related_pages = ["/cycle-phase-calculator/", "/peptide-and-cycle-log-template/", "/peptide-menstrual-cycle-tracker/"]
faq_heading = "Questions about this calendar"
cta_heading = "Your check-ins, tagged to your cycle."
boundary = "This page is general information, not medical advice. The calendar is a blank log. It does not assign a phase, recommend a dose, or tell you to change what you do. Talk with a clinician about your own care."
summary = """
A blank calendar for one menstrual cycle has 38 rows on a single page. You write the cycle day, the phase, what you logged, mood, energy, sleep, appetite, and notes. The Office on Women's Health counts day 1 as the first day of bleeding and calls periods regular when they usually come every 24 to 38 days. The sheet does not fill in a phase, and it does not tell you what to do.
"""

[[faq]]
q = "What if my cycle is shorter than 38 days?"
a = "Leave the extra rows blank. Day 1 is still the first day of bleeding, and you stop the numbers when the next period starts. That next period is day 1 on a new printed page."

[[faq]]
q = "What if I do not know which phase word to write?"
a = "Leave the cell blank, or write the word you already use. The cycle phase calculator can estimate a label from a start date and a usual length. You copy that word over yourself. This sheet does not calculate it, and it does not confirm that ovulation happened."

[[faq]]
q = "Should I change what I do because of the phase I wrote?"
a = "No. The phase cell is a label so you can read one cycle next to a later one. This page does not tell you what to take, what to eat, or how to spend the day. Talk with a clinician about your own care."

[[faq]]
q = "Does this website save what I write?"
a = "No. The cells are empty on purpose, for a pen on paper. Nothing you write is stored or sent. If you want another blank cycle, print the page again."

[[faq]]
q = "What if my cycle runs past the last row?"
a = "Print another copy and continue the day numbers on it. Write the same start date at the top so the pages stay together. The second page is more blank rows."

[[sources]]
title = "Your menstrual cycle"
publisher = "Office on Women's Health, U.S. HHS"
url = "https://www.womenshealth.gov/menstrual-cycle/your-menstrual-cycle"
note = "Day 1, a typical 28 days, a regular span of 24 to 38 days, and 7 to 19 days from ovulation to the next period."

[[sources]]
title = "About Menstruation"
publisher = "Eunice Kennedy Shriver National Institute of Child Health and Human Development"
url = "https://www.nichd.nih.gov/health/topics/menstruation/conditioninfo"
note = "Menstrual phase as the bleeding, average bleeding about 5 days, and ovulation timing in an average cycle."

[[sources]]
title = "Progesterone and the luteal phase: a requisite to reproduction"
publisher = "Obstetrics and Gynecology Clinics of North America"
url = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4436586/"
note = "Mesen and Young, 2015. Follicular phase, ovulation between the phases, and the luteal phase."

[[sources]]
title = "Reve: Peptide & Cycle Tracker on the App Store"
publisher = "Apple"
url = "https://apps.apple.com/us/app/reve-peptide-cycle-tracker/id6810085933"
note = "US listing. Mood, energy, sleep, appetite, and cycle phase on each dose, check-in, and measurement."
+++

## The blank page

Print the sheet below. It is one cycle, with 38 empty rows. Each row has a cell for the cycle day, the phase, what you logged, mood, energy, sleep, appetite, and notes. You write every cell. The page does not number the days or name the phases for you.

<style>
.cycle-sheet { margin: 8px 0 28px; }
.cal-actions { margin: 0 0 12px; }
.cal-print {
  appearance: none; font: 600 15px/1 var(--sans); color: #fff; background: var(--accent);
  border: 0; border-radius: 999px; padding: 12px 18px; cursor: pointer;
}
.cal-print:hover { text-decoration: none; }
.cal-hint { margin: 8px 0 0; color: var(--muted); font-size: 14px; }
.cal-scroll { overflow-x: auto; border: 1px solid var(--border); border-radius: 14px; background: var(--card); }
.cal-head { padding: 16px 16px 10px; }
.cal-kicker {
  margin: 0 0 4px; font: 500 11px/1.4 var(--mono); letter-spacing: 0.14em;
  text-transform: uppercase; color: var(--muted);
}
.cal-title { margin: 0 0 6px; font-family: var(--serif); font-weight: 500; font-size: 28px; line-height: 1.15; color: var(--ink); }
.cal-line { margin: 0 0 4px; color: var(--ink); font-size: 16px; }
.cal-line .blank { display: inline-block; min-width: 11em; border-bottom: 1px solid var(--ink); transform: translateY(-3px); }
.cal-fine { margin: 0; color: var(--ink-soft); font-size: 14px; line-height: 1.4; }
.prose table.cal { width: 100%; min-width: 720px; border-collapse: collapse; table-layout: fixed; margin: 0; font-size: 13px; line-height: 1.2; }
.prose table.cal th, .prose table.cal td {
  border: 1px solid #d9d1c4; text-align: left; vertical-align: bottom;
  padding: 0 4px; background: #fff; color: var(--ink);
}
.prose table.cal th {
  font: 500 10px/1.2 var(--mono); letter-spacing: 0.04em; text-transform: uppercase;
  color: var(--muted); background: var(--card-alt); padding: 6px 4px; white-space: nowrap;
}
.prose table.cal td { height: 30px; }
.prose table.cal col.d { width: 7%; }
.prose table.cal col.p { width: 12%; }
.prose table.cal col.w { width: 18%; }
.prose table.cal col.m { width: 10%; }
.prose table.cal col.e { width: 10%; }
.prose table.cal col.s { width: 10%; }
.prose table.cal col.a { width: 11%; }
.prose table.cal col.n { width: 22%; }
.prose table.cal caption { caption-side: bottom; text-align: left; padding: 8px 12px 10px; }
@media print {
  @page { size: landscape; margin: 5mm; }
  header, footer, .skip-link, .content-hero, .short-answer, .contents,
  #faq, #sources, .related, .editorial-band, .cta, .no-print { display: none !important; }
  .prose > *:not(#cycle-sheet) { display: none !important; }
  html, body { background: #fff !important; color: #211D17; }
  body { font-size: 11pt; }
  main, .wrap, .narrow, .prose { max-width: none !important; width: auto !important; padding: 0 !important; margin: 0 !important; }
  #cycle-sheet { display: block !important; margin: 0; }
  .cal-scroll { overflow: visible; border: 0; border-radius: 0; background: #fff; }
  .cal-head { padding: 0 0 2pt; }
  .cal-kicker { display: none; }
  .cal-title { font-size: 11pt; margin: 0 0 1pt; }
  .cal-line { font-size: 8pt; margin: 0 0 1pt; }
  .cal-fine { font-size: 7pt; margin: 0 0 2pt; color: #211D17; }
  .prose table.cal { min-width: 0; width: 100%; font-size: 8pt; }
  .prose table.cal th { font-size: 6.5pt; letter-spacing: 0.03em; padding: 1pt 2pt; background: #fff; white-space: nowrap; }
  .prose table.cal th, .prose table.cal td { border: 0.5pt solid #b7ad9e; background: #fff; padding: 0 2pt; }
  .prose table.cal td { height: 12pt; }
  .prose table.cal caption { display: none; }
  .prose table.cal tr { break-inside: avoid; page-break-inside: avoid; }
}
</style>

<div id="cycle-sheet">
<div class="cal-head">
<p class="no-print cal-actions"><button type="button" class="cal-print" onclick="window.print()">Print this calendar</button></p>
<p class="no-print cal-hint">On a small screen, scroll the grid sideways. Energy, sleep, appetite, and notes sit to the right.</p>
<p class="cal-kicker">Blank cycle calendar</p>
<p class="cal-title">One cycle</p>
<p class="cal-line">Start of this cycle (first day of bleeding): <span class="blank" aria-hidden="true"></span></p>
<p class="cal-fine">Write the day and the phase yourself. Empty rows can stay empty. A blank log for your own notes, not medical advice.</p>
</div>
<div class="cal-scroll">
<table class="cal">
<caption class="cal-fine">38 blank rows. Cycle day, phase, what you logged, mood, energy, sleep, appetite, and notes.</caption>
<colgroup><col class="d"><col class="p"><col class="w"><col class="m"><col class="e"><col class="s"><col class="a"><col class="n"></colgroup>
<thead><tr><th scope="col">Day</th><th scope="col">Phase</th><th scope="col">What I logged</th><th scope="col">Mood</th><th scope="col">Energy</th><th scope="col">Sleep</th><th scope="col">Appetite</th><th scope="col">Notes</th></tr></thead>
<tbody>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
<tr><td></td><td></td><td></td><td></td><td></td><td></td><td></td><td></td></tr>
</tbody>
</table>
</div>
</div>

## What the phase words mean

Four words show up for the same cycle. The cells on the sheet stay empty until you write the word you mean.

| Word | What it refers to | Where this comes from |
| --- | --- | --- |
| Menstrual | The bleeding days, when the lining of the uterus is shed. Day 1 is the first day of bleeding. Average bleeding lasts about 5 days. | NICHD for the bleeding and the average of about 5 days. Day 1 is from the Office on Women's Health. |
| Follicular | From the first day of bleeding until ovulation. A follicle develops, and estrogen makes the uterine lining grow. In this split, the bleeding days are the start of the follicular phase. | Mesen and Young, 2015. |
| Ovulation | The ovary releases an egg. This is the point between the follicular phase and the luteal phase. In an average cycle of 28 days it falls around day 12 to 14, and it can fall from 10 to 21 days after day 1. | The point between the phases is from Mesen and Young, 2015. The days are from NICHD. |
| Luteal | After ovulation, until the next bleeding starts. The corpus luteum makes progesterone. If there is no pregnancy, estrogen and progesterone fall, and the next bleeding starts. From ovulation to the next period can be 7 days to 19 days. | The corpus luteum and progesterone are from Mesen and Young, 2015. The hormone fall, and the 7 to 19 days, are from the Office on Women's Health. |

The Office on Women's Health says a typical cycle is 28 days, and that periods are still regular when they usually come every 24 to 38 days. Length can change from month to month. The sheet has 38 rows so that span fits on one page. A shorter cycle leaves rows empty.

Those two ways of naming the bleeding days are both in the sources. NICHD calls the bleeding the menstrual phase. Mesen and Young start the follicular phase on the first day of bleeding and run it to ovulation, then call the rest the luteal phase. Write the word you use. The [cycle phase calculator](/cycle-phase-calculator/) can estimate a label from a start date and a usual length, for notes. Copy the word across if you want it. This sheet does not calculate it.

## The columns you write

Cycle day is your number. Day 1 is the first day of bleeding, and the count runs to the day before the next period starts.

Phase is the word for that row. The table above is what the sources mean by the four words.

What I logged is a line for anything you choose to record that day, in your own words.

Mood, energy, sleep, and appetite are there if you want a word for each. The Office on Women's Health names moodiness among the things you may want to track, and says some phone apps also track energy. Sleep and appetite are on the sheet for the same kind of note. A word in a cell is something you noticed. It is your record of that day.

Notes is for anything else on that row.

The [peptide and cycle log template](/peptide-and-cycle-log-template/) is a different sheet. It puts a date on each row. This calendar is the whole cycle on one page, and you write the day number. [What to track in a peptide journal](/what-to-track-in-a-peptide-journal/) lists other fields you might keep. Words for the phases are also in the [glossary](/guides/peptide-and-cycle-tracking-glossary/).

## The same check-ins on iPhone

Revé's US App Store listing says you can record mood, energy, sleep, appetite, and changes you notice. Every dose you log is tagged with your cycle phase, and the listing includes supplements among the doses you log. Each check-in and each measurement is tagged the same way. You can compare those logs phase by phase and cycle to cycle. This paper page does not connect to the app. Copy a line onto a row if you want it on paper. The [peptide and menstrual cycle tracker](/peptide-menstrual-cycle-tracker/) page describes that log.

## How the page prints

Use the button on the sheet, or the print command in your browser. The rest of this page stays off the paper, so the calendar is what prints.

In the print dialog, choose landscape. Then choose US Letter or A4. The table uses the width of the page. The row height is set for A4 in landscape, which is the shorter of the two. Letter keeps the same 38 rows on one page, with a little more room.

