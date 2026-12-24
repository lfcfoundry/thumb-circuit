# Codex notes for Thumb Circuit

Last updated 3:52 PM Detroit (Wed Dec 23). This file was first written 2026.11.29 and is kept current. Claude work here is paused until Thursday 2026.12.03 because the week's compute is used up, so this file tells Codex what it can do in the meantime. It assumes no prior context.

**Every path below is in this repo** (`lfcfoundry/thumb-circuit`, branch `main`). Codex does not need the private shared folder; everything it needs was copied into `codex/` and `speed-test/games/` on 2026.11.30.

## What this is
Thumb Circuit is an original top-down racing game for all ages: one-thumb portrait play, a cozy toy look, and no sounds. The whole game is one HTML file, about 700 KB. It has a story campaign called "Road to the Big Top" (towns, 28 nodes, rival duels), a Trophy Shelf, rival files, Daily Dash, medals, a ghost car and more. It is published with GitHub Pages:
- `play/index.html` is the game, live at https://lfcfoundry.github.io/thumb-circuit/play/. **Live version: v8.25** (Rematch records page on the Trophy Shelf; sha256 starts `c40565c27c4ccb1d`). v8.24 added the Podium photo; v8.23 corrected the Time of day text; v8.22 added Best duel time.
- `speed-test/index.html` is the speed tester, live at https://lfcfoundry.github.io/thumb-circuit/speed-test/. **Live: tester version 2.15** (PR 128). It loads game copies from `speed-test/games/` (or `../play/`) into a frame, adds timing hooks to its own in-memory copy, drives a race with a hard computer driver and reports FPS. Its status bar always shows a live counter: FPS, lowest 1% FPS and frame time.
- `index.html` is the landing page. `README.md`, `CHANGELOG.md` (one plain line per version) and `docs/` hold design notes and decisions.

## Current state (2026.12.03)
- No open PRs, no open owner cards, nothing running.
- **The slowdown is mostly fixed.** v8.21 (live since 2026.11.29) starts races at a smaller picture size, its speed guard reacts to stutter, and it skips the crash blur in Firefox. On the owner's laptop it had 4.4 to 6.8% slow frames, against 10 to 19% on v8.20.
- **Still open:** even v8.21 drops to 20 to 30 FPS for its worst 1% of frames at full screen on Orchard Ring. That is the next performance job (see "Performance leads").
- **The owner's real-hardware results are in this repo:** `codex/owner-runs/OWNER-RUNS-2026.11.29.md`, which covers tester versions 2.13 and 2.14 and the decisions taken from them. Only these two runs exist. There is no other owner result to look for.

## What is in `codex/` and `speed-test/games/`
- `codex/owner-runs/OWNER-RUNS-2026.11.29.md`: the owner's two laptop runs, full tables and readings.
- `codex/campaign-robot/`: the campaign robot (`build.py`, `driver.js`, `hard-driver.js`, `camp.js`, `run.js`, `drawn.js`, `grid.js`, logs `camp6.log` and `node0-baseline.log`).
- `codex/tools/`: the picture gate `gate8.js` with `fixclock.js`, and test scripts `thitch-fake-clock-hitch-test.js` (speed guard against a fake clock), `tcrash-staged-crash-test.js`, `tff-firefox-fpl-frame-test.js`, `tgov.js` and `tmem.js`. Each takes a game file path as its argument.
- `codex/GAME-NOTES.md`: how the game code is built and patched, written by the game-build thread.
- `speed-test/games/`: game copies used as tester legs.
  - `v8.13.html`: older baseline.
  - `v8.20.html`: the v8.20 baseline.
  - `v8.21.html`: the v8.21 baseline.
  - `v8.20-F2.html` to `v8.20-F8.html`: fix candidates. F3 hides the crash layer, F2 also runs Daily Dash once, F4 is a faster guard, F5 is all of these, F6 is a guard that catches stutter plus a smaller start, F7 is F6 with no crash blur in Firefox (this shipped as v8.21), and F8 is F6 with no crash slow motion at all.
  - `v8.20-fix.html`: an older candidate.
  - `v8.22-M2.html` (2-sample edge smoothing) and `v8.22-M0.html` (no edge smoothing): the next performance legs, wired into tester version 2.15.
