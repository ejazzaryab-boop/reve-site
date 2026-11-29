+++
slug = "printable-injection-site-rotation-log"
title = "Injection Site Rotation Log | Revé"
h1 = "A printable *injection site log* with a body map"
crumb = "Injection site log"
category = "Printable logs"
description = "Print a front and back body map with 12 site codes, then fill 42 blank rows: date, time, site code, cycle day, cycle phase, and notes."
lede = "Checked Nov 29, 2026. Print the map, write a site code on a blank row, and keep the paper for yourself and your clinician."
published = 2026-11-29
updated = 2026-11-29
about = ["Subcutaneous injection", "Menstrual cycle", "Personal health record"]
related_guides = ["is-reve-legit", "can-clue-track-peptides", "peptide-and-cycle-tracking-glossary"]
related_pages = ["/peptide-and-cycle-log-template/", "/cycle-phase-calculator/", "/what-to-track-in-a-peptide-journal/", "/notes-for-your-clinician/"]
faq_heading = "Questions about this paper log"
boundary = "This page is a blank personal record, not medical advice. It does not choose a site, a schedule, or a change in care. Follow your clinician's instructions."
summary = """
This free sheet prints a front and back body map with 12 site codes and a log of 42 blank rows. Write the date, the time, the site code, the cycle day, and the cycle phase (menstrual, follicular, ovulatory, or luteal). Notes are for things you choose to record, such as mood, energy, sleep, or appetite. Print it on US Letter or A4 and keep it for yourself and your clinician.
"""

[[faq]]
q = "Can I type into this log and save it?"
a = "No. The rows are blank on the page so you can print them and write with a pen. This website does not store what you write. A second copy is another printout, not a saved file."

[[faq]]
q = "What if the spot I used is not one of the 12 codes?"
a = "Write the closest code and put your own words in Notes, or leave the code blank and describe the spot in Notes. The codes are labels for the areas named below. Your clinician's names win if they differ."

[[faq]]
q = "Which code should I use next?"
a = "This sheet does not pick the next spot. Write the code for an area you used. MedlinePlus says to change the site from one injection to the next. Follow the instructions your clinician gave you."

[[faq]]
q = "How do I know which cycle phase to write?"
a = "Write menstrual, follicular, ovulatory, or luteal only if that is the word you already use for that day. This sheet does not calculate a phase or assign one to a date. The cycle phase calculator is a separate page."

[[faq]]
q = "Does the Revé app include this body map?"
a = "No. The US App Store listing describes cycle phase tags, mood, energy, sleep, appetite, changes you notice, measurements, and progress photos. It does not describe an injection site field or a body map. This page is the paper record."

[[faq]]
q = "What paper size should I choose?"
a = "In the print dialog, choose US Letter or A4. The map is laid out to fit either page, and the rows continue on the next pages. Print another copy when you want more blank rows."

[[sources]]
title = "Subcutaneous (SQ) injections"
publisher = "MedlinePlus"
url = "https://medlineplus.gov/ency/patientinstructions/000430.htm"
note = "Reviewed Oct 19, 2025. Names the upper arm, outer thigh, and belly areas, and the quoted lines on changing the site."

[[sources]]
title = "Medication Routes of Administration"
publisher = "StatPearls, National Library of Medicine"
url = "https://www.ncbi.nlm.nih.gov/books/NBK568677/"
note = "Last update Aug 23, 2023. Also names the upper back and the upper buttock area behind the hip bone."

[[sources]]
title = "Physiology, Female Reproduction"
publisher = "StatPearls, National Library of Medicine"
url = "https://www.ncbi.nlm.nih.gov/books/NBK537132/"
note = "Last update Mar 20, 2024. Follicular phase, ovulation between the phases, and luteal phase."

[[sources]]
title = "Your menstrual cycle"
publisher = "Office on Women's Health"
url = "https://www.womenshealth.gov/menstrual-cycle/your-menstrual-cycle"
note = "Page last updated Jan 13, 2025. Day 1 is the first day of a period. The cycle runs to the next period."

[[sources]]
title = "Reve: Peptide & Cycle Tracker on the App Store"
publisher = "Apple"
url = "https://apps.apple.com/us/app/reve-peptide-cycle-tracker/id6810085933"
note = "Cycle phase tags, mood, energy, sleep, appetite, changes noticed, measurements, progress photos, and phase by phase comparison. No injection site field or body map is described."
+++

