# Changelog

Short, plain lines. Each version is one playable sample page in `play/`.

## v8.51
- Your newest progress now survives a crash, even if the browser is slow or unable to open its second copy of your save.
- A setting changed in a second open copy is no longer forgotten.

## v8.50

- A much shorter freeze if the game has to switch to its simpler drawing during a race.
- Speed tester v8.50.

## v8.49
- Changes are now kept when the storage our apps share in the browser is full.
- Speed tester v8.49.

## v8.48
- Leaving the game in the middle of a race (a call, a message) now brings you back to the pause card.
- If your device will not let the game save, it now says so.
- A damaged saved game no longer leaves the game stuck before the title.
- Speed tester v8.48.

## v8.47
- With the game open twice (two tabs, or a tab and the home screen icon), changing a setting in the older copy no longer erases coins, levels or vehicles won in the other one.
- Speed tester v8.47.

## v8.46
- Calmer rival bumps: a touch now throws a few white and orange sparks instead of gold ones that looked like coins spilling out of your car. The screen shakes (less) only on a hard hit, and your crowd and boost meters drop 10% only when you drove into the rival; when a rival hits you, you lose nothing (was 25% each, every touch).
- Speed tester v8.46.

## v8.45
- The golden apple is rebuilt: one round, richer gold body with a dark stem and leaf, instead of the pale block v8.44 showed on a phone; it also appears farther ahead, so you can see it coming.
- Fair duels on the Road to the Big Top: each town's duel rival now has its own speed, matched to the car you have won by then (the bike and the truck are slower cars, so Candy's and Big Top's rivals are slower too). Big Top was about 15 s out of reach in the truck; now it is a close race. Each loss eases the rival 3%, down to 85% of its town speed.
- A duel rival who blocks you (Beach onward) now gives up after 2.5 s and holds its own line for 4 s, so a slower car can still get past instead of being stuck behind it all race.
- Checked with the campaign robot, which goes off the road for 15–50 s a race: it now wins every duel, in 1–6 tries. By its numbers, a driver who stays on the road should win on try 1 or 2.
- Speed tester v8.45.

## v8.44
- The golden apple no longer passes for a coin: it is about half again bigger, floats higher, sways gently instead of spinning, has an orange outline instead of the coin's, and a big green leaf and thicker stem so its shape from above says apple.
- Speed tester v8.44.

## v8.43
- Fewer fireflies at night: 12 instead of 44, and each one blinks, lit about a third of the time, so three or four glow at once instead of a screen full.
- Speed tester v8.43.

## v8.42
- Speed tester v8.42: compare runs show a clear view. The start lights, banners, messages, HUD, goals card and story and help pop-ups are hidden, so only the track and the minimap show. They are hidden, not removed, so both builds still do the same page work. Add ui=1 to the link to keep the game's UI.
- The #gldnow look link puts a golden visitor just ahead at the green light, for 30 seconds, with a GOLDEN VISITOR AHEAD message.

## v8.41
- Fixed: the car could drive through the side fence near shortcuts. The fence was drawn wherever it is more than 66 units from a shortcut, but the car only hit it beyond 125, so a visible stretch on each side of every shortcut was solid only in looks. The car now checks the fence piece beside it with the same rule the drawing uses.
- Speed tester v8.41.

## v8.40
- Slide thumb is now the default steering for new players. With a fresh save, "drag a target" made every touch steer hard right on the owner's phone; that mode stays available in Settings and still needs fixing.
- The golden apple is rebuilt from the Apple Press mascot's apple (the v8.31 landmark), and the golden pineapple from Pineapple Pete's pineapple, both in gold, smaller and lower. The v8.39 versions, made without a screenshot, looked wrong.
- Speed tester v8.40: compare results now include game work per frame (update plus draw time, and graphics card time where the browser allows), so a heavier build shows even when both hold 60 FPS. The results text describes the highlight clip correctly.

## v8.39
- Golden visitors (the golden apple, golden pineapple and banana balloon, plus the rare purple Mapple) are now lit 3D models that float, turn and glow like the coins and stars, instead of a flat outlined sticker on top of the world. The canvas look keeps the drawn version, which matches its drawn pickups.
- Add #gldnow to the game link to get a golden visitor right after the start, for a quick look.
- Speed tester v8.39: on phones the bar during a run is two thin lines (about 44 px instead of 134), so the game keeps nearly the whole screen and its own HUD no longer piles up under the bar. The highlight clip also clears the race's goals card.

