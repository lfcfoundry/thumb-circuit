# Thumb Circuit game builds: how Codex can help
Written 2026.11.29 by the game-build thread, paths and state corrected 5:15 PM Detroit (Mon Nov 30). The main file is CODEX-2026.11.29.md at the repo root; read it first.
Written by the Thumb Circuit game-build thread (Claude). Weekly Claude compute is nearly used up; work stops until Thursday 2026.12.3. Everything below is self-contained.
Update 2026.12.24: the game is now edited in `src/` and built with `python3 build.py` (see `src/README.md`). Do not patch `play/index.html` directly.

## What the product is
Thumb Circuit is the owner's original one-thumb portrait racing game, cozy toy look, no sounds. It ships as ONE self-contained HTML file per version (about 700 KB), published by the repo thread at https://lfcfoundry.github.io/thumb-circuit/play/ (repo lfcfoundry/thumb-circuit; only the repo thread pushes). Story campaign with 7 towns and 28 nodes, Trophy Shelf, rival files, Daily Dash, medals, ghost car, party laps, stunt bank. Live now: v8.22 "Best duel time" (built on v8.21 "smoother start").

## Where things live (all in this repo)
- Live game: play/index.html (v8.22). Baselines and candidate legs: speed-test/games/ (v8.13, v8.20, v8.20-F2..F8, v8.21, v8.22-M2, v8.22-M0).
- Owner's laptop results: codex/owner-runs/OWNER-RUNS-2026.11.29.md.
- Test scripts and the picture gate: codex/tools/ (gate8.js needs QA_KIT pointing at packages/qa-kit/src of a lfcfoundry/story-editor clone). The hard driver: codex/campaign-robot/hard-driver.js.
- The older patch chain (patch810..820.py) is not copied; patch from the current play/index.html instead.