- The live version is not in `games/`; it is `play/index.html`.

## How to run and check
- Edit the game in `src/`, then run `python3 build.py` to write `play/index.html` (never edit that file by hand). Serve the repo root with `python3 -m http.server 8811` and open `/play/` or `/speed-test/`.
- Test only in the three test browsers: **Firefox 158, ungoogled Chromium 156 and WebKitGTK 2.52.6**, from the `browsers` branch of `lfcfoundry/knowledge-base` (run its `install.sh`).
  - Chromium runs through Playwright with `executablePath`.
  - Firefox runs through puppeteer-core over WebDriver BiDi.
  - WebKitGTK runs through WebKitWebDriver under `xvfb-run` and `dbus-run-session`, with `GTK_A11Y=none` and `WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS=1`.
- **Cloud FPS numbers mean nothing.** Use cloud runs only as pass/fail load checks: does the page load, are there page errors, does a run finish. Speed numbers come only from the owner's devices.
- The tester has a hidden filter: `speed-test/?legs=0,2` runs only those Compare legs (the order is the `CMPV` list in `speed-test/index.html`).
- **Picture gate:** `QA_KIT=<story-editor clone>/packages/qa-kit/src GS=0 node codex/tools/gate8.js chromium A.html B.html`, then the same with `firefox` and `webkit`, one browser at a time. A pass is 99.5% of pixels or better. Chromium can read 99.6 to 99.8% on identical files, so use a same-file control before chasing a small difference.
- **Campaign robot:** `python3 codex/campaign-robot/build.py` writes a test copy of `play/index.html` with the driver to `/tmp/tcw/index.html` (set `TCW` to change the folder). Then run `node codex/campaign-robot/camp.js` (all nodes in the fast no-drawing copy) or `node codex/campaign-robot/drawn.js` (the real drawn game). Driver settings that reached 28 of 28 in the fast copy: `{"nd":1,"of":0.4,"nz":1,"la":0.5,"ed":0.55}`.

## Open work, in priority order
1. **Steady GPU cost (performance): settled for now.** The owner's tester 2.15 run (2026.12.03, laptop Firefox 162, full screen) held 60 FPS with a 60 FPS 1% low on live v8.23, M2 and M0 alike (live: 2 of 1254 frames over 25 ms; M2 and M0: 0). The owner chose to keep the current edges. Only reopen if a new owner run shows a drop. See `codex/owner-runs/OWNER-RUNS-2026.11.29.md`.
2. **Campaign robot on the drawn game.** It reached 28 of 28 nodes in the fast copy, but **0 are confirmed on the real drawn game.** Run `drawn.js` on nodes 0, 7, 15, 19, 23 and 27 and report stars, tries and any difference from the fast copy. Nodes 15 and 27 were won about 1 try in 5. If a duel cannot be won, report the node. The rival speed formula is in the duel personality code at `rivals.push`.
3. **Daily Dash goals.** Only the Win goal has been driven end to end; check the other 7.

## Performance leads (from the owner's runs and code reading)
- 4x multisampled color and depth buffer at picture size (`resize()` in the GL code, `window.__ms` defaults to 4). This is the top suspect for the steady cost. Test M2 first.
- The 2D canvas `pxc` is sized `VW x PXS` and does not shrink when the guard lowers picture size. The `fxc` overlay and `glc` are also large.
- HUD canvases under 128 px are painted on the main thread in Firefox. The gauge is already padded to 128.
- Orchard Ring (zoom 1.3) draws about twice as much as other tracks.
- Ruled out by the owner's runs: a v8.13 to v8.20 regression (v8.13 was just as slow at full screen), crash slow motion in v8.21 (no more costly than none), and the tester's own hooks.