## v8.38
- Fair duels, first step: in the Candy duel, Careful no longer gets the extra speed on straights that only the regular race's Careful (the slowest rival) should have. That duel took the campaign robot five tries; it should now be about as hard as its neighbors.
- Speed tester v8.38: the compare clip is now a highlight stretch instead of the race start, and the default track is Big Top Overnight. The countdown is skipped. Each pass starts at a different point in the lap (30%, 55% or 80%, the same three for every build), with the rivals bunched around you, a golden visitor ahead and a boost 1.5 s in. Add clip=start to the link for the old race-start clip. Numbers from the new clip are not comparable with older runs.

## v8.37
- Rival arcs: once you beat a rival's duel, they keep turning up on your tour. Nine one-time postcard scenes appear after the first or third race of later towns: Blaze discovers braking, Mellow's family at the Cider Mill spots a shiny truck under a tarp, Careful crashes into a hay bale on purpose (and loves it), Pineapple Pete brings the penguins to the Big Top, and Prince Chimp buys a purple blimp.
- The title ticker carries news about every rival you have beaten.
- Speed tester v8.37.

## v8.36
- The minimap is tinted to each track's ground (grass, sand, snow, candy pink), marks the landmarks and grandstands, and has a little checkered flag at the start.
- On the minimap, rivals show in their car colors, a ring pulses around you, and a gold blip shows where a golden visitor is floating.
- Menu cards pop in gently, and buttons press down when tapped. Both stay still if your device asks for reduced motion.
- Speed tester v8.36: the tester's version now moves with every build, and during a run the game sits below the status bar instead of under it, so the minimap and the top of the screen stay visible on phones. On narrow screens the bar is shorter.

## v8.35
- Coins, stars and bolts glow softly on the road, and a sparkle glints off them now and then, so they are easier to spot.
- On the final lap, a checkered flag waves beside the finish line, faster once you finish.
- Crossing the finish fires confetti cannons from both sides of the line.
- The speed tester now carries the build's version number (Tester v8.35), so the two always match. When comparing, a box at the top says which builds are being compared, on which track, what is new, and which build is running right now. The version line names the builds too. If results are sent back to the computer that served the page, the page now says so.

## v8.34
- Boosting now starts with a burst of rings and sparks, and two glowing trails stream from your taillights while it lasts.
- Ramps kick up dust on takeoff, and every landing throws a ring of dust: snow on Glacier Party, sprinkles on Candy Ridge.
- Drifting on a themed track throws up its ground too: sand at Banana Beach, ice glitter at Glacier Party, sprinkles at Candy Ridge.
- A rival you flip leaves a trail of sparkles, and a rival that spins out sees stars for a moment.

## v8.33
- Every car has twin exhaust pipes, and each named rival brings something of their own: Blaze a racing wing, Mellow a crate of apples, Careful an amber safety beacon, Prince Chimp a gold crown and a purple pennant, Pineapple Pete a pineapple riding along, and Mayor Maple a maple-leaf flag. The extras follow the car through jumps and flips.
- On the starting grid, the cars idle with a little shake and puff exhaust until the lights go green.

## v8.32
- Two more grandstands with waving crowds on the longest straights of each track.
- Sponsor boards along the straights for made-up sponsors with an apple, banana, penguin or pineapple logo.
- Prince Chimp's purple blimp drifts over Big Top Overnight, sweeping the ground with a searchlight. It follows the Living weather switch.
- The news ticker always shows at least two headlines about the other LFC Foundry games.

## v8.31
- Living weather: snow on Glacier Party, blossoms drifting over Orchard Ring, sprinkles on Candy Ridge, sun glints at Banana Beach, falling leaves at Twin Pines, fireflies at night and slow cloud shadows on sunny days. It is only for looks, and Settings has an off switch.
- Landmarks from the other LFC Foundry games: the Apple Press mascot, the Cider Mill and a roadside apple stand at Orchard Ring; a fruit stand with two jealous penguins and the Golden Pineapple on its podium at Glacier Party; Fancy the Banana's friends at Banana Beach; and the Candy Shop at Candy Ridge.
- Golden visitors: once a race, a golden apple, a golden pineapple or a banana balloon floats over the road ahead. Drive through it for 8 coins. A rare purple Mapple pays 16. Settings has an off switch.
- A short fireworks show after a win.
- The news ticker has new headlines and rumors about the other games, and counts the golden visitors you have caught.

