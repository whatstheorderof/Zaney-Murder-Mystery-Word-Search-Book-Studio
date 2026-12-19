# Zaney Murder Mystery Word Search Book Studio

Open **Open Zaney Studio.command** on macOS, or run `npm start` from the studio folder and open http://127.0.0.1:4186/ in a current desktop browser. Python 3 serves the static files. No dependency installation, remote API, database or login is required. Keep the server running while you work. Opening the HTML as a file bypasses the server and can prevent module and font loading.

## Make a paperback

1. Change the title, author and volume under **Book settings**. Open **Publishing details** for the series, imprint, year and custom subtitle. Text changes apply when you leave a field. The proof starts at the first case. Select **Front matter** to see the title and instructions.
2. Select a setting, 2–12 cases and a difficulty. For ascending books, tick the desired levels. Each case has six searches. The three grid sizes are 10, 12 and 14 letters per side, with 9, 12 and 15 words respectively.
3. Choose trim, ink and bleed. The 16 presets, mirrored margins and colour restrictions follow the Zaney Suguru + Sakuro studio. Standard colour requires at least seven cases here. Narrow or short trims use two solved grids per page. Other trims use three. An extra notes page keeps the final count even when needed.
4. Click a case in **Book outline**. The pencil edits the location, title and opening story. **Characters** and **Panoramas** open the illustrated galleries. You can also click a portrait or a scene in the proof. Numbers 1–6 open each search. **New grid** replaces just that puzzle while preserving its evidence. Use **Verdict** and **Answers** to check a case. Arrow keys turn pages. Use + and − to zoom, the percentage to fit, and **Guides** to view safe areas. Guides stay out of the PDFs.
5. **Save book** stores a copy in the current browser. Saving an opened book updates it. Use **Create next volume** for a new one. It resets case overrides and grid changes. Save before switching books. Export a JSON production manifest to back up the recipe or move it to another browser. Use **Library → Import manifest** to restore it. The library belongs to the current browser and origin.
6. **Export KDP → KDP package** produces a ZIP with two PDFs. Use the interior as the manuscript. The separate UK/US upload sheet contains metadata, suggested keywords, sizing and a checklist. The menu also offers individual files, the manifest and browser printing. For printing, use actual size with backgrounds on and headers and footers off. Prefer the direct download for exact page boxes and embedded artwork.
7. Proof the whole book and check KDP Print Previewer. Review the original AI-generated illustrations and case text, complete KDP’s content disclosures, and prepare a separate wraparound cover. Nothing is uploaded automatically.

## Panorama width and KDP bleed

Set **Print settings → KDP bleed** before exporting. All manuscript pages use the same paper size. Only case panoramas extend beyond the text area. Portraits adapt to the available space, with four across on square trims and a separate cast column below the landscape panorama.

| Studio option | Panorama | Select in KDP |
| --- | --- | --- |
| Full bleed + Protect binding (default) | Keeps the page-count-based gutter at the spine and extends to the outer cut. | Bleed (PDF only) |
| No bleed | Fills the width between the safe margins. Choose this for the most protection against cutting variation. | No bleed |
| Full bleed + Print to spine | Runs from the spine to the outside edge. Binding can obscure some of the inner edge. | Bleed (PDF only) |

**Guides** shows trim and text boundaries. **Trimmed** simulates the nominal cut on bleed pages. Neither overlay prints. Actual cuts and binding may vary. For a 7 × 10 in trim the bleed PDF is 7.125 × 10.25 in, with 0.125 in added at the top, bottom and outside, alternating sides. The drawing ends at the outer trim. Only a reflected extension fills the extra strip. Bleed packages have distinct file names and a matching upload sheet.

Use the direct PDF export. It sets the trim and bleed boxes and checks artwork placement, text bounds and portrait spacing. It embeds the source pixels in greyscale and stops if an illustration falls below 300 pixels per printed inch (PPI) or the file dimensions have changed. Browser print drivers can change the resolution or page size.

Every case uses one continuous panorama across the available width, including square, landscape and A4 interiors. The 32 panoramas are 2,792–2,863 pixels wide. At 8.5 × 11 in with a 0.375 in protected gutter they print at 343 PPI or higher. Even at the full 8.5 in from spine to cut, the minimum is 328 PPI. The 112 portraits each have 627 × 627 source pixels. The studio shows the lowest panorama resolution for the current book and the individual PPI for every gallery choice. The gallery uses lightweight previews. The book and PDF use the print originals.

