<div align="center">

# Thumb Circuit

**Tiny cars. Big drifts. One thumb.**

[**Play the sample**](https://lfcfoundry.github.io/thumb-circuit/play/) · [**About**](https://lfcfoundry.github.io/thumb-circuit/) · [**Source code**](https://github.com/lfcfoundry/thumb-circuit)

![sample v8.23 test](https://img.shields.io/badge/sample-v8.23%20test-informational) ![MIT](https://img.shields.io/badge/MIT-informational) ![free](https://img.shields.io/badge/free-informational) ![no ads, no accounts](https://img.shields.io/badge/no%20ads%20no%20accounts-informational) ![works offline](https://img.shields.io/badge/works%20offline-informational) ![no sound](https://img.shields.io/badge/no%20sound-informational)

</div>

<p align="left"><img src="docs/img/logo.png" alt="Thumb Circuit logo" width="560"></p>

## What it is and how it works

A one-thumb racing game for phones, played in portrait. The car drives itself forward and your thumb steers, so a race is a slide, a tap and a lot of drifting. Win races to earn coins, experience and fans, then spend them in the garage on upgrades, new cars, paint and recruited drivers. The sample has nine tracks, levels that unlock cars, drivers and tracks, and a few stunts and surprises on the road. It is one offline HTML file that saves progress in your browser.

## Why it exists

A rewarding, incremental racing loop you can play with a single thumb, in the same cozy, single-file spirit as the other LFC Foundry games: no ads, no accounts, no network, no sound, single player, open source.

## Made for anyone, kept simple

- **No ads.** Not one, anywhere in the game.
- **No accounts.** Nothing to sign up for or log in to.
- **No data sent anywhere.** The page makes no network requests. Progress stays in your own browser.
- **No purchases.** Coins and cars are earned in the game. Nothing is sold for real money.
- **Fully open source.** MIT licensed, with every line on GitHub for anyone to read, copy or change.
- **Works offline.** One self-contained file. Once it has loaded, you can play with no connection.
- **Single player.** Just you against the computer rivals.
- **No sound.** The game is silent by design. Phones may give a short buzz at some moments.

## Highlights

| Steer with a slide | Rocket start | Underdog Rocket | Nine tracks |
|---|---|---|---|
| Hold your thumb on the screen and slide to steer. The road gives a little help, but it never pulls you to the middle of the lane. | Tap Boost right at the green light for a head start. Tap too early and you lose it. | When you are behind, a pink bar above Boost fills faster. When it is full, double-tap Boost for a short rocket burst. | Meadow, orchard, beach, candy, ice, autumn woods, a figure eight that crosses itself on a bridge, Big Top Overnight, a circus track with a loop-de-loop raced at night, and The Suburbs, where the sun sets during the race. |

| Under the bridge | Rivals that keep it close | Fan milestones | Changing road surfaces |
|---|---|---|---|
| Cars drive under the bridge as outlines, with shadows on the deck, and coins sit on the bridge too. | Easy, Normal and Hard settings. On Easy and Normal, rivals push a little when you are far ahead. Hard adds wet, icy and sticky road. | New car looks unlock as your fans grow. A monster truck is earned free at 200 lifetime fans and is not for sale. | Packed dirt, asphalt, cobblestone and concrete by section, with tire and burn marks. One track has a speed bump. |

| Trackside life | Close racing | Garage and drivers | Secrets and unlockables |
|---|---|---|---|
| People with legs and faces, fan groups with flags, balloons and kites, a chimp on a tiki throne, and a submarine on the lake. | Sit right behind a rival for a slipstream boost. A close-call bonus, a final-lap hunter and a slow-motion photo finish keep the last laps tense. | Buy cars, pick paint and stripe colors, and recruit drivers with faces and perks. | Odd vehicles to earn and a few surprises to find. No spoilers here. |

**Also in the sample:** live 3D cars and headlights at dusk with WebGL2, and a Canvas picture when your browser does not have it. On a computer, the arrow keys steer and the space bar is Boost.

## Status

**Sample, version 8.23 (test build).** The sample is playable and changes often, so small things still move between versions. It has a campaign, "Road to the Big Top," with seven towns, 28 races and duels, a Trophy Shelf and rival files with your best duel time. Free play adds a Daily Dash goal and a ghost car of your best lap. Since v8.21, races start at a picture size your device can hold and sharpen once frames stay smooth. Known issue: at full screen on a slower laptop, about 1 frame in 100 still drops to 20 to 30 FPS on Orchard Ring; lighter edge smoothing is being tested next. Steering with road help off is still being tuned. The real game build is not started yet. See the [changelog](CHANGELOG.md) for what changed in each version. Each release is load-checked in Chromium, Firefox and WebKit; speed is measured on real devices with the [speed tester](https://lfcfoundry.github.io/thumb-circuit/speed-test/).

## Docs

- [Landing page](index.html): the public overview, served through GitHub Pages.
- [Design doc](docs/DESIGN.md): every decision so far, the plan and open questions.
- [Decisions log](docs/DECISIONS-2026.11.09.md): owner decisions from the sample, in order.
- [Changelog](CHANGELOG.md): one plain line per version.
- [Speed tester](speed-test/): measures how smoothly the game runs on your device. Nothing is sent anywhere.
- [Notes for helpers](CODEX-2026.11.29.md): open work, test tools and rules for anyone helping on this repo.
- [Throwaway palette sample](docs/art/palette-sample-throwaway.png): three color moods as a rough mockup, not final art.

## Not built yet

Pit and repair crews, last-corner replay, sponsors and regions, track unlock rules, a copy-paste save code, sound (none is planned), and a hidden speed report and error log inside the game.

## License

MIT, see [LICENSE](LICENSE). Copyright (c) 2026 LFC Foundry. Thumb Circuit is a working name.
