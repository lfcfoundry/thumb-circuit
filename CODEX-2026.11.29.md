# Codex notes for Thumb Circuit

Last updated 5:15 PM Detroit (Mon Nov 30). This file was first written 2026.11.29 and is kept current. Claude work here is paused until Thursday 2026.12.03 because the week's compute is used up, so this file tells Codex what it can do in the meantime. It assumes no prior context.

**Every path below is in this repo** (`lfcfoundry/thumb-circuit`, branch `main`). Codex does not need the private shared folder; everything it needs was copied into `codex/` and `speed-test/games/` on 2026.11.30.

## What this is
Thumb Circuit is an original top-down racing game for all ages: one-thumb portrait play, a cozy toy look, and no sounds. The whole game is one HTML file, about 700 KB. It has a story campaign called "Road to the Big Top" (towns, 28 nodes, rival duels), a Trophy Shelf, rival files, Daily Dash, medals, a ghost car and more. It is published with GitHub Pages:
- `play/index.html` is the game, live at https://lfcfoundry.github.io/thumb-circuit/play/. **Live version: v8.22 "Best duel time"** (PR 123, sha256 starts `5dc7e5078be738e6`).
- `speed-test/index.html` is the speed tester, live at https://lfcfoundry.github.io/thumb-circuit/speed-test/. **Live: tester version 2.14** (PR 121). It loads game copies from `speed-test/games/` (or `../play/`) into a frame, adds timing hooks to its own in-memory copy, drives a race with a hard computer driver and reports FPS. Its status bar always shows a live counter: FPS, lowest 1% FPS and frame time.
- `index.html` is the landing page. `README.md`, `CHANGELOG.md` (one plain line per version) and `docs/` hold design notes and decisions.

## Current state (2026.11.30)
- At the 5:15 PM Detroit update, there were no open PRs, no open owner cards, and nothing running.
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
  - `v8.21-M2.html` (2-sample edge smoothing) and `v8.21-M0.html` (no edge smoothing): the next performance legs. Neither is wired into the tester yet.
- v8.22 is not in `games/`; it is `play/index.html`.

## How to run and check
- There is no build step. Serve the repo root with `python3 -m http.server 8811` and open `/play/` or `/speed-test/`.
- Test only in the three test browsers: **Firefox 158, ungoogled Chromium 156 and WebKitGTK 2.52.6**, from the `browsers` branch of `lfcfoundry/knowledge-base` (run its `install.sh`).
  - Chromium runs through Playwright with `executablePath`.
  - Firefox runs through puppeteer-core over WebDriver BiDi.
  - WebKitGTK runs through WebKitWebDriver under `xvfb-run` and `dbus-run-session`, with `GTK_A11Y=none` and `WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS=1`.
- **Cloud FPS numbers mean nothing.** Use cloud runs only as pass/fail load checks: does the page load, are there page errors, does a run finish. Speed numbers come only from the owner's devices.
- The tester has a hidden filter: `speed-test/?legs=0,2` runs only those Compare legs (the order is the `CMPV` list in `speed-test/index.html`).
- **Picture gate:** `QA_KIT=<story-editor clone>/packages/qa-kit/src GS=0 node codex/tools/gate8.js chromium A.html B.html`, then the same with `firefox` and `webkit`, one browser at a time. A pass is 99.5% of pixels or better. Chromium can read 99.6 to 99.8% on identical files, so use a same-file control before chasing a small difference.
- **Campaign robot:** `python3 codex/campaign-robot/build.py` writes a test copy of `play/index.html` with the driver to `/tmp/tcw/index.html` (set `TCW` to change the folder). Then run `node codex/campaign-robot/camp.js` (all nodes in the fast no-drawing copy) or `node codex/campaign-robot/drawn.js` (the real drawn game). Driver settings that reached 28 of 28 in the fast copy: `{"nd":1,"of":0.4,"nz":1,"la":0.5,"ed":0.55}`.

## Open work, in priority order
1. **Steady GPU cost (performance).** Wire `v8.21-M2.html` and `v8.21-M0.html` into the tester's `CMPV` list next to `../play/` (live v8.22) and `games/v8.21.html`. Load-check that build in the three browsers, then hand the owner ONE Compare versions link. Only the owner's laptop can time it.
2. **Campaign robot on the drawn game.** It reached 28 of 28 nodes in the fast copy, but **0 are confirmed on the real drawn game.** Run `drawn.js` on nodes 0, 7, 15, 19, 23 and 27 and report stars, tries and any difference from the fast copy. Nodes 15 and 27 were won about 1 try in 5. If a duel cannot be won, report the node. The rival speed formula is in the duel personality code at `rivals.push`.
3. **Daily Dash goals.** Only the Win goal has been driven end to end; check the other 7.

