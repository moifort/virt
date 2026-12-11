# Journal of the weekly review

Newest first. Each run adds an entry: date, week, kind (and theme), sector; what it found; what
it changed (commits); what it saw but left for later, and why; what the user turned down.

## 2026-12-11 — week 50 (kind: defects; sector: agora) — scheduled run, on pi6

- On the `claude/island-2026-12-11` branch, merged through a pull request. `bun test` green
  at the start on its second run (30 pass; the first timed out building the island in
  test/harbour at bun's 5 s, as in weeks 47 and 49); CI was green. Server in tmux, pictures
  with headless Chromium and software WebGL (`photos.mjs`, about 30 s a picture). Forty-two
  pictures: the tour (`agora-defects`, nineteen stops, yaws 0 and 2, zoom 30) and the agora
  and atelier retaken after (`agora-after`).
- Found: things standing on the footpaths between the work areas. Two of the agora's nine
  standing stones, set every 40° round the square with no look at the paths, stood in the
  mouths of the paths to the moot (2.0, -11.3) and to the focus pods (8.8, -7.4); the
  atelier's bed of twelve sunflowers was sown across the path from the agora, three of them
  within a metre of its axis. Scattered nature was already kept 2.6 m off the paths
  (isWild); what the work areas set down themselves was never looked at. Measured headless.
- Changed: 6cf8348 (a rule in test/walk, nothing above knee height on the trodden middle of
  a footpath between the work areas; the stones step aside from the paths, same draws; the
  sunflower bed moved to the far end of the atelier's yard, same draws).
- Budget of the agora: 825 782 triangles / 28 620 objects before and after; island
  3 161 326 triangles, 584 meshes, 99 234 instances unchanged.
- Checked and found sound: no tree, boulder or bush above knee height stands within 1.2 m of
  a path outside the work areas (what seems to stand on the road from the library to the
  village is a maple's crown overhanging it); every path and zone is reached by the walk
  lint.
- Seen, left alone: inside the agora's square the painted paths run on to the trunk, and three
  of its six benches (at 7 m) and a festoon post (at 9.4 m, on the library path's axis) stand
  on them. The square is open ground and the agora's design is the user's; for the user to
  decide whether the paths should stop at the square's edge. The road from the library to
  the village starts at the library's centre and leaves through its back wall, where there is
  no door (a design matter of a co-working place, kept as it is). Seen from yaw 2 the moot and
  pods stops show only the cliff of the map's edge (camera, out of bounds). Still to do from
  earlier weeks: the light review of the lower village (week 44), the defects review of the
  port (week 46).

## 2026-12-04 — week 49 (kind: walk; sector: hamlet) — scheduled run, on pi6

- On the `claude/island-2026-12-04` branch, merged through a pull request (the user's rule of
  2026-11-30). `bun test` green at the start with `--timeout 60000` (29 pass): at bun's 5 s
  the first test to build the island (test/harbour) times out on this board, as in week 47;
  CI was green. Server in tmux, pictures with headless Chromium and software WebGL
  (`photos.mjs`, about 25 s a picture this time; no Xvfb needed for it). Thirty-four
  pictures: the walk tour (`hamlet-walk`, eight stops, four yaws, zoom 16, pitch 0.45) and
  two stops retaken after (`hamlet-after`).
- Found: at the foot of the stair from the belvedere, on the lower lane, a street lamp at
  (96.7, -21.1) standing half a metre before a house door, between the door and the lane
  (stair-3 and lane-0-5, yaw 0). laneEdges never looked at the doors the house rows had set
  along the lane. Measured headless: six lamps of the island so placed, five in the lanes
  of the main village and this one.
- Changed: f1b69fa (house() records its door, world.doors carries them to the lint; a rule
  in test/walk, no street lamp within a stride before a door; laneEdges sends the lamp to
  the other side or further along, same two draws of the rng per lamp).
- Budget of the hamlet: 179 852 triangles / 5 848 objects before and after; island
  3 161 326 triangles, 584 meshes, 99 234 instances unchanged.
- Checked and found sound: every lane and stair of the hamlet is walked end to end by the
  lint; both lanes end at a parapet or a house; the belvedere has its two benches and its
  lanterns; with the view turned so a house hides the avatar, the round window opens (yaw 3
  of every stop).
- Seen, left alone: from yaw 2 (looking from the sea side) every stop of the hamlet shows
  nothing but the face of the headland's cliff: the hill, not a house, hides the avatar and
  no round window opens for the ground (a camera / cutaway matter, out of bounds for these
  runs: for the user to decide). At the belvedere the stair's treads run on to two thirds of
  its little floor and a lantern stands at their foot; it reads as a landing rather than a
  lookout, a candidate for a details run. One change only, to keep the run short. Still to
  do from earlier weeks: the light review of the lower village (week 44), the defects review
  of the port (week 46).

## 2026-11-20 — week 47 (kind: details; sector: lower-village) — scheduled run, on pi6

- First scheduled run taken on pi6 (Linux arm64 container) instead of the Mac: the server
  started in tmux, the pictures taken with headless Chromium and software WebGL
  (`/opt/taches/weekly-island-review/photos.mjs`, about 3 minutes a picture on this board).
  Thirty-three pictures: the tour (`lower-village-details`, thirteen stops, yaws 0 and 1,
  zoom 26), four stops retaken after, three close-ups of the walls.
- Two snags of the machine, not of the game: `bun test` failed at the start only because
  the first test to build the island (test/harbour) takes more than bun's 5 s on this board
  (28 pass with `--timeout 60000`, used for the whole run); and no WebGL context could be
  made because the container's Xvfb on :99 was down (a stale root-owned lock), so a private
  Xvfb was started on :98 and the browser pointed at it (`DISPLAY=:98`).
- Found: the well square (-96.9, -16.6) ringed by six lamp posts within a dozen metres, its
  own two lanterns and lane lamps 1.0 and 3.2 m off its edge (and one 3.4 m off the
  belvedere at (-72.1, -54.5)); every facade a flawless coat of render, no damp, no wear;
  the flat roofs all furnished alike (three green balls and a parasol, or a pergola).
- Changed: 8db0fb5 (a rule in test/walk, no lane lamp within 4 m of the edge of a square on
  its level; laneEdges skips such spots as it skips a stair's mouth, same draws of the rng),
  2556dbf (weather(): damp band over the footing, ragged patches of fallen render at the
  corners, now and then a square of newer render; own seed per house), 555f975 (washing():
  a line of washing on a little more than half the parasol terraces; own seed).
- Budget of the lower village: 640 998 triangles / 14 400 objects before, 645 966 / 14 814
  after; island 3 154 466 → 3 161 326 triangles, 98 631 → 99 234 instances, 584 meshes.
- Learnt: a facade detail smaller than a window reads as a meter box, not as wear; the first
  flakes (0.2-0.36 units) had to be made bigger and ragged, in a colour between the wall's
  and the stone's, before they read at zoom 11.
- Seen, left alone: the great bare retaining slope behind the well square (the ground's own
  paint, a terrain matter rather than a detail); the tall houses down the slope show broad
  beige bands where their lower floors meet the footing, which reads well enough. The light
  review of the lower village (week 44) and the port's defects review (week 46) are still to
  do. For the next runs on pi6: start Xvfb on :98 before the pictures, and pass
  `--timeout 60000` to `bun test`.

## 2026-11-13 — week 46 (kind: defects; sector: port) — scheduled run, not run

- `bun test` green at the start (28 pass); budget of the port: 221 620 triangles / 5 549
  objects (island 3 154 466 triangles, 584 meshes, 98 631 instances), no change made.
- Stopped before the pictures: starting the `jardins` dev server from the Browser pane was
  declined, and nothing was listening on port 8742, so the tour
  (`?tour=port&out=port-defects&yaws=0,2`) could not be taken. As the routine says, no change
  was made without pictures.
- Fifth scheduled run stopped at the server (weeks 42 to 46); only the runs by hand get
  through. Still to do, by hand or with the server approved for the scheduled run: this
  defects review of the port, the light review of the lower village (week 44). Candidates
  already noted for the port: the fish stalls 0.1 m above the paving with their blue crate
  half sunk (week 43), a defect by this routine's terms and measurable headless.

## 2026-11-07 — week 45 (kind: walk; sector: upper-village) — run by hand

- Run the day after the scheduled attempt, at the user's request, the `jardins` server
  approved. Forty pictures of the walk tour (`upper-village-walk`, ten stops, four yaws, zoom
  16, pitch 0.45), six close-ups before and six after.
- Found: three street lamps standing in the mouth of a stair where it opens onto its lane, at
  (-71.2, -30.6), (-66.1, -39.3) and (-74.2, -45.8), 0.7 to 1.2 m from the stair's axis — the
  side of the lane a lamp stood on was drawn at random, with no look at what opened off the
  lane there. Measured headless against every stair of the plan (14 stairs, 42 lamps).
- Changed: 2b98061 (a rule in test/walk, no street lamp within a stair's width along its run;
  laneEdges tries the other side, then the next treads, before setting a lamp, keeping two
  draws of the rng per lamp so nothing downstream moves).
- Budget of the upper village: 506 484 triangles / 16 048 objects before and after; island
  3 154 466 triangles, 584 meshes, 98 631 instances unchanged. (A first version of the fix
  that skipped a draw of the rng moved the island to 3 165 336 / 594 / 97 634: the lesson of
  week 43 again, a changed draw count shifts everything after it.)
- Checked and found sound: the lanes end at parapets or at a stair, none at a bare drop; the
  belvedere at the top lane's end has its bench and lamp; every stair of the sector is walked
  end to end by the lint; the lamps found inside the squares are the squares' own.
- Seen, left alone: the church square's bench at the very top of the stair down to the
  piazzetta reads as standing in the way from the stair, but it sits on the square's paving
  clear of the treads; the terraced orti bank beside the long stair at (-107, -18) shows
  its stone courses stretched where the slope is steepest, a texture matter for a details
  run; the lamps on the lanes still stand where a lane crosses another (not measured as a
  fault here, a candidate rule). One change only, to keep the run short; the light review of
  the lower village (week 44) is still to do.

## 2026-11-06 — week 45 (kind: walk; sector: upper-village) — scheduled run, not run

- `bun test` green at the start (27 pass); budget of the upper village: 506 484 triangles /
  16 048 objects (island 3 154 466 triangles, 584 meshes, 98 631 instances), no change made.
- Stopped before the pictures: starting the `jardins` dev server from the Browser pane was
  declined, and nothing was listening on port 8742, so the walk tour
  (`?tour=upper-village&out=upper-village-walk&yaws=0,1,2,3&limit=10&zoom=16&pitch=0.45`)
  could not be taken. No change was made without pictures.
- Fourth scheduled run in a row stopped at the server (weeks 42 to 45). Still to do, by hand
  or with the server approved for the scheduled run: this walk of the upper village, the
  light review of the lower village (week 44).

## 2026-10-30 — week 44 (kind: macro; theme: light; sector: lower-village) — scheduled run, not run

- `bun test` green at the start (27 pass); budget of the lower village: 640 998 triangles /
  14 400 objects (island 3 154 466 triangles, 584 meshes, 98 631 instances), no change made.
- Stopped before the pictures: starting the `jardins` dev server from the Browser pane was
  declined, and nothing was listening on port 8742, so none of the four tours (dawn, noon,
  sunset, night) could be taken. As the routine says, no change was made without pictures.
- Third scheduled run stopped at the server (weeks 42, 43 and 44): the automated runs cannot
  start it unless the approval is given for them. This week's light review of the lower
  village is still to do, by hand or with the server approved for the scheduled run.

## 2026-10-23 — week 43 (kind: details; sector: port) — run by hand

- Run the same day at the user's request, the `jardins` server approved. Eighteen pictures of
  the tour (`port-details`), six close-ups and their retakes (slipway, both stalls).
- Found: the three gozzi on the slipway lay hull to hull, two abreast with a hand's breadth
  between their strakes and the third pushed in between their ends, so with the boat moored
  beside the slip they read as four boats crossing; along both piers the moored boats were
  5 m apart for a 4.8 m hull, a chain of boats bow to stern. The quay itself had long
  stretches of bare paving, the widest from the red stall to the mole's root.
- Changed: 7d521b0 (a lint rule in test/harbour, every boat keeps 0.35 m all round its hull,
  11 pairs failing; the slipway boats staggered, the moorings 5.6 m apart), bb14887 (empty
  fish crates stacked by both stalls; a green and rust net heap with its cork line, a stool
  and a crate of twine near the mole's root, on their own seed so nothing after them moves).
- Budget of the port: 220 544 triangles / 5 549 objects before, 221 620 / 5 549 after;
  island 3 153 390 → 3 154 466 triangles, 584 meshes and 98 631 instances unchanged. (The
  commit message of bb14887 gives 3 154 430 / 221.6 k, taken before the last colour tweak.)
- Learnt: new furniture drawn from the harbour's shared `rng` shifts every random draw after
  it on the island (+248 instances and a ratchet moved on the first try); give additions
  their own `mulberry32` seed. The quay's paving stands 0.1 above the `quay` group's origin.
- Seen, left alone: the fish stalls stand 0.1 m above the paving and their blue crate is half
  sunk in it (fishStall's own offsets), too small to see at the game's zoom; the quay wall
  has no iron rings or ladder down to the water, a candidate for the next details run here.
  The third addition the routine allows was not used, to keep the run short.

## 2026-10-23 — week 43 (kind: details; sector: port) — scheduled run, not run

- `bun test` green at the start (26 pass); budget of the port: 220 544 triangles / 5 549
  objects (island 3 153 390 triangles, 584 meshes, 98 631 instances), unchanged.
- Stopped before the pictures: starting the `jardins` dev server from the Browser pane was
  declined again, and nothing was listening on port 8742, so the tour
  (`?tour=port&out=port-details&yaws=0,1&zoom=26`) could not be taken. No change was made
  without pictures.
- Second scheduled run in a row stopped at the server (see week 42): the automated runs
  cannot start it without someone approving the pane. This week's port details review is
  still to do, by hand or with the server approved for the scheduled run.

## 2026-10-16 — week 42 (kind: defects; sector: shore) — scheduled run, not run

- `bun test` green at the start (26 pass); budget of the shore: 521.3 k triangles / 17 932
  objects (island 3 153 390 triangles, 584 meshes, 98 631 instances), unchanged since the
  run of 2026-10-14.
- Stopped before the pictures: starting the `jardins` dev server from the Browser pane was
  declined, so no tour could be taken. As the routine says, no change was made without
  pictures.
- Nothing lost: this week's shore defects review was already run by hand on 2026-10-14
  (entry below). The items it left for a details review (rocks of the shallows reading as
  floating from high up) still stand.

## 2026-10-14 — week 42 (kind: defects; sector: shore)

- Run by hand on the Tuesday at the user's request (the Saturday run had been stopped at the
  server). Twenty-five pictures of the tour, eight close-ups and three retakes.
- Found: the first stop of the shore tour fifty metres off the map, a picture of sky; a
  street lamp on the planks of the lighthouse keeper's landing stage, the very fault fixed on
  the harbour piers on 2026-10-09, unseen because the lighthouse rock and the stage were never
  handed to the lint; a rock of the shallows standing through a block of the lighthouse's
  jetty (seen by the lint once the rock was inspected); the ivory towels under the blue
  parasols invisible on the white sand, only their shadows showing.
- Changed: 8615d92 (shore stops kept on the map, test/tour), 9f931e6 (no shallows rock within
  24 m of the lighthouse rock), 0eed247 (the lighthouse rock and the landing stage inspected
  by every work-zone rule; the lamp on the shore at the stage's root), 808dfe5 (towel colours
  kept apart from the sand, test/palette).
- Budget of the shore: 524.4 k triangles / 18 048 objects before, 521.3 k / 17 932 after;
  island 3 153 270 → 3 153 390 triangles, 588 → 584 meshes, 98 638 → 98 631 instances.
- Checked and found sound: the keeper's gozzo clears the jetty by 0.4 m (it only looked
  moored over it); the beach bar's deck stands on a stone plinth on the slope; the belvedere
  stair above the cove lands on a round terrace with a bench.
- Seen, left alone: the round cutaway hole on a roof in the shore-90 picture is the hidden
  avatar carried to the stop, a tour artefact, not a fault; the lamp at the stage's root is
  hidden by a maple from the sea side; the rocks in the shallows read as floating from high
  up, as their white swell is faint at that zoom, a matter for a details review.

## 2026-10-10 — week 41 (kind: walk; sector: mountain)

- The first attempt that morning stopped before any picture: starting the `jardins` server
  was declined (fd268f4). Run again by hand the same day at the user's request.
- Found: the flock standing on boulders and half inside them on the pasture beside the summit
  (8 of 9 sheep walk into a stone within two minutes); the stone stair up the back wall of the
  astronomers' house laid across five of its windows; the trail from the observatory ending
  two metres short of the station's blind back wall (no door, no window on that face).
- Changed: bd7ec2a (sheep keep to free ground, test/life), e836679 (back windows laid out
  clear of the stair, test/facade), 0735668 (a back door, steps and upstairs windows where the
  trail reaches the station, test/station).
- Budget of the mountain: 249.0 k triangles / 6 199 objects before, 248.7 k / 6 199 after;
  island 3 153 150 → 3 153 270 triangles, 588 meshes, 98 638 instances (unchanged).
- Pictures: the 40 of the tour plus about a dozen close-ups and retakes (pasture, back of the
  house, back of the station), a little over the budget.
- Seen, left alone: from the pasture the station's tile roof reads as a flat orange slab over
  the crest, which is the building seen from above, not a fault; the steps between the
  observatory's two terraces are steep (0.32 m up for 0.34 m along) but within the avatar's
  stride; sheep may still graze inside a maquis bush, which only boulders are marked against.
  The station's back door is on the railway sector's building but serves the mountain trail;
  the railway review should look at its yard.

## 2026-10-09 — the reviews widened (set up by hand)

- Added the `walk` kind (the island at the avatar's height), the `life` and `views` themes of
  the macro review, and the drawing budget: `tour/budget.js` gives each sector's triangles and
  objects, and test/budget holds the island under a ceiling (3.6 M triangles, 680 meshes,
  115 k instances; 3.15 M, 588 and 98.6 k today).
- Budget of the sectors today (triangles / objects within 25 m of their stops): port 220 k /
  5.5 k; lower village 642 k / 14.4 k; upper village 506 k / 16.0 k; hamlet 179 k / 5.7 k;
  agora 825 k / 28.5 k; railway 313 k / 9.5 k; mountain 249 k / 6.2 k; shore 524 k / 18.0 k.

## 2026-10-09 — set up by hand (kind: defects; sectors: port, lower and upper village)

- Found on the harbour, from the user's annotated screenshot: the left pier stopping short of
  its lantern and cat; a boat hauled up over a bollard; fish stalls facing the sea; hollow steps
  down to the piers and onto the mole; a street lamp on the planks.
- Found by the lint and the tour: the well square five metres above the lane through it; a
  stair whose flights met at a corner at different heights; furniture in the middle of lanes;
  a roof through a lane; 104 boulders and outcrops hanging over the slope.
- Changed: b25af66, 95e09e0, a9f0e21 (all fixed, each with its lint rule).
- Left for later: where a stair lands on a lane the two cuts into the hillside do not blend
  (28 edges off by more than half a metre, 2 axis points, 2 parts across a way: the ratchets
  in test/ground and test/clearance). The hamlet's upper flight is very steep (ratchet). The
  avatar cannot walk on the piers or the mole, so two benches there are out of reach.