## How to build and check (the game is one HTML file; edits are Python patches)
- Pattern: a Python patch with rep(a,b,n=1) asserting the match count, reads a cand HTML, writes the next. Labels like v8.21 appear 3 times; bump with sed and check grep -o 'v8\.[0-9][0-9]'. Never reuse global variable names in the game script. Test hooks are on window.__tc (st(), get(), gov, opt, save(), tour(), warp(p), ghx, fp...).
- Browsers: ONLY the three test browsers: Firefox 158, ungoogled Chromium 156, WebKitGTK 2.52.6. Install from the browsers branch of lfcfoundry/knowledge-base (install.sh). Playwright drives Chromium; Firefox via puppeteer-core over BiDi (npm install --prefix /tmp/pp puppeteer-core; ln -s puppeteer-core /tmp/pp/node_modules/puppeteer); WebKit via WebKitWebDriver under xvfb-run dbus-run-session with GTK_A11Y=none WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS=1.
- Picture gate (kit gate8.js; patch the browser paths to wherever safe-run browsers installed them): GS=0 node gate8.js chromium A.html B.html, then firefox and webkit under xvfb-run, one at a time (about 2.5 minutes for all three). Pass is 99.5% pixels or better; 99.0-99.8 on menu-only changes is harness flicker (rerun once; an identical-copy control shows it). NODE_PATH=/opt/node-tools/node_modules:/tmp/pp/node_modules.
- Eval hook for deep tests: in a test copy insert window.__ev=function(s){return eval(s)}; before window.__tc={ and use Playwright bypassCSP.
- Long runs: start them detached with a log and a done-marker.

## Open tasks, priority order
1. WHY PICTURE SIZE x1.25 IS STILL NOT A STEADY 60 FPS on the owner's laptop (Firefox 161, 1536x960 full screen, 16-thread Windows laptop). Owner's Compare 2.13 run: v8.13 51.6 FPS (16% slow frames), v8.20 50.5 (19%), v8.21 candidate 56.6 FPS with 5.9% slow frames. No regression from v8.13: the cause was the x1.75 start at full screen plus a speed guard that judged only the 21 ms average (fixed in v8.21). What is left is a steady GPU cost. Suspects in this order: (a) the multisampled GL buffer: resize() allocates a 4-sample color and depth renderbuffer at picture size (window.__ms defaults to 4). Legs speed-test/games/v8.22-M2.html and v8.22-M0.html: M2 (2 samples) passes the picture gate at 99.6-99.9%; M0 (none) fails at about 84%. Needs timing on the owner's laptop. (b) the big 2D layers: pxc canvas is VW x PXS (PXS = min(3,max(1,SC))) and does not shrink when the guard lowers picture size; fxc overlay; glc. (c) HUD canvases: Firefox paints canvases under 128 px on the main thread (gauge is already padded to 128). (d) Orchard Ring zoom 1.3 costs about 2x the GPU of other tracks (shadow mask now capped at picture size). Method: compare legs in the repo's Compare page (first 7 s of a race) on real hardware; cloud timings are NOT usable (counts only).
2. CRASH SLOW-MOTION COST. Layer #fpl is a window-wide backdrop-filter blur plus saturate plus mask; v8.21 hides it between crashes and uses a dark tint instead of the blur in Firefox (class fxv). Chromium still blurs. The owner's laptop run had 4 crash slow motions with 50-116 ms frames after the size already dropped to x1.00. Settled by the owner's tester 2.14 run: v8.21 with 6 staged crash slow motions had 4.4% slow frames, no worse than F8 with none (7.9%). Keep the feature.
3. v8.22 Best duel time is live (2026.11.30). Ideas list: verify the other 7 Daily Dash goals end to end (only Win was driven), podium photo card per track (not started), more story and rivals (touch points in codex/STORY-EXPANSION-PLAN-2026.11.28.md: TOWNS, DUELT, RMI, RMW, MIDB, RIVI, TREW, LIV, CUPC, FACE).
4. The repo thread's robot drives the 28-node campaign aggressively and reports unwinnable duels; fix those before features (rival speed is 1.0 + 0.012 x town, minus 0.02 per loss, in the rivals.push duel personality).

## Compute-heavy runs Codex can take on
- Full 3-browser picture gate on every candidate (commands above), once per candidate, never repeated needlessly.
- A hand-style duel across all 7 towns with the hard driver (codex/campaign-robot/hard-driver.js, set __tsD.pk=1e9; __tsD.on=1 after the race starts; demo off). About 2-3 minutes per duel in the cloud. Records stars and best times; look for duels that cannot be won.
- Fake-clock guard tests (codex/tools/thitch-fake-clock-hitch-test.js): checks the speed guard reacts to the owner's pattern (mostly 16.7 ms frames plus 40 ms hitches).
- Sweep of Compare legs on real hardware only when the owner runs them; Codex cannot substitute.

## Where to hunt bugs
- Speed guard in frame(): windows of 30 frames, slow if average over 21 ms or more than 8% over 20 ms, two in a row; raise needs under 4% slow; save.rsd remembers the size. A bug looks like the picture bouncing up and down, or the guard switching to canvas on hitches (it must only do that on a high average).
- startRace(): applies save.rsd or caps a fresh save at x1.25; check first race, second race after reload, and tour races.
- Duel rewards in tourEnd(): stars only ever go up; cup, car reward and loss counter once per first win; best duel time (v8.22) only on a win.
- Menus: Trophy Shelf, Rival file, Race him again (calls tourSel then tourGo exactly like the tour Start button); 320x568 narrow layout (the stage curtains cover the card edges for under half a second after a race; that is not a bug).
- Daily Dash: one goal per local day, tag only in free play, +40 coins once, no streak.
- Anything that writes page text or styles during a race: v8.21 measured 3 writes for the Daily Dash pill and about 2.7 per second for the HUD items, nothing per frame.

## Known traps
- Cloud rendering is software only: relative picture numbers and counts only. Never present cloud numbers as speed and never describe how the cloud machine draws.
- Chromium gate noise: identical files can read 99.6-99.8; use a copy control, do not chase it.
- Firefox needs headful xvfb in the gate. Do not insert window.__tc hooks inside a function body.
- Hidden/orphan layers: opacity 0 with a backdrop-filter was still composited until v8.21.
- Times in anything the owner reads are Detroit time.

## Owner's rules that bind everyone
- Test browsers only Firefox 158, ungoogled Chromium 156, WebKitGTK 2.52.6; no Node speed figures; believe the owner's eyes over any test; judge speed on the worst case and report FPS.
- Nothing ships without the owner's Ship card in the repo thread; only the repo thread pushes and publishes.
- Picture match 99.5% or better; any slowdown over 5% needs the owner's OK; every feature must add fun, with an off setting where it makes sense; original game only; no punishing mechanics (no streaks, no penalties for missing a day); no sounds; no offline service worker; no pinch zoom.
- Never write the owner's real name anywhere (JNFoo only; commit and PR text say "Requested by the owner"). Plain American English. Every choice is a card with the recommendation first.

## How to report back
See the main file CODEX-2026.11.29.md (a short .md under codex/results/ in a PR).
