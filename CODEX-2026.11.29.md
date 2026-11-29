# Codex notes for Thumb Circuit, 2026.11.29

Written 10:40 AM Detroit (Sun Nov 29). Claude work on this repo stops until Thursday 2026.12.03 because the week's compute is used up. This file tells Codex what it can do here in the meantime, mostly extra compute and bug hunting. It assumes no prior context.

## What this is
Thumb Circuit is a top-down racing game for all ages. The whole game is one HTML file. Repo: `lfcfoundry/thumb-circuit`, default branch `main`, published with GitHub Pages:
- Game: `play/index.html`, live at https://lfcfoundry.github.io/thumb-circuit/play/. Current version is **v8.21 "smoother start"** (PR 120).
- Speed tester: `speed-test/index.html`, live at https://lfcfoundry.github.io/thumb-circuit/speed-test/. Current version is **tester 2.14** (PR 121). It loads game copies from `speed-test/games/` (or `../play/`) into a frame, patches in timing hooks, drives a race with a hard computer driver, and reports FPS.
- Landing page `index.html`, plus `README.md`, `CHANGELOG.md` (one plain line per version), and `docs/` (design notes, decisions).
- Working notes live outside the repo in the shared project folder `/mnt/project-files/racing-game-research/` (handoffs, briefs, candidate builds).

## How to run and check
- There is no build step. Serve the repo root (`python3 -m http.server 8811`) and open `/play/` or `/speed-test/`.
- Load checks run in the three test browsers only: **Firefox 158, ungoogled Chromium 156, WebKitGTK 2.52.6**, from the `browsers` branch of `lfcfoundry/knowledge-base` (`install.sh` there). Chromium runs through Playwright with `executablePath`, Firefox through puppeteer-core over WebDriver BiDi, and WebKitGTK through WebKitWebDriver under `xvfb-run` and `dbus-run-session` (see `webkitgtk/webdriver-smoke.py` on that branch).
- Cloud machines draw without a real graphics card, so **cloud FPS numbers mean nothing**. Use cloud runs only as pass/fail load checks: does it load, are there page errors, does the run finish. Speed numbers come only from the owner's own devices.
- The tester's hidden URL filter `?legs=0,2` runs only those Compare legs, which is handy for quick checks.

## Open work, in priority order
1. **Read the owner's tester 2.14 check run** when he pastes it. It compares v8.20 and v8.21 as played, then sets off crash slow motion three times on v8.20, v8.21 and F8 (no crash slow motion at all). The questions are whether v8.21 still has slow frames and whether the crash slow motion causes them. Background: in the 2.13 run (laptop, Firefox 161, full screen 1536x960) v8.20 got 50.5 FPS with 19% of frames over 25 ms and F7, now v8.21, got 56.6 FPS with 5.9%. Full table: `/mnt/project-files/racing-game-research/perf-bisect-v8.20-2026.11.29/OWNER-COMPARE-2.13-RESULTS-2026.11.29.md`.
2. **Ship v8.22 "best duel time"** after the owner confirms v8.21. The build is at `/mnt/project-files/racing-game-research/best-duel-time-v8.22-2026.11.29/game-v8.22.html` (sha256 starts 5dc7e5078be738e6). It is a visible change, so it needs the owner's Ship card first.
3. **Campaign robot**, which is paused. Goal: an aggressive computer driver finishes all 28 nodes of "Road to the Big Top". Files are in `/mnt/project-files/racing-game-research/campaign-robot-2026.11.29/` (`build.py`, `driver.js`, `camp.js`, `run.js`, `drawn.js`). In the no-drawing fast copy it reached 28 of 28 nodes. **None are confirmed on the real drawn game.** This is the best compute job for Codex (see below).

## Compute jobs Codex can take
- **Drawn-game robot check.** Build the test copy (`python3 build.py driver.js` with a copy of `play/index.html` at `/home/user/tcw/index.html`), then run `drawn.js` on nodes 0, 7, 15, 19, 23 and 27 in Chromium. Report stars and tries per node, plus any node where the drawn result differs from the fast copy. One node takes about 4 to 5 minutes. Start the run detached with a log and a done-marker.
- **Robot driver tuning** for the hard duels at node 15 and node 27, which were won about 1 try in 5. Tuning knobs are in `driver.js` (`nd`, `of`, `nz`, `la`, `ed`).
- **Three-browser load sweep** of `play/` across all tracks and times of day. Look for page errors, a black canvas, or a missing HUD.

## Where to hunt bugs, and what a bug looks like
- **Speed guard** (the game's `frame()` and guard code, `gov`, `RS`, `rsCap`, save field `rsd`). Bugs: the picture size climbs back into stutter, the remembered size is never used, or a 30 Hz display counts every frame as slow and drops the size to the floor.
- **Crash slow motion** (`fpGo`, `fp`, the layer `#fpl`). Bugs: the layer stays visible after slow motion ends, slow motion fires during the countdown, or the Firefox tint does not match the other browsers in timing.
- **Saves**. Old saves without `rsd` must load cleanly, and an unreadable save must not crash the start screen.
- **Tester** (`speed-test/index.html`: `cmp()`, `CMPV`, `CRASH`). Bugs: a staged leg records 0 crashes on a real device, a leg is compared against the wrong baseline, or results text claims something the run did not measure.

## Known traps
- The speed guard once switched to the canvas look and saved it forever. Never save a fallback graphics mode.
- Orchard Ring costs about twice the drawing of other tracks, and full screen at picture size x1.75 is more than the owner's Radeon R9 200 can draw.
- The game's page settings block `eval`. The tester adds `'unsafe-eval'` only in its own in-memory copy.
- A cloud countdown can take longer than 8 s, so the staged crash legs never fire in the cloud. Only a real device runs them.
- Firefox through puppeteer fails on the live https site in the cloud because of the proxy certificate. Check a local copy with an identical hash instead.

## Rules that bind anyone working here
- Test only in the three browsers above. **Never report speed figures from Node.** Real data only, and confirm any speed win on data it was not tuned on.
- Anything more than about 5% slower, any visible change, and any new setting needs the owner's OK on a card. Picture match against the previous version must be 99.5% or better.
- **Never write the owner's real name** anywhere: not in commits, PRs, pages or files. Write "Requested by the owner". The GitHub name is JNFoo.
- Push only through the normal flow: a branch, a PR, then merge. No model names in commits, PRs or pages. Do not change other repos.
- The game is original. No sounds, no aim assist, no punishing mechanics, no offline service worker, no pinch zoom.
- Owner-facing text is plain American English with no jargon. Say "FPS" and "tester version". Times are Detroit time.

## How to report back
Write a short .md file in `/mnt/project-files/racing-game-research/codex-results-2026.12/` with what you ran (browser and version), the exact numbers, what you could not check, and any PR links. Claude reads it on Thursday.