Earlier saved books and manifests keep their explicit print settings, stories, artwork selections and puzzle seeds. If a full-bleed book has no binding preference, it gets a protected gutter. Re-exporting uses the redrawn art for each selection. Keep the previous PDF for an identical reprint. Review fine lines and outer edges in KDP Print Previewer and order a proof before publication. See [KDP trim, bleed and margins](https://kdp.amazon.com/en_US/help/topic/GVBQ3CMEQW3W2VL6) and [paperback submission guidelines](https://kdp.amazon.com/en_US/help/topic/G201857950).

## Casting and illustration

- Under **Illustrations**, choose a character collection, panorama rotation and whether to print portraits. The default mixed book uses 12 different panoramas and 48 different faces. The first three mixed volumes together use all 112 faces. Each original setting has five views and each new setting has three. **Original rotation** keeps the earlier selections.
- In **Characters**, select one of the four suspects at the top. Choose from 112 names with occupations, 112 names with roles from the setting, or **Portrait only** to keep the writing. Edit the name and role directly. **Recast all four** avoids portraits used elsewhere in the book. **Apply cast** updates the case, verdict and solution together. Each case needs four distinct names and four distinct portraits.
- In **Panoramas**, the views for the current setting come first. Filter by location to find a particular scene. A choice from another setting changes only the picture. **Use book setting** clears the individual override. Both galleries have an **Unused only** filter to hide pictures used in other cases. Closing a gallery discards uncommitted changes.
- The pencil beside **Briefing** opens the **Story library**. Choose from 12 local stories and eight shared stories. You can adjust the title and text before applying them. Used stories carry a case number. **Restore story** returns to the generated briefing and keeps your cast and scenery.
- Per-case choices take priority over book settings. **Restore cast** clears the overrides for all four suspects in that case. Story, illustration and cast edits leave the searches intact. Changing **Case setting** updates that case’s briefing, rooms, roles, panorama and six word searches. Its names and portraits stay in place. Changing the whole book’s setting resets case overrides, so save first.
- Original version 1 manifests reopen with their original stories, extended classic scenes and names-only layout. **Make illustrated copy** keeps the original in the library and creates a separate draft with the revised openings and illustrated layout. Custom edits are retained. Books from versions 2.0–2.3 offer **Make expanded copy** to start a new draft using the new rotation. Check any custom stories and portraits against the new settings. Open expanded books in version 2.4 or later.

## Content and reproducibility

The library has 104 stories. **Mixed settings · all eight** uses 96 different openings across the first eight full volumes. **New settings only** takes you to Bellwether College, RMS Nightingale, The Aldwych Museum and Hotel Silberwald. Its first volume includes all 12 new panoramas and 32 new faces. **Original settings only** visits the manor, railway, coast and theatre. Each four-setting collection has four volumes of distinct openings.

For a single-setting book, volume 1 uses the 12 dedicated stories. Volume 2 starts with the eight shared stories before returning to that setting’s first four mysteries. Shorter books use the first cases from the same sequence. Check the story, scenery and cast together before publication. Changing the illustration or case text leaves the evidence unchanged.

A seeded generator adapts Zaney Search’s placements and path checks. It scans all eight directions for accidental duplicate targets. Each numbered target hides one clue letter in an unused square below its first letter. Every pair of clues identifies one of four candidates. The generator verifies all three deductions by reading evidence from the finished grids. The same recipe and studio release reproduce the same puzzles. Changing the title or print format does not change the grids. Volume and setting select new seeds. The export dialog warns about matching grids in other locally saved books.

The PDF renderer, upload sheet, font files and ZIP writer are adapted from Zaney Suguru + Sakuro Book Studio. The cast includes names from Zaney Logic. The print faces and vendored libraries include their licences. See [new destinations and prompts](assets/DESTINATIONS.md) for version 2.4, [wide artwork and prompts](assets/WIDE-ARTWORK.md) for version 2.3, [print plates](assets/PRINT-ARTWORK.md) for the first 48 portraits and original scene sources, and [earlier artwork](assets/ARTWORK.md) for the original editions.

## Verification

Run `npm run check` to exercise 23,760 grids, all supported trim/ink/bleed combinations, clue necessity, portability, regeneration and pagination. Open http://127.0.0.1:4186/scripts/layout.html for a browser-based print check. A completed run shows an empty object if there are no failed measurements. The PDF export also checks every page for overflow and reports the first page that needs attention.
