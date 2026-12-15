# Death Is a Door — working notes for Claude

Group exhibition curated by Doug Crocco · Big Pictures LA × CC Jasper, 131 Chrystie St, NYC.
Nov 12 – Dec 20, 2026. Director: Sienna (s@ccjasper.nyc). Gallery: gallery@ccjasper.nyc.

## What's what (names Doug uses)
- **The site** — public show site: https://dougcrocco.github.io/death-is-a-door-site/ (index.html, a paged React/x-dc doc; pages flip with arrows).
- **The real pages / team pages** — workroom pages behind a team password (desk.html, rsvps.html, emails.html, contacts.html, offer-sheets.html, agreements/…). Hub: team.html.
- **The Team Preview** — a private Claude artifact copy of all team pages, read-only, no sign-in:
  https://claude.ai/artifact/7BCmYAJes16yLwxy8uQYCH (slug 32038599-a84c-44f7-bc27-f0f1c6895da2).
  Built from this repo + `preview-shim.js` (fakes sign-in, serves `didad-snapshot.json`, blocks all writes/sends).
  Whenever a team page changes, republish it there too. "Refresh the Team Preview" = re-fetch the shared store snapshot and republish.
  Doug can't type in the built-in browser pane, so use the Team Preview or screenshots to show team-page changes.