## v8.30
- About twice as fast in WebKitGTK with a graphics card (29 to 57 FPS on Orchard Ring): the track picture stays in graphics memory again. Other browsers are unchanged.
- Speed tester 2.16: can compare any builds, pick the track, and send results back to the computer that served the page.

## v8.29
- Faster 3D view in every browser, about 12 to 20%: the shadow map is drawn at half its old size. Shadow edges are a little softer.

## v8.28
- Trees and bushes in the 3D view stand still instead of swaying. By day, the shadows of trees, houses, fences, stands and other things that never move are drawn once and reused, so each frame only draws shadows for cars, people and other moving things. The shadows look the same.

## v8.27
- Faster 3D view in every browser: shadows are drawn from one side of each model instead of both. The shadows look the same.

## v8.26
- Faster in WebKitGTK (GNOME Web and other Linux WebKit browsers): the track picture is copied into the 3D view without a slow read-back each frame. The speed guard now checks about once a second, drops straight to the smallest picture size or to canvas when frames are very slow, and keeps canvas for the next two races before trying the 3D look again at the size it settled on. Nothing about canvas is saved, so a reload starts in 3D.

## v8.25
- The Trophy Shelf has a Rematch records page: each rival you have beaten, your best duel time, your stars and a Race again button.

## v8.24
- Tap a Gold, Silver or Bronze medal on the Tracks list to see a podium photo with your car on the step you finished.

## v8.23
- The Time of day setting now says that Big Top Overnight is night the whole race and The Suburbs drift from dusk toward night.

## v8.22
- Best duel time: winning a duel saves your fastest time against that rival, and the Rival file shows it. Menu and save only.

## v8.21
- Smoother start: races begin at a smaller picture size and sharpen once frames stay smooth; the speed guard now reacts to stutter within about a second and remembers the size it settles on; no crash blur in Firefox.

## v8.20
- Race him again: the Rival file has a second button that starts that town's duel at once for a rematch. Menu only.

## v8.19
- Rival files: tap a won cup on the Trophy Shelf to open that rival's file (face, quote, your duel record). Menu only.

## v8.18
- Daily Dash: one goal per day in free-play races; meeting it pays +40 coins once that day.

## v8.17
- Cup ceremony: your first duel win drops a cup in with a short confetti fall on the results card. Menu and results only.

## v8.16
- Translucent ghost car: a see-through copy of your car races your best-lap spot, under the blue ring. Follows the Ghost setting.

## v8.15
- Suburbs polish: Trophy Shelf shows seven rival cups plus the Star; the previously-on recap covers the bonus chapter; sticker book and narrow-phone tour fixes.

## v8.14
- Suburbs bonus chapter with a new rival, Mayor Maple.

## v8.13
- Stunt Bank: close calls, air landings, smashes, rival rams, and drifting build a chain with a multiplier up to x5. The chain banks at each lap line. Setting to turn it off.

## v8.12
- Best-lap ghost: a blue ring shows your best lap on this track, with a seconds-ahead or behind tag. Setting to turn it off.

## v8.11
- Track medals: finish 1st, 2nd, or 3rd on a track for a gold, silver, or bronze medal. Only the best medal per track is kept.

## v8.10
- Party Laps, a surprise bonus rule each lap before the last (double coins, double boost, or double fans), with a setting to turn it off.

## v8.09
- Crash flash is drawn by the graphics card when the picture uses WebGL, so crashes should hitch less on Firefox. The look is unchanged.

## v8.08
- Boost glow is drawn by the graphics card when the picture uses WebGL. Hitches during boosts should drop on Firefox. The canvas look is unchanged.

## v8.07
- The speed guard's canvas switch lasts one session only. Each new race tries WebGL2 again, and your Settings choice always saves.

## v8.06
- The shadow layer is drawn at the picture's own size (capped at 2x), so the speed guard now lowers its cost too. Shadow edges shift by a few shades. Orchard Ring draws faster in Chromium.

## v8.05
- Crash slow motion no longer blurs the screen edges in Safari and on iPhone and iPad, where the blur slowed frames.

## v8.04
- Crash slow motion is shorter and lighter (half a second at 70% speed, no freeze). Photo finish is unchanged.