## Performance leads (from the owner's runs and code reading)
- 4x multisampled color and depth buffer at picture size (`resize()` in the GL code, `window.__ms` defaults to 4). This is the top suspect for the steady cost. Test M2 first.
- The 2D canvas `pxc` is sized `VW x PXS` and does not shrink when the guard lowers picture size. The `fxc` overlay and `glc` are also large.
- HUD canvases under 128 px are painted on the main thread in Firefox. The gauge is already padded to 128.
- Orchard Ring (zoom 1.3) draws about twice as much as other tracks.
- Ruled out by the owner's runs: a v8.13 to v8.20 regression (v8.13 was just as slow at full screen), crash slow motion in v8.21 (no more costly than none), and the tester's own hooks.

## Where to hunt bugs, and what a bug looks like
- **Speed guard** (in `frame()`): 30-frame windows. A window is slow if its average is over 21 ms or more than 8% of its frames are over 20 ms, and two slow windows in a row lower the picture size. Raising it needs under 4% slow frames. Save field `rsd` remembers the size. Bugs look like the picture size bouncing up and down, a switch to the canvas look on hitches alone (only a high average may do that), or a 30 Hz display dropping to the lowest size.
- **`startRace()`**: applies `save.rsd`, or caps a fresh save at x1.25. Check the first race, a second race after a reload, and tour races.
- **Crash slow motion** (`fpGo`, `fp`, layer `#fpl`): the layer must be hidden between crashes and must never fire during the countdown.
- **Duel rewards** (`tourEnd()`): stars only go up. The cup, car reward and loss counter apply once, on the first win. Best duel time (v8.22, save field `tour.bt`) is only set on a win and never gets worse.
- **Menus:** Trophy Shelf, Rival file, "Race him again", and the 320x568 narrow layout.
- **Saves:** old saves without `rsd` or `tour.bt` must load cleanly.
- **Tester:** in `speed-test/index.html`, look at `cmp()`, `CMPV` and `CRASH`. A bug would be a staged leg recording 0 crashes on a real device, or a leg compared against the wrong baseline.

## Decisions on record
- 2026.11.29 9:49 AM: the FPS counter belongs in the tester's status bar, always visible, next to the stage line (tester version 2.13).
- 2026.11.29 10:29 AM: the owner tapped "Ship F7", which shipped as v8.21 "smoother start".
- 2026.11.29, from run 2: keep crash slow motion, because it costs nothing measurable in v8.21.
- 2026.11.30 8:11 AM: the owner tapped "Ship v8.22 now" for Best duel time.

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

## How to report back
Add a short .md file under `codex/results/` in a PR, or paste the same text to the owner. Include what you ran (browser and version), the exact numbers, what you could not check, and PR links. Claude reads it on Thursday.

## 2026-11-30 owner-input reconciliation

Verified against GitHub `main` at `5469223b2861745ffb43d13c9760f0b3acaf85a2`:

- The repository contains `codex/owner-runs/OWNER-RUNS-2026.11.29.md`. It records the owner's tester 2.13 and 2.14 laptop runs and the Ship F7 and Ship v8.22 decisions. The owner confirms these results and decisions are now recorded there; no owner card is open, and v8.22 has been live since this morning.
- The repository contains the campaign robot under `codex/campaign-robot/`, including `build.py`, `driver.js`, `hard-driver.js`, `camp.js`, `run.js`, `drawn.js`, `grid.js` and its recorded logs. The owner confirms it is set up to run from the repository.
- The v8.20 baseline exists at `speed-test/games/v8.20.html`. The live v8.22 version is `play/index.html`; `speed-test/games/v8.22.html` is not present on this main commit. PR #123 is merged.
- The prior hold for these missing owner inputs is cleared by the owner's update and the repository files above. This reconciliation changes no game files. Any future game work still needs to follow the current owner-card approval rules and its own task scope.
- External `/mnt/project-files/...` copies were not independently checked. The current main brief and `codex/` tree inspected for this reconciliation do not name exact external pathnames, so no external file state or location is asserted.