## How things work
- Hosting: GitHub Pages from `main`. Push = live in ~1–2 min (users may need Cmd+Shift+R).
- Shared data store: Apps Script web app (SYNC_URL in sync.js). Writes need the team password; never put the password in this repo (it's public).
- Mailer: Apps Script "DIAD mailer" (apps-script/diad-mailer.gs, URL in mail.js). Sends offer sheets/press/preview emails, CCs s@, gallery@, doug@allart.la.
  Also saves public sign-ups (action:'signup') — rsvp-closing.html and walkthrough.html post there. TEAM_PASS lives only in the deployed Apps Script.
- Prices on the site: prices.js adds a per-work "See price" button (each revealed individually). Keep in sync with price-list.html.
- Commits: author dougcrocco; add the Claude co-author/session trailer.

## Emails (Brevo)
- Walkthrough/show update (sent Dec 9) and Closing party reminder (send Thu Dec 17). Team copies: email/show-update.html, email/closing-reminder.html; team page emails.html.
- Email images live at email/art/ on the site; Brevo HTML uses absolute URLs to them.
- Reminder still needs: real YouTube + podcast links for the three talks (#YOUTUBE-… / #PODCAST-… placeholders) and Doug's More Light episode link.

## Decisions / preferences to respect
- Closing party: Sun Dec 20, 6–9 pm at Fig. 19; DJ set by Tom DeLaney (say "DJ set", not "music by").
- Caco's The Isle of the Dead 2026 is sold ("a New York collector" — never name the buyer). Shown as plain "Sold", no red dot.
- Ben & Meredith talk title: "Paintings in Dialogue: Artist Conversation".
- Don't alter L's artwork photo colors; leave artist name "L" as is.
- No apartment photos in anything for this show. No arches/"AI-trend" motifs.
- Tone: confident, not salesy ("work information and availability by inquiry").
- In the gallery: two site pages (Opening night — layout M; Talks & gatherings), plus in-the-gallery.html.
- Installation views: Doug's door (clean shot) is 1/4.

## The catalogue (book.html)
- 7 × 10 in, light interior, black cover/back. Plates are grouped into 7 chapters that follow the essay's passages (The closed door; The crossing; Those left at the threshold; Ripeness and time; The struggle at the door; Vessels, stairs and shrines; The dark night). Each chapter opens on a spread (tinted #ebe5d9): title + artists + plate range left, the passage right. The passages live there, not in the essay (essay page 5 = intro + closing only). Plate order: I Crocco, II Sellers Empty, III unitedfutures (pp 14–15 a full-bleed DETAIL spread from the ferry still, boat on the left page clear of the gutter, credit 'unitedfutures, The Isle of the Dead 2026 · Detail (still)'; p16 caption; p17 plate = Doug's installation photo art/install-pro/caco-isle-install.jpg — arrived via chat at 1371×2000; Doug will send more/hi-res Caco images), IV Radu, V Hanson, VI Cowan, VII Swanson, VIII Gutierrez, IX Goering Camera Obscura, X DeLaney, XI Sellers Desire, XII L (pp 46–47 a DETAIL spread from Doug's photo, two crops, colours untouched: blue lighters full bleed on the left page, the floating bulbs + bottle neck on the right; credit bottom-left of p46 in white 'L, Spell for blue light = 222D alignment, 2020 · Detail'; p48 caption, p49 plate), XIII Curwood, XIV Lindeman, XV Goering Metamorphosis, XVI Chowdhury; checklist follows it. Spreads: Pandele Radu Down the River (IV): pp 18–19 a full-bleed DETAIL spread (credit line only: 'Pandele Radu, Down the River, 2026 · Detail'), then his caption page (20) and full painting (21); Funeral Flowers (V), Tom DeLaney (X). p70–71 'In the room': small Cowan/Goering view above 'Hung in conversation' on 70; Sellers view large on 71 (within the margins, top 2.6in). Installation views (pp 60–69): p60 lead-in page ('Installation views / In the gallery' + address/dates + a smaller Caco/Goering room view, cc1298) facing the Tom/Megan corner (p61, full bleed); then Charlie Goering/Radu spread (no text over it — Doug doesn't want the heading on the spread); Aramis spread; Doug's door spread (cc1308, 20in wide, door whole on the right-hand page, caption top-left on the white wall); Srijon/L/Cowan/Goering floor spread. Opening-night door photo closes installs.
- **The flip-through** — private Claude artifact for paging through the book like a real book:
  https://claude.ai/artifact/JK6kFvFWGcoMkfKKpLaDTc (slug 8c32493b-749d-42f3-916a-bde8d19074ef).
  Built from page JPEGs (pages/p01–p88.jpg; set N in index.html) rendered from book.html. Whenever the book changes, re-render the pages and republish it.
- The same flip-through is embedded on the team Catalog page (book.html → `book-flip/` in this repo: index.html + pages/). When pages change, copy the new JPEGs + index.html into `book-flip/` too, push, and republish the Team Preview. It has a full-screen button (falls back to a new tab on iPhone) and tap/swipe turning on phones.
- **Phone reader** — book-flip/mobile.html: laid out as the open book (cover alone, then every left/right pair side by side, back cover alone), scrolling spread by spread; image spreads say "Tap to open spread" (SPREADS list in the file: 14, 18, 24, 38, 46, 62, 64, 66, 68 — update if spreads move), tap to view large / pan a spread, Contents menu (SECTIONS map of page numbers — update when pages move). Phones (coarse pointer, small screen) opening catalogue/ or book-flip/ top-level are sent there; ?flip=1 forces the book view.
- Listen page QR (art/book-qr-moth.png): the FIRST moth's look (dotted gray wings with real-moth markings — wavy cross-lines, darker inner wing, pale line outside the outer cross-line, faint veins, checkered fringe; no round eye-spots — antennae as plain thin lines, a small flattened head tucked into the body — not cartoony; corner finders drawn as little doors), scaled so the code is small and sits wholly inside the moth's body, centred where fore- and hindwings meet (thorax circle, abdomen; wings ~2x larger relative to the code). Built by /home/claude/qrmoth3.py (args K=2.0, DY=72; page colour #f4f1ea). Bottom of the Listen page (p81) under the talks list, 4.2in wide (code ≈0.65in), caption 'Scan to watch and listen', no web address. Error correction Q — if the URL changes, regenerate and scan-test with ZXing/WeChat (phone sim: 20/20 both). It points to in-the-gallery.html: put the talk YouTube/podcast links + More Light there when ready, so the printed book never goes stale.
- Back cover (Doug's pick, Dec 15): Kenny Curwood, The World of Symbol Vanishes in the World as God, 2021 (art/kenny-durwood-the-world-of-symbol-vanishes-in-the-world-as-god.jpg) full bleed — the brass stair climbing the sky to an eye. Quote, 'Big Pictures LA × CC Jasper / New York · 2026' (Anton) and the credit ('Back cover: Kenny Curwood, …, 2021') sit in a narrow column in the clear sky top-left, clear of the stair. Current file is only 1057×1192 (~120 dpi full bleed) — Doug is getting a higher-res version from Kenny; swap it in when it arrives (via the Mac). Previous back cover (Caco/unitedfutures Isle of the Dead still) is in git history.
- Cover type (Doug's pick, option 2): small lines on front cover (Big Pictures LA × CC Jasper; dates + address, uppercase) and back cover publisher line set in Anton (bold condensed caps, white); the big title and the back quote stay Cormorant italic.
- Spine (designed, not yet built as a print file): the door image continues straight over the spine from the front (same crop, same bottom fade, no bands/veils/tone change). All spine text one size (~6pt, Anton, white, thin dark halo, letter-spacing .08em), no box: 'NOVEMBER 12 – DECEMBER 20, 2026' at the top · 'DEATH IS A DOOR' middle · '131 CHRYSTIE ST, NYC   BIG PICTURES LA × CC JASPER' at the foot. Modelled on Doug's previous catalogue (The Come Up, SADE). Paperback spine ~0.25in (Lulu: pages/444+0.06); hardcover ≈0.5in — Doug hasn't chosen binding yet.
- Endpapers: front = detail of Ellen Hanson's Funeral Flowers (art/book-endpaper-front-flowers.jpg), back = star field from Goering's Metamorphosis (art/book-endpaper-back-stars.jpg) — not the door again (door already on cover, plate I, install spread, opening night). Both cut from web masters; swap to originals for print.
- Type: folios 7.5pt #8a8377; small mono captions bumped +0.5pt and darkened to #5a544a so they hold up in print.
- Back matter: checklist (82–83), Acknowledgments 'With thanks' (84; Doug removed the photographer/installer thanks), blank (85), colophon (86), back endpaper (87), back cover (88).
- Book is 88 pp (after the Caco and L detail spreads, Dec 15). Rhythm: each chapter opener spread is followed by a detail spread where one exists (Caco 14–15, Pandele 18–19, L 46–47). Keep the total a multiple of 4 and spreads on even/odd pairs (renumber with folios after any insert).
- Photographer's originals (CC JASPER####.jpg, ~8000px) live on Doug's Mac in ~/Desktop/resize (pull via the device bridge, never via chat uploads — chat shrinks to 2576px). Web masters (≤4000px) in art/install-pro/ (cc####.jpg = rooms, work-*.jpg = cropped works). For print export, swap back to the originals.
- Doug's door (cover + plate I): art/doug-crocco-death-is-a-door-hires.jpg — the vinyl cut straight out of the photographer's original CC JASPER1308 (perspective-squared, 4808×4428), colour-balanced like cc1308-bal, black/white points and mid-tones matched to Doug's own file. ~440 dpi on the cover.
- Benjamin Cowan: art/benjamin-cowan-pigeon-feather-stone-giotto-crying-angels-hires.jpg from Ben's hi-res-for-print file (arrived via chat at 2061×2576, cropped to the frame edge) — ~320 dpi. If Doug sends the full 2929×3661 via the Mac, swap it in.
- Srijon Chowdhury Moth: art/srijon-chowdhury-moth-2026-v3.jpg is a careful 2x Lanczos + light unsharp of v2 (Doug did not want to ask Srijon); ~540 dpi at plate size, no AI upscaling on artworks.
- L's piece: keep Doug's chosen photo (l-spell-for-blue-light-222d-alignment.jpg; the book uses l-spell-for-blue-light-222d-alignment-2x.jpg, a 2x resize + light sharpen with colours unchanged); a pro shot exists (CC JASPER1341) — ask before using.
- Still needed: high-res images for works without a pro shot (unitedfutures, Swanson, Gutierrez, Lindeman, Curwood; opening-night photo), colophon blanks ([photographer], [designer], [printer], edition), print bleed + wraparound cover.