## v8.03
- Slow moments: the results report lists stretches of slow frames, with the time into the race, lap position and what was on screen. Report only; no look or speed change.

## v8.02
- Speed guard: the picture drops in sharpness only after two slow stretches in a row, and comes back after about 10 seconds of smooth frames. One slow moment no longer blurs the picture for good.

## v8.01
- The Suburbs: streetlights light the finish stretch, and houses, parks, schools and gas stations line the road. Lose streaks and rematch lines in the story.

## v8.00
- New track: The Suburbs. The sun sets during the race, and streetlights light parts of the road. Beach race 2 in the story now runs on it. Big Top Overnight is steady night.

## v7.79
- Driver portraits: Nia has a new look, and Priya and Diego are back to their originals.

## v7.78
- Eight driver portraits redrawn (owner-approved).

## v7.77
- Trophy shelf (working name): your story ribbons and rival cups sit on a shelf on the Road to the Big Top card. A Previously on recap opens with your star count. Fancy has a red scarf and a red bandana, and Prince Chimp is the big bad.

## v7.76
- Story pass 3: a rival intro scene when you first reach each town, a mid-chapter beat after the second race of each town, and an epilogue after your first final-duel win, with a Read the epilogue button once the road is complete.

## v7.75
- Campaign story: a first-day intro scene, win and lose lines for each rival duel, a Fancy portrait, and a finale poster with your face and name, with a Save poster button.

## v7.74
- Story: you are the rookie. Chapter text and rival duel lines use your driver name, and your portrait sits beside the story on the Road to the Big Top card. The change screen is also titled Who Is Racing?.

## v7.73
- Who Is Racing?: at load you pick one of three driver names, or type your own and pick one of 24 painted faces. It is saved, you can change it on the Drivers screen, and it shows in results, the podium, headlines and the report. Skipped in test files. The start delay (Chase start) now defaults to 0 for everyone.

## v7.72
- Rival cars no longer jitter sideways at the start. Dodge and block rules have a hold band and a short smoothing.

## v7.71
- Night headlights are dimmer and narrower, and each vehicle type has its own beam: sports narrow and long, monster wide, bike thin, kart short, robot a spotlight. Day pictures are unchanged.

## v7.70
- Smoother steering on long cars in Firefox: the lean and front-wheel angle follow a smoothed steering value, so side-to-side jitter stops. The speed report has a Side jitter line.

## v7.69
- minor internal build, not published

## v7.68
- Race-start jitter fix: the car pictures no longer bake in the background during a race, so the start stays smooth. Laptop Firefox check still pending.

## v7.67
- Hatch and sedan are easier to tell apart: new proportions, roof add-ons and new default paints.

## v7.66
- Speed: faster title screen and scenery setup. The minimap and speedometer are now semi-transparent, and they fade more when your car is under them. Announcements, countdown lights, messages and the feed sit above every HUD element.

## v7.65
- Small build: the play page is now a 213 KB file (was 630 KB). It is font-trimmed, minified and packed, opens about 40 ms slower, and plays the same. The font license stays inside the file.
- Speedup: the speedometer canvas is a little larger, with see-through padding, so Firefox can paint it off the main thread. It looks the same, and Firefox runs a little smoother.

## v7.64
- Turn Flags (off by default, in Settings): a flag stands on the outside edge of each real bend, where to start turning. It turns green with ON TIME if you turn in within 0.15 s of it. Information only.

## v7.63
- Speedup: the minimap redraws only when the map changes, and the car dots move without redrawing the map. Firefox runs a little smoother. Chrome is unchanged.

## v7.62
- Pick Your Pose: in the Garage, choose the pose your driver does on the podium. By place is the default. Wave, Spin and Banana split are free. Jump and Bounce unlock with sticker pages.

## v7.61
- Sticker Slap: in the Garage, put a sticker you have won on your hood, left or right side. It shows on your car in races and in the garage, and rivals never get them.

## v7.60
- Turbo Lap: if you start the last lap behind, your 8% boost fades out before bends and stays full on straights. If you lead, nothing changes.

## v7.59
- Turbo Lap: if you start the last lap behind, only you get the extra 8% boost. If you lead, everyone still gets it.

## v7.58
- Best Chase is on: when you finish behind someone, the finish banner names your best catch-up stretch and pays 3 coins for each second you closed.

## v7.57
- Smoother ground drawing after long play, especially in Firefox: ground tiles reuse a small pool of canvases. No visible change.

