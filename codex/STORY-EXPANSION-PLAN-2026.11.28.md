# Story expansion plan (Thumb Circuit, written 10:47 PM Detroit Sat Nov 28)

Waiting on the owner's card "What should the story expansion add first?" (options: Suburbs chapter with a new rival / brand new track plus chapter / rival stories only). Recommended: Suburbs chapter. Findings from reading game v8.13:

- The Road to the Big Top is hard-wired to 6 towns of 4 nodes (24 nodes, "of 72" stars): tAt, tStars, tourCard, tourSel use 24/23; TREW has 6 vehicle rewards (one per town duel); DUELT, RMI, RMW, MID, sticker pages (stkSave/stkCnt, 8 stickers per town, paint prize per page) and Pick-Your-Pose unlocks all index by town.
- Adding a 7th town to TOWNS changes "story complete" for players who already finished (the poster and epilogue show only at 24 of 24 nodes), so the chapter should be a separate bonus chapter that unlocks after the epilogue, with its own save (save.sub), its own node indexes, its own row on the tour card and its own duel text. The duel rival is built from a name and a town number (pers speed 1.0 + 0.012 x town), so a new rival needs only a name, text lines and a face (faceEl(name.toLowerCase())); a face needs a small portrait drawing function or a reused portrait from the player bank.
- The Suburbs track (index 8) already exists with streetlights, houses, parks, schools and gas stations, so no new map art or speed risk.
- A brand new track would need track geometry, scenery art in the GL scene, difficulty ratings, the tracks card and a full speed check on the laptop; much larger.
- Rival stories only (new intro and rematch lines for each of the 6 existing rivals, plus one new rival) touches DUELT, RMI, RMW and the face art only.

Next step once the card is answered: build the chosen option as game v8.14 on top of v8.13, with picture gate (99.5% or better) and a frame-time check, then hand to the repo thread.