<style>
.site-sheet, .log-sheet { border: 1px solid #E7E1D5; border-radius: 18px; background: #FCFBF7; padding: 16px 16px 8px; margin: 8px 0 22px; }
.sheet-kicker { font: 500 11px/1.4 "IBM Plex Mono", ui-monospace, monospace; letter-spacing: 0.12em; text-transform: uppercase; color: #857C6E; margin: 0 0 6px; }
.sheet-title { font-family: Newsreader, Georgia, serif; font-weight: 500; font-size: 28px; line-height: 1.15; color: #211D17; margin: 0 0 8px; }
.sheet-lead, .sheet-note { color: #211D17; font-size: 15px; line-height: 1.45; margin: 0 0 12px; }
.site-maps { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0 0 12px; }
.site-map { margin: 0; background: #fff; border: 1px solid #E7E1D5; border-radius: 12px; padding: 8px; }
.site-map svg { display: block; width: 100%; height: auto; }
.site-map figcaption { font-size: 13px; line-height: 1.4; color: #5A5247; margin-top: 4px; text-align: center; }
.prose .site-sheet table, .prose .log-sheet table { width: 100%; min-width: 0; border-collapse: collapse; font-size: 14px; line-height: 1.35; }
.site-sheet th, .site-sheet td, .log-sheet th, .log-sheet td { border: 1px solid #E7E1D5; padding: 6px 8px; text-align: left; vertical-align: top; background: #fff; color: #211D17; }
.site-sheet thead th, .log-sheet thead th { font: 500 11px/1.3 "IBM Plex Mono", ui-monospace, monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #5A5247; background: #F0ECE2; }
.log-sheet td { height: 34px; }
.log-scroll { overflow-x: auto; }
.print-log { font: 600 16px/1 "Hanken Grotesk", system-ui, sans-serif; background: #034F32; color: #FBF9F4; border: 0; border-radius: 999px; padding: 12px 22px; cursor: pointer; }
.print-log:hover { background: #023824; }
.print-log:focus-visible { outline: 2px solid #034F32; outline-offset: 3px; }
.visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media (max-width: 640px) {
  .site-maps { grid-template-columns: 1fr; }
  .log-sheet table { min-width: 640px; }
}
@media print {
  header, footer, .skip-link, .breadcrumbs, .byline, .short-answer, nav.contents, .content-hero, #faq, .sources, .related, .editorial-band, .cta, .no-print, .callout { display: none !important; }
  .prose > h2, .prose > p, .prose > ul, .prose > ol { display: none !important; }
  body { background: #fff !important; }
  .wrap, .narrow, .prose, main, article { max-width: none !important; width: auto !important; padding: 0 !important; margin: 0 !important; }
  .site-sheet, .log-sheet { border: 0; border-radius: 0; background: #fff; padding: 0; margin: 0; box-shadow: none; }
  .site-sheet { break-after: page; }
  .site-maps { align-items: start; gap: 8px; }
  .site-map { border: 0; padding: 0; }
  .site-map svg { max-height: 3.15in; width: auto; margin: 0 auto; }
  .site-sheet table { font-size: 9px; }
  .site-sheet th, .site-sheet td { padding: 1px 4px; }
  .site-sheet th, .site-sheet td, .log-sheet th, .log-sheet td { border-color: #211D17; padding: 2px 4px; }
  .log-sheet thead { display: table-header-group; }
  .log-sheet tr, .site-sheet tr { break-inside: avoid; }
  .log-sheet td { height: 0.4in; }
  .log-scroll { overflow: visible; }
  .log-sheet table { min-width: 0 !important; font-size: 10px; }
  .sheet-title { font-size: 18px; }
  .sheet-lead, .sheet-note, .site-map figcaption { font-size: 9px; }
  @page { margin: 0.5in; }
}
</style>

<p class="no-print"><button type="button" class="print-log" onclick="window.print()">Print this log</button></p>

## How to use the sheet

In the print dialog, choose US Letter or A4. The map prints first. The blank rows follow.

Write one row when you want a record. Put the date, the time, and the site code from the map. Add your cycle day and your cycle phase when you want them on that row. In Notes, write only what you choose, such as mood, energy, sleep, or appetite.

The sheet is a personal record for you and your clinician. Follow the instructions your clinician already gave you.

## What the codes stand for

A subcutaneous injection goes into the fatty tissue just under the skin. [MedlinePlus](https://medlineplus.gov/ency/patientinstructions/000430.htm) names three areas for that kind of injection. The upper arm zone is the side or back of the arm, at least 3 inches below the shoulder and 3 inches above the elbow. The thigh zone is the outer side of the upper thigh. The belly zone is below the ribs and above the hip bones, at least 2 inches from the belly button.

A [National Library of Medicine review](https://www.ncbi.nlm.nih.gov/books/NBK568677/) also names the upper back and the upper buttock area behind the hip bone. The 12 codes split those areas into your left and your right. The belly codes also split upper and lower. The letters are labels for the row you write.

> Change your injection site from one injection to the next, at least 1 in apart. This will keep your skin healthy and help your body absorb the medicine well.

That passage is quoted from MedlinePlus. Follow your clinician's instructions. This sheet records the code you write.

<div class="site-sheet">
<p class="sheet-kicker">Revé. Personal record.</p>
<h2 class="sheet-title">Front and back site map</h2>
<p class="sheet-lead">Left and right mean your own left and right. On each drawing, your left is on the right side of the page, as in a mirror. The dot on the front is the navel. It is not a code. U1 and U2 are the same codes on both drawings.</p>
<div class="site-maps">
<figure class="site-map">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 520" role="img" aria-labelledby="front-title front-desc">
<title id="front-title">Front body map with site codes</title>
<desc id="front-desc">A simple front view. Your right is on the left side of the drawing. U2 is the upper arm on your right. U1 is the upper arm on your left. A2 and A4 are the upper and lower belly on your right. A1 and A3 are the upper and lower belly on your left. T2 is the front of the thigh on your right. T1 is the front of the thigh on your left. A small dot marks the navel and is not a code.</desc>
<rect width="300" height="520" fill="#ffffff"/>
<text x="150" y="22" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" fill="#5A5247">FRONT</text>
<text x="16" y="44" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="11" fill="#211D17">Your right</text>
<text x="284" y="44" text-anchor="end" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="11" fill="#211D17">Your left</text>
<circle cx="150" cy="78" r="26" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="58" y="118" width="44" height="148" rx="16" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="198" y="118" width="44" height="148" rx="16" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<text x="80" y="198" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">U2</text>
<text x="220" y="198" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">U1</text>
<rect x="108" y="112" width="84" height="188" rx="18" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="116" y="186" width="32" height="48" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="152" y="186" width="32" height="48" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="116" y="238" width="32" height="48" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="152" y="238" width="32" height="48" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<text x="132" y="214" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">A2</text>
<text x="168" y="214" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">A1</text>
<text x="132" y="266" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">A4</text>
<text x="168" y="266" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">A3</text>
<circle cx="150" cy="234" r="3" fill="#211D17"/>
<rect x="112" y="318" width="34" height="160" rx="14" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="154" y="318" width="34" height="160" rx="14" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<text x="129" y="404" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">T2</text>
<text x="171" y="404" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">T1</text>
</svg>
<figcaption>Front. Belly, outer thighs, outer upper arms.</figcaption>
</figure>
<figure class="site-map">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 520" role="img" aria-labelledby="back-title back-desc">
<title id="back-title">Back body map with site codes</title>
<desc id="back-desc">A simple back view. Your right is on the left side of the drawing. U2 and U1 are the same upper arm codes as on the front. B2 is the upper back on your right. B1 is the upper back on your left. G2 is the upper buttock on your right. G1 is the upper buttock on your left.</desc>
<rect width="300" height="520" fill="#ffffff"/>
<text x="150" y="22" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" fill="#5A5247">BACK</text>
<text x="16" y="44" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="11" fill="#211D17">Your right</text>
<text x="284" y="44" text-anchor="end" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="11" fill="#211D17">Your left</text>
<circle cx="150" cy="78" r="26" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="58" y="118" width="44" height="148" rx="16" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="198" y="118" width="44" height="148" rx="16" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<text x="80" y="198" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">U2</text>
<text x="220" y="198" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="14" font-weight="600" fill="#034F32">U1</text>
<rect x="108" y="112" width="84" height="200" rx="18" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="116" y="150" width="32" height="52" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="152" y="150" width="32" height="52" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="116" y="230" width="32" height="64" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<rect x="152" y="230" width="32" height="64" fill="#F4F7F4" stroke="#034F32" stroke-width="1.25"/>
<text x="132" y="180" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">B2</text>
<text x="168" y="180" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">B1</text>
<text x="132" y="266" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">G2</text>
<text x="168" y="266" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, sans-serif" font-size="13" font-weight="600" fill="#034F32">G1</text>
<rect x="112" y="330" width="34" height="148" rx="14" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
<rect x="154" y="330" width="34" height="148" rx="14" fill="#ffffff" stroke="#211D17" stroke-width="1.5"/>
</svg>
<figcaption>Back. Upper back and upper buttock.</figcaption>
</figure>
</div>
<table>
<caption class="sheet-note">Same codes as the drawings. Write the code in the log, or describe the spot in Notes.</caption>
<thead>
<tr><th scope="col">Code</th><th scope="col">Area</th></tr>
</thead>
<tbody>
<tr><th scope="row">A1</th><td>Abdomen, upper, your left</td></tr>
<tr><th scope="row">A2</th><td>Abdomen, upper, your right</td></tr>
<tr><th scope="row">A3</th><td>Abdomen, lower, your left</td></tr>
<tr><th scope="row">A4</th><td>Abdomen, lower, your right</td></tr>
<tr><th scope="row">T1</th><td>Upper thigh, outer side, your left</td></tr>
<tr><th scope="row">T2</th><td>Upper thigh, outer side, your right</td></tr>
<tr><th scope="row">U1</th><td>Upper arm, outer, your left</td></tr>
<tr><th scope="row">U2</th><td>Upper arm, outer, your right</td></tr>
<tr><th scope="row">B1</th><td>Upper back, your left</td></tr>
<tr><th scope="row">B2</th><td>Upper back, your right</td></tr>
<tr><th scope="row">G1</th><td>Upper buttock, behind the hip, your left</td></tr>
<tr><th scope="row">G2</th><td>Upper buttock, behind the hip, your right</td></tr>
</tbody>
</table>
</div>

## Cycle day and cycle phase

The cycle day cell is the number you already use inside one menstrual cycle. The [Office on Women's Health](https://www.womenshealth.gov/menstrual-cycle/your-menstrual-cycle) counts day 1 as the first day of a period, and counts the cycle from that day to the first day of the next period. Write the number you already use.

The cycle phase cell is one word, if you want it on the row: menstrual, follicular, ovulatory, or luteal. A [National Library of Medicine review](https://www.ncbi.nlm.nih.gov/books/NBK537132/) divides the cycle into a follicular phase and a luteal phase, with ovulation between them. The follicular phase begins with menstrual bleeding. Ovulatory on this sheet is the word for that ovulation point. Luteal is the phase after it. Write the word you already use for that day. This sheet does not assign a phase to a date.

Phase words are also in the [cycle tracking glossary](/guides/peptide-and-cycle-tracking-glossary/). The [cycle phase calculator](/cycle-phase-calculator/) is a separate page. A checklist of other things you may log is on [what to track in a journal](/what-to-track-in-a-peptide-journal/).

## The blank log

42 blank rows are on the sheet. If you use one row a day, that is 6 weeks. If you write on fewer days, the same sheet lasts longer. Print another copy when you want more lines. Leave a row blank when you have nothing to write.

<div class="log-sheet">
<p class="sheet-kicker">Revé. Personal record. usereve.com/guides/printable-injection-site-rotation-log/</p>
<h2 class="sheet-title">Injection site log</h2>
<p class="sheet-note">Cycle phase: menstrual, follicular, ovulatory, or luteal. Notes: mood, energy, sleep, appetite, or anything else you choose to write. Follow your clinician's instructions.</p>
<div class="log-scroll">
<table>
<caption class="visually-hidden">Blank injection site log with 42 rows</caption>
<thead>
<tr>
<th scope="col">Date</th>
<th scope="col">Time</th>
<th scope="col">Site code</th>
<th scope="col">Cycle day</th>
<th scope="col">Cycle phase</th>
<th scope="col">Notes</th>
</tr>
</thead>
<tbody>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>
</tbody>
</table>
</div>
</div>

## On your phone

[Revé's US App Store listing](https://apps.apple.com/us/app/reve-peptide-cycle-tracker/id6810085933) says each check-in and each measurement is tagged with your cycle phase. You can record mood, energy, sleep, appetite, and changes you notice, and you can compare logs phase by phase and cycle to cycle. The listing does not describe an injection site field or a body map. This page is the paper record.

For other notes on paper, use the [cycle log template](/peptide-and-cycle-log-template/). Lines you may want at a visit are on [notes for your clinician](/notes-for-your-clinician/). How a log sits next to the menstrual cycle is on the [menstrual cycle tracker](/peptide-menstrual-cycle-tracker/) page.