## v7.56
- Small pop-ups (Closing In, Shake It Off, Clean Bend) are smaller and show at most once every 4 seconds. Rewards are still paid; big pop-ups are unchanged.

## v7.55
- Clean Bend is on: after you hit grass on lap 1, lap 2 shows a blue flag on that stretch. Drive it clean for CLEAN BEND! (+1 coin, +15% boost, up to 4 a lap).

## v7.54
- Candy Ridge: the three worst bends are about 25% wider, so the road, curbs and fences follow the new edge.

## v7.53
- Gold Pick is on: finish lap 1 in 3rd or worse and the pick row gets a fourth gold card, where boost, coins and draft all double for that lap.

## v7.52
- Candy Ridge unlocks at level 6 (players who already reached level 5 keep it). Ease-off test switch with a grip mode, still off.

## v7.51
- Test switch (off): with Help steering on and the thumb lifted, the car eases off before bends.

## v7.50
- PAINT SWAP! side rubs on (a light side contact costs much less than a BUMP), Shake It Off on (drive clean after a hit to refill some boost, when not in 1st), and the speed gauge and minimap redraw only when they change (faster HUD).

## v7.49
- Side-rub test switch (still off): every second rub on the same rival adds a grudge point.

## v7.48
- Test switch for graded side rubs (off): a light side contact becomes a short RUB instead of a BUMP.

## v7.47
- Fair grudge shove (a grudge rival bumps no harder than others), Closing In pays +2 when the car ahead holds a grudge of 2 or more, and Podium Pop shows only when you finish top 3.

## v7.46
- Sticker Book: 8 stickers per Road to the Big Top town (win, RAZOR!, flip, last-bend pass, rematch win, saved photo, 3 stars, town duel); locked ones show ?; a full page unlocks that town's paint; Stickers button on the title. Test knob for the grudge shove (unchanged).

## v7.45
- Podium Pop: when a race ends the top three pop onto a podium (3rd, 2nd, 1st, 0.4 s apart) with a pose each; at 4th or lower your driver shrugs. Tap to skip. The photo and prize box wait for it.

## v7.44
- Race Headline: the results card NEWS line is written from your race (rematch win, final-bend pass, a rival you flipped, a RAZOR! pass) and names the rival; otherwise the old random jokes. Test knob for a Closing In grudge bonus (off).

## v7.43
- Fancy's Pace Notes is on: a chip under the speedometer calls the next corner (switch in Settings).

## v7.42
- Closing In is on: cut the gap to the car ahead and earn a coin and a fan (CLOSING IN +1 in the side strip).

## v7.41
- Closing In test switch: one log entry per pay, and a test knob to carry progress over after a pass; still off.

## v7.40
- Test switch for a new chaser reward (working name Closing In: closing the gap on the car ahead pays a coin and a fan), off.

## v7.39
- With road help on, steering back to the road from the grass no longer costs extra speed; test switches for the fence-slide drift boost and Bump Flags tuning.

## v7.38
- Round 11 hooks: Almost There (your closest goal on the results card), Rematch (a rival who beat you by under 2 s), Hunter Pay (+2 coins for a pass from 3rd or lower), Wrapped Prize (unlocks open from a box), Good Stopping Point (after a cup, what opens next time).

## v7.37
- Fence fixes on when steering help is off (the car eases off a scrape, SAVE! for steering off a scrape, SAVE! during recovery); test switch for Fancy's Pace Notes (a chip under the speedometer calls the next corner), off.