## Where to hunt bugs, and what a bug looks like
- **Speed guard** (in `frame()`): windows of 30 frames or about 1 second, whichever comes first (v8.26). A window averaging 45 ms or more with at least half its frames slow acts at once: first the picture size drops to x1, then the next such window switches to canvas. Canvas is kept in memory for the next two races, then WebGL2 is tried again at the saved size (`rsd`), never at x3; nothing about canvas is saved, so a reload starts in WebGL2. Otherwise: A window is slow if its average is over 21 ms or more than 8% of its frames are over 20 ms, and two slow windows in a row lower the picture size. Raising it needs under 4% slow frames. Save field `rsd` remembers the size. Bugs look like the picture size bouncing up and down, a switch to the canvas look on hitches alone (only a high average may do that), or a 30 Hz display dropping to the lowest size.
- **`startRace()`**: applies `save.rsd`, or caps a fresh save at x1.25. Check the first race, a second race after a reload, and tour races.
- **Crash slow motion** (`fpGo`, `fp`, layer `#fpl`): the layer must be hidden between crashes and must never fire during the countdown.
- **Duel rewards** (`tourEnd()`): stars only go up. The cup, car reward and loss counter apply once, on the first win. Best duel time (v8.22, save field `tour.bt`) is only set on a win and never gets worse.
- **Menus:** Trophy Shelf, Rival file, "Race him again", and the 320x568 narrow layout.
- **Settings text:** fixed in v8.23 (2026.12.03). Check other settings text against the changelog the same way.
- **Saves:** old saves without `rsd` or `tour.bt` must load cleanly.
- **Rematch records (v8.25, `recordsShow`):** button shows only after one rival cup; rows for all 7 towns; Race again must start the right duel (`tourSel=q*4+3`); check 320 px and saves with no `tour.bt`.
- **Podium photo (v8.24):** gold step must be tallest and in front; check 320 px width, all three medals, and tracks with no medal.
- **WebKitGTK track copy (v8.26, `wkLinux`):** removed in v8.30. The flag (main 2D canvas made with `willReadFrequently` on Linux WebKit) only helped with software graphics; on the owner's Ryzen desktop with a Radeon and DMA-BUF it halved WebKitGTK 2.54.5 (Orchard Ring, full screen 1920x1080: v8.29 28.9 FPS, v8.29 without it 57.3, v8.25 56.2). Judge WebKitGTK speed only on a machine with a graphics card. The ground texture is updated with `texSubImage2D` when its size has not changed. Check the picture still matches in WebKitGTK and that other browsers are untouched.
- **One-sided shadows (v8.27):** the shadow mask draws each model with front faces culled (`gl.cullFace(gl.FRONT)`, winding from `F.ccw`), then turns culling off before the mask blur. A closed shape's shadow covers the same ground from either side, so the mask is unchanged (picture gate 99.95% or better by day, 100% at night and dusk in Chromium) while the shadow step draws half as much. Culling BACK instead scored lower (99.77%). Lighter shadow-only models were tried and rejected: 91% by day.
- **Saved shadows of still things (v8.28):** objects that never move carry `st=1` (trees, bushes, houses, fences, rails, stands, gantry, signs, scenery tires, hay and cones, ramp, bridge deck, loop, chimp, photo barrier and photographers). Trees no longer sway. By day (no lamps), GLR keeps every still object it has been given (keyed by model, position, height, angle and size; cleared when `SGEN` changes at track load) and draws their shadows once into a saved RG8 picture a quarter-screen larger than the mask on each side. Each frame copies it into the mask, then draws only the moving objects (packed first, `ndyn`, `drawDyn`). When the camera moves past half the margin, the saved picture slides by whole pixels into a second buffer and only objects near the new edge are drawn; a sun change over 0.008 redraws it. Nights with lamps use the live path. Chromium picture gate 99.7% to 100%; at frame 400 the gate itself can capture a different moment, so check late frames with a same-moment trace. Speed (software rendering): Chromium about 5% faster, Firefox and WebKitGTK unchanged. Step costs in Chromium after v8.28, as fps gained when each step is skipped from 12.3: moving shadows +1.4, all shadow work +2.6, models +2.8, outlines +2.9, ground +0.7.
- **Half-size shadow map (v8.29, `resize()`):** `mk` is half of what it was, so the shadow mask `fb.m0`/`fb.m1` and the saved-shadow buffers are half size. The owner accepted the softer edges (picture match 91 to 96% exact, 98.5 to 99.8% within 2 shades). Do not raise it back without asking. Speed (fps, day): WebKitGTK 10.0 to 12.0, Chromium 12.9 to 14.4, Firefox 14.9 to 19.
- **Picture gate script:** `codex/tools/gate8.js` hard-codes `/root/browsers/...`; if the browsers live elsewhere, change that path. Firefox needs `QA_NODE_MODULES` with a `puppeteer` entry pointing at puppeteer-core, and runs under `xvfb-run`. WebKitGTK reads about 99.3% on identical files, so run a same-file control.
- **Tester:** in `speed-test/index.html`, look at `cmp()`, `CMPV` and `CRASH`. A bug would be a staged leg recording 0 crashes on a real device, or a leg compared against the wrong baseline.

