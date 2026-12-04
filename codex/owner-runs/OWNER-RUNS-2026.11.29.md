# Owner's laptop runs of the speed tester (real hardware)

Laptop: 16 threads, Radeon R9 200 (ANGLE Direct3D11), Firefox 161 on Windows, full screen 1536x960 at 1.25x, 60 Hz. Each run is Compare versions on Orchard Ring: the first 7 seconds of a race, hard computer driver, every leg run twice (forward order, then reversed). "Over 25 ms" is the share of frames that took longer than 25 ms; lower is better.

## Run 1: tester version 2.13, 2026.11.29 10:22 AM Detroit

| Leg | FPS | over 25 ms | start size |
|---|---|---|---|
| v8.13 | 51.6 | 16.2% | x1.75 |
| v8.20 | 50.5 | 19.1% | x1.75 |
| F3 | 47.1 | 26.1% | x1.75 |
| F2 | 44.2 | 35.7% | x1.75 |
| extras off | 51.4 | 17.6% | x1.75 |
| x1.00 from start | 46.6 (37.0/56.1) | 28.5% | x1.00 |
| guard on, as played | 43.9 | 37.6% | x1.75 |
| F4 guard on | 48.1 | 25.1% | x1.75 -> x1.31 |
| F5 guard on | 56.4 | 6.7% | x1.75 |
| F6 guard on | 54.6 | 9.2% | x1.25 |
| F7 guard on | 56.6 | 5.9% | x1.25 |

Reading: no v8.13 -> v8.20 regression on this stretch; full-screen x1.75 is too much for this card. F5/F6/F7 clearly better than v8.20; ranking among them is inside pass noise (passes of one leg differ up to 19 FPS). 1% low is 30 FPS on every leg. Recommendation to owner: ship F7 (card posted 10:27 AM). Crash legs (staged) prepared for the post-ship check run.

## Run 2: tester version 2.14, 2026.11.29 10:35 AM Detroit (after v8.21 went live)
| Leg | FPS (pass 1 / 2) | 1% low | over 25 ms | over 50 ms | crashes staged | size |
|---|---|---|---|---|---|---|
| v8.20, guard on as played | 54.4 (57.0 / 51.7) | 30 | 10.1% (77 of 761) | 2 | - | x1.75 |
| v8.21 live, guard on as played | 55.5 (52.0 / 59.0) | 20 | 6.8% (53 of 777) | 1 | - | x1.25 |
| v8.20, crash slow motion staged | 53.4 (51.3 / 55.6) | 30 | 13.4% (100 of 748) | 0 | 6 | x1.75 |
| v8.21 live, crash slow motion staged | 57.4 (58.6 / 56.3) | 30 | 4.4% (35 of 804) | 1 | 6 | x1.25 |
| F8 (no crash slow motion), crashes staged | 56.1 (56.9 / 55.3) | 30 | 7.9% (62 of 785) | 1 | 0 | x1.25 |

Reading: v8.21 beats v8.20 in normal play (6.8% vs 10.1%, but its two passes differ by 7 FPS) and clearly with crashes (4.4% vs 13.4%). Crash slow motion in v8.21 costs no more than having none (F8), so the feature stays. Still open: 1% low is 20 to 30 FPS in every leg, a steady GPU cost at full screen. Next lead: lower multisampling (speed-test/games/v8.22-M2.html, 2 samples, passes the picture gate; v8.22-M0.html, none, fails the picture gate at about 84%).

## Decisions taken from these runs
- 2026.11.29 10:29 AM: owner tapped "Ship F7", which shipped as v8.21 "smoother start" (PR 120).
- 2026.11.30 8:11 AM: owner tapped "Ship v8.22 now" for Best duel time, which shipped as PR 123 and is live.


## Run 3: tester version 2.15, 2026.12.03 6:36 PM Detroit
Laptop, Firefox 162, window 1536x960 at 1.25x (full screen), 60 Hz, Radeon R9 200. Orchard Ring, hard driver, 7 s per leg, three passes.

| Leg | FPS (per pass) | 1% low | Slowest | Over 25 ms |
|---|---|---|---|---|
| live game v8.23, guard on | 59.7 (59.4 / 59.7 / 60.0) | 60.0 | 83.3 ms | 2 of 1254 |
| v8.22 M2 (2-sample edges), guard on | 60.0 (60.0 / 60.0 / 60.0) | 60.0 | 16.7 ms | 0 of 1260 |
| v8.22 M0 (no edge smoothing), guard on | 60.0 (60.1 / 60.0 / 60.0) | 60.0 | 16.7 ms | 0 of 1261 |

Picture size stayed x1.25 throughout. Reading: no real difference. Decision: the owner tapped "Keep current edges".