## v7.36
- Test switches, all off: fence peel-off (fpo), SAVE! on scrapes (fss), SAVE! during recovery (svr), and Bump Flags (bmp: hold your nose by a rival's rear wheels for half a second for +2 fans and +1 coin).

## v7.35
- Faster effects: dust, smoke, sparks and confetti now draw in one pass (Firefox about 17% less work per frame). Same look.

## v7.34
- Grudge mark: a rival that remembers your bumps shows a small red badge above it, one dot per bump (up to 6), pulsing at 3 or more.

## v7.33
- Coins from rams, close calls, drifts, air, smashes, lap bonuses and Pit Picks now fly from the car to the coin counter, like pickups do (up to 3 coins per gain).

## v7.32
- Pit Picks: at each new lap, pick 1 of 3 perks (Boost x2, Coins x2, Draft x2) by where your thumb is, locked after 2 s. Open-Road Wind removed.

## v7.31
- Much stronger Open-Road Wind lines (pale streaks flowing past the lone leader). Wind is still off by default.

## v7.30
- Passing the car you slingshot off makes RAZOR! a little easier, for 2 s after the launch.

## v7.29
- Open-Road Wind tuned (only a leader well clear of second tires; clears slowly), with a Settings switch to try it (off by default). Clearer wind lines.

## v7.28
- RAZOR! is a little easier to earn when passing out of a slingshot.

## v7.27
- Near-miss rewards now measure the gap between car edges, so Tight and Razor can trigger.

## v7.26
- Darker road is on by default, so cars and coins stand out more. Open-Road Wind is a test option: a race leader with open road slowly tires. The version stamp on the title and results is fixed.

## v7.25
- Folded into v7.26.

## v7.24
- Darker road option (test).

## v7.23
- Closer passes pay more: CLOSE CALL, TIGHT! and RAZOR! (test).

## v7.22
- Speedometer and boost meter merged into one dial, with less on the right side of the screen.

## v7.21
- Saving the boost meter pays more (new boost curve), flick freeze is off, drift ribbons use your paint color, and night headlight streaks show during boosts.

## v7.20
- Speed lines fade in and out instead of blinking.

## v7.19
- Smoother start and stop for the speed lines.

## v7.18
- Full-size view widens on boost, and the headlight boost is fixed.

## v7.17
- Speed lines show only while boosting.

## v7.16
- Test options for a new boost curve and the flick freeze length.

## v7.15
- Speed lines at the screen edges and a wider view during boosts. Steering stays steady in slow motion.

## v7.14
- Crash slow motion when you flip a rival (tap to skip, with a Settings switch). Your finish becomes an instant photo on the results card, with Save photo.

## v7.13
- Notifications moved off your car, with one rank card at a time. Glancing fence hits scrape instead of bouncing (SAVE!). Slingshot out of a slipstream.

## v7.12
- First race goes straight to Orchard Ring with one help card. Warm glow ring under your car, rivals never share your paint color, Chase Start defaults to 2 s, and speedups (instancing, ground tiles, on-screen drawing).

## v7.11
- Wrong-way warning when you drive against the traffic, and color cycling.

## v7.10
- Night effects on top of the day-to-dusk lighting.

## v7.09
- Attract Loop on the title screen, and a new Settings layout.

## v7.08
- Results section with a clearer breakdown of the race.

## v7.07
- Track ratings shown for each track.

## v7.05 and v7.06
- Overnight track (Big Top Loop renamed Big Top Overnight, the only track with the day-to-night slide). Hands-off help setting (None, Light, Full; Light is the default). Rival catch-up arrows, and fireflies at night.
- Play Bow: rivals play a bow move, Blaze strongest and Careful not at all, halved on Hard.
- Chase Start is 2, 3 or 6 seconds.
- Fixed the Copy results button.
- Time of day is Day, Sunset or Dusk. Day to dusk is no longer a default.

## v7.04
- Lift to Look: lift your thumb to look ahead. The camera leads 0.58 seconds sideways, with a bend arrow and a Look-ahead aids setting.

## v7.03
- Turbo only speeds you up when Chase Start is on. Test build: passed robot races only.

## v7.02
- Grudge meter: rivals you bump keep a grudge. It cools by one after a race without a bump. Test build: passed robot races only.

## v7.01
- Turbo Lap: the last lap is 8% faster for everyone, and fans come in at 1.5 times.

## v7.00
- minor internal build, not published

## v6.31
- Free races have three goals to chase, shown during the countdown. Each goal met adds fans and coins.
- Finishing fourth pays a small consolation.

## v6.30
- Road surfaces and road conditions fade in and out, with no hard seams.
- Hard rivals' road effects fade in too.

## v6.29
- A flick no longer steers the car for a moment.
- The results show thumb lean and reach figures.
- Roads are a little darker again.

## v6.28
- Hits briefly freeze the frame.
- Reduce shake setting for a calmer camera.

## v6.27
- Crash Cup: a derby on Skyway Eight, unlocked by finishing a race there. Bumps dent, smoke and total the car. Fans come from bumps and rams.

## v6.26
- The flat top-down view is gone. The tilted view is the only view.

## v6.25
- Day to dusk is the default time of day.

## v6.24
- New time of day option, Day to dusk. The race goes from day to dusk, and the headlights turn on near the end.

## v6.23
- Soft grass and dirt patches on the ground, and tree clusters on the outside of corners.

## v6.22
- Off-road spots are printed in the results report, and dirt shortcuts count toward skill seconds.
- A quick second touch keeps the steering anchor, so a re-touch no longer jumps the car.
- How to play has 14 picture cards. Settings rows have icons and one-line descriptions.

## v6.21
- One landmark per theme sits in the infield.
- Road colors are darker in every theme, so the road stands out from the grass.

## v6.20
- Rivals behind you catch up a little, and rivals ahead no longer slow down.
- Skill seconds: drift boosts, shortcuts and fence hits show a small estimate in the results.
- Drivers in the cars have helmets and shoulders. The roof is off the hatch, sedan, sports car and truck.

## v6.19
- minor internal build, not published

## v6.18
- minor internal build, not published

## v6.17
- minor internal build, not published

## v6.16
- minor internal build, not published

## v6.15
- minor internal build, not published

## v6.14
- minor internal build, not published

## v6.13
- Autopilot is less: the car no longer follows the road by itself when the thumb is down.
- The loop-de-loop only takes you in when you are lined up with it.
- The camera shows more of the track ahead. Boost trail is thinner.
- Garage cars have bumpers, grilles, plates and mirrors.

## v6.12
- Quick tour on first visit, and again from How to play.
- Tracks show a map, and upgrades show an icon.

## v6.11
- Boost is coasting when you keep the thumb up, and rivals catch up less.
- Upgrades and Tracks moved to the big row on the title screen.
- Sparks, dust and flame effects are sharper.

## v6.10
- Steering with road help off follows the bend more, and the car straightens up after a hit.
- Ramps can skip a barrier when the landing is close to the road.
- Position is a big gold number. The coin count has a coin picture.

## v6.09
- minor internal build, not published

## v6.08
- minor internal build, not published

## v6.07
- minor internal build, not published

## v6.06
- minor internal build, not published

## v6.05
- minor internal build, not published

## v6.04
- The Boost button is gone. Boost is a flick up, or the space bar. Boost meters sit under the speedometer.

## v6.03
- Flick up while steering to boost.
- With road help off, the car follows the bend while the thumb is up or near the middle.

## v6.02
- Trace line in Copy results: a short record of side, thumb, speed and drift state, for testing.
- Corner braking also works off the road.

## v6.01
- Corner braking with road help off, and more grip off the road so the car can steer back.

## v6.00
- Campaign "Road to the Big Top": six towns, each with three races and a duel. Duel wins earn vehicles.
- Fancy is half size and flies across the top of the screen.
- Steering with road help off changed. Still being tuned.

## v5.33
- Underdog Rocket: a pink bar above Boost fills faster when you are behind. When it is full, double-tap Boost for a short rocket burst.

## v5.32
- Eighth track, Big Top Loop: a circus track with a loop-de-loop. Cars ride through it, and rivals do too. Opens at level 1 for now.

## v5.31
- Bridge shadows, cars under the bridge show as outlines, and coins sit on the bridge.

## v5.30
- Fancy is redrawn to look like he does in his own game: a curved banana with big eyes, a red mask, a red scarf with two waving tails, rosy cheeks and a smile. He still flies across the screen now and then on the beach and candy tracks.
- Slide steering: the invisible center point now follows your thumb when you slide past full reach, so turning back the other way answers right away.
- Slide steering with road help off: a small dead zone around the center keeps the car straight when your thumb wobbles a little.
- Slide steering with road help off: a drift now starts only when you push the thumb most of the way and hold it a little longer, so small corrections no longer turn into slides.
- Monster truck steers a little sharper.
- The line under the logo on the title page now reads "Tiny cars. Big drifts. One thumb."

## v5.29
- New track, Skyway Eight (level 3): a figure eight where the road climbs a ramp onto a bridge and crosses over itself. The bridge has rails, and cars on different levels do not touch.
- On Easy rivals, level 1 of every upgrade is free.

## v5.28
- Five new vehicles in the Garage: Motorbike (450 coins, level 4), Three-wheeler (500 coins, level 5), Minivan with a rocket on the roof (900 coins, level 7), Formula racer (2,500 coins, level 9) and Robotruck (5,000 coins, bad at everything).
- Road conditions on Hard rivals: wet road and mud, deep sand on the beach, spilled soda and sticky syrup on Candy Ridge, black ice and snow drifts on Glacier Party. Slippery stretches cut grip and sticky ones cut speed. Rivals slow a little on them too, and the race report shows the time spent on them.
- The view pulls back as you speed up, and a little more on boost. Speed lines now start at normal top speed.
- New setting "Thumb reach" for slide steering: Short, Medium or Long. A longer reach makes the steering calmer.
- With road help off, the thumb reach is a little longer and the car catches big slides at part strength.

## v5.27
- Normal rivals pulled back halfway between v5.24 and v5.25.

## v5.26
- A striped speed bump across the whole road on Orchard Ring. It costs about a fifth of your speed and gives a small hop. Rivals slow for it too, and the race report counts it.
- Prince Chimp watches from a tiki throne beside Banana Beach, and a chimp submarine circles the lake there.
- Gulls circle in a corner of the screen on parts of the beach and ice tracks.
- Penguins and pineapple characters now face the camera.

## v5.25
- Normal rivals are a little faster and chase harder when you lead, more so with road help on.
- The Done button stays pinned at the bottom of every menu.
- People now fly a kite, wave a bigger flag, hold balloons and a sign, eat ice cream on the beach and candy tracks, and wear winter clothes on the ice track, next to a snowman.
- Penguins and pineapple characters on Glacier Party, and apple piles and baskets on Orchard Ring.
- Fancy flies across the screen now and then on the beach and candy tracks.

## v5.24
- People are redrawn with legs, shoes, arms and shaped bodies, and are a little larger.
- Road surfaces change by section: asphalt, cobblestone, concrete slabs and packed dirt. Looks only, grip is unchanged.
- Wider stripes on the cars.
- Monster truck, earned at 200 lifetime fans, and six paint looks earned from 25 to 1,000 lifetime fans. The garage shows the fan count.

## v5.23
- Four themed tracks (an apple orchard, a beach, a candy shop and a glacier party), six tracks in all, with rubber and burn marks on the road, new driver faces, and less shiny cars.
- Since v5.17: Easy, Normal and Hard rivals, solid crowds, fences that slide you forward, fan points, a hand-picked paint list, and a fuller race report.

## v5.22
- Boost tuning: the meter fills more slowly, drifts pay fans instead of extra boost, and the Boost button uses the meter.
- Ramp jumps go a bit more than twice as high at the same length.

## v5.21
- Hitting a wall now slides you along it. Fences are solid only near the track, and people near shortcuts are removed.

## v5.20
- Rivals on Easy, Normal and Hard. The car can no longer drive over people. Bouncy edges and turn speed cost are settings. A paint picker with 24 paints and 10 ready-made looks, and a fuller results report.
- People got hair, hats and skin tones on the same simple bodies. The full redraw came in v5.24.

## v5.19
- "Copy last results" now copies your last race, not the title demo.

## v5.18
- Turbo and tire upgrades add more drift boost. The Boost button glows at each drift tier.

## v5.17
- Assist-off bonus (1.5x), a bigger color palette, photographers along the track, a drift look, and a wider view on larger screens.

## v5.16
- Darker dusk, two headlights per car, and keyboard steering with arrow keys and space for Boost.

## v5.15
- Levels and track unlocks: experience from every race, new cars, drivers and tracks as you level up.

## v5.14
- Second track (Twin Pines), car paint and stripe colors, and a big coin worth 5.

## v5.13
- Wallet, upgrades, cars for sale, drivers with faces, and standings.

## v5.12
- Close-call bonus, the final-lap hunter rival, a slow-motion photo finish, flying cones and tires, and chain flips.

## v5.11
- Jump ramps, speed pads, oil slicks, puddles, 3D bonuses, and a rocket start.

## v5.10
- Fence, grandstands with a crowd, track signs, and a start gantry.

## v5.09
- Car wear, a smaller lap banner, a fix to road help, and slipstream.

## v5.2 to v5.8
- Early sample pages: the first WebGL2 renderer with a Canvas fallback, the title page, and a bridge and river track.

## v5.08
- minor internal build, not published

## v5.07
- minor internal build, not published

## v5.06
- minor internal build, not published

## v5.05
- minor internal build, not published

## v5.04
- minor internal build, not published

## v5.03
- minor internal build, not published

## v5.02
- minor internal build, not published