## Decisions on record
- 2026.11.29 9:49 AM: the FPS counter belongs in the tester's status bar, always visible, next to the stage line (tester version 2.13).
- 2026.11.29 10:29 AM: the owner tapped "Ship F7", which shipped as v8.21 "smoother start".
- 2026.11.29, from run 2: keep crash slow motion, because it costs nothing measurable in v8.21.
- 2026.11.30 8:11 AM: the owner tapped "Ship v8.22 now" for Best duel time.
- 2026.12.03 1:13 AM: the owner tapped "Ship v8.23" for the corrected Time of day text.
- 2026.12.03 6:38 PM: after tester 2.15, the owner tapped "Keep current edges" (no M2 or M0).
- 2026.12.04 10:48 PM: the owner tapped "Ship v8.25" for the Rematch records page.
- 2026.12.16 9:03 PM: after a WebKitGTK 2.54.5 test, the owner chose "Fix the speed guard" on a branch with a pull request, and asked that WebKitGTK run as well as other browsers (v8.26).
- 2026.12.16 10:14 PM: the owner asked to tune the 3D lighting; tests showed the shadow step, not the lamps, costs the most. After "Keep looking" and research on fast shading, the owner chose "Ship one-sided shadows" (v8.27).
- 2026.12.16 10:22 PM: the owner asked to stop trees and other shadow-casting background objects swaying and give them static shadows (v8.28).
- 2026.12.17 3:35 AM: the owner picked "Half size always" for the shadow map, accepting softer shadow edges below the 99.5% picture rule (v8.29).
- 2026.12.03 7:57 PM: the owner said "ship" for v8.24 Podium photo (third build: steps side by side, gold tallest and drawn last).
- 2026.11.30 evening: the README and landing page were brought up to v8.22 (nine tracks, seven towns, newer features, the known full-screen issue stated plainly). Screenshots were retaken from the live v8.22 at 390 by 844 in Chromium: title, Banana Beach, The Suburbs, Big Top Overnight, campaign, garage, upgrades and drivers. The old v8.01 shots were removed.

## Known traps
- The game's page settings block `eval`. The tester adds `'unsafe-eval'` only in its own in-memory copy.
- In the cloud, the countdown can take longer than 8 s, so staged-crash legs do not fire there. Only a real device runs them.
- Firefox through puppeteer may reject the live https site behind a proxy. Check a local copy whose hash matches the live file instead.
- Never save a fallback graphics mode. An old speed guard saved the canvas look forever.

## Rules for anyone working here
- Use only the three test browsers above. **Never report speed figures from Node.** Believe the owner's eyes over averages, and judge by the worst case.
- Anything visible, any new setting, or anything more than about 5% slower needs the owner's OK on a card before it ships. Picture match against the previous version must be 99.5% or better.
- **Never write the owner's real name** in commits, PRs, pages or files. Write "Requested by the owner". The GitHub name is JNFoo.
- Change this repo only through a branch, a PR and a merge. No model names in commits, PRs or pages. Do not change other repos.
- The game is original, with no sounds, no punishing mechanics, no offline service worker and no pinch zoom.
- Owner-facing text is plain American English with no jargon. Say "FPS" and "tester version". Times are Detroit time.
- 2026.12.22 8:45 PM: the owner asked that the tester version match the build version. From v8.35 on, `VER` in `speed-test/index.html` is the game build it ships with (for example `v8.35`); bump it with every build's labels. Compare links carry a `what=` line that names what is new.

## How to report back
Add a short .md file under `codex/results/` in a PR, or paste the same text to the owner. Include what you ran (browser and version), the exact numbers, what you could not check, and PR links. Claude reads it on Thursday.
