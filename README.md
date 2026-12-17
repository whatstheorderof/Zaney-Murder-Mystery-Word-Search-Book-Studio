# Zaney Murder Mystery Word Search Book Studio

Open **Open Zaney Studio.command** on macOS, or run `npm start` from the studio folder and open http://127.0.0.1:4186/ in a current desktop browser. Python 3 serves the static files. No dependency installation, remote API, database or login is required. Keep the server running while you work. Opening the HTML as a file bypasses the server and can prevent module and font loading.

## Make a paperback

1. Change the title, author and volume under **Book settings**. Open **Publishing details** for the series, imprint, year and custom subtitle. Text changes apply when you leave a field. The proof starts at the first case. Select **Front matter** to see the title and instructions.
2. Select a setting, 2–12 cases and a difficulty. For ascending books, tick the desired levels. Each case has six searches. The three grid sizes are 10, 12 and 14 letters per side, with 9, 12 and 15 words respectively.
3. Choose trim, ink and bleed. The 16 presets, mirrored margins, blank bleed allowance and colour restrictions follow the Zaney Suguru + Sakuro studio. Standard colour requires at least seven cases here. Narrow or short trims use two solved grids per page. Other trims use three. An extra notes page keeps the final count even when needed.
4. Click a case in **Book outline**. The pencil edits the title, opening story and names. Numbers 1–6 open each search. **New grid** replaces just that puzzle while preserving its evidence. Use **Verdict** and **Answers** to check a case. Arrow keys turn pages. Use + and − to zoom, the percentage to fit, and **Guides** to view safe areas. Guides stay out of the PDFs.
5. **Save book** stores a copy in the current browser. Saving an opened book updates it. Use **Create next volume** for a new one. It resets case overrides and grid changes. Save before switching books. Export a JSON production manifest to back up the recipe or move it to another browser. Use **Library → Import manifest** to restore it. The library belongs to the current browser and origin.
6. **Export KDP → KDP package** produces a ZIP with two PDFs. Use the interior as the manuscript. The separate UK/US upload sheet contains metadata, suggested keywords, sizing and a checklist. The menu also offers individual files, the manifest and browser printing. For printing, use actual size with backgrounds on and headers and footers off. Prefer the direct download for exact page boxes and embedded artwork.
7. Proof the whole book and check KDP Print Previewer. Review the original AI-generated illustrations and case text, complete KDP’s content disclosures, and prepare a separate wraparound cover. Nothing is uploaded automatically.

## Content and reproducibility

The opening stories, cast and illustrations come from a finite library. Mixed volumes 1 and 2 use disjoint sets of 12 stories. Later volumes reuse stories. Single-setting books reuse their 12 available stories. Each setting has one panoramic illustration. Edit the briefings before making further editions and check for repeated stories across series. The generator does not rewrite user-authored story details to match the evidence.

A seeded generator adapts Zaney Search’s placements and path checks. It scans all eight directions for accidental duplicate targets. Each numbered target hides one clue letter in an unused square below its first letter. Every pair of clues identifies one of four candidates. The generator verifies all three deductions by reading evidence from the finished grids. The same recipe and studio release reproduce the same puzzles. Changing the title or print format does not change the grids. Volume and setting select new seeds. The export dialog warns about matching grids in other locally saved books.

The PDF renderer, upload sheet, font files and ZIP writer are adapted from Zaney Suguru + Sakuro Book Studio. The cast includes names from Zaney Logic. The print faces and vendored libraries include their licences. See assets/ARTWORK.md for illustration provenance.

## Verification

Run `npm run check` to exercise 10,800 grids, all supported trim/ink/bleed combinations, clue necessity, portability, regeneration and pagination. Open http://127.0.0.1:4186/scripts/layout.html for a browser-based print check. A completed run shows an empty object if there are no failed measurements. The PDF export also checks every page for overflow and reports the first page that needs attention.
