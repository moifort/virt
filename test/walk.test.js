// The island as the avatar walks it (player.js): tile by tile, never into the sea, never
// through a house, never up more than one terrace at a step. From where he starts, every lane,
// stair and square, every work zone and path, and every seat must be within his reach.
import { test } from 'bun:test';
import { HALF, PATHS, WATER_LEVEL, ZONES, expectAtMost, expectNone, groundAt, inSquare, isSolid, island, laneAt, lanePoint } from './world.js';

// The avatar's own rules, as player.js has them.
const TILE = 1.25;
const MAX_STEP = 2.6;
const START = { x: 2, z: 8 };
const SEAT_REACH = 2.6;

const N = Math.ceil(HALF / TILE) + 1;
const SIDE = 2 * N + 1;
const index = (i, j) => (i + N) * SIDE + (j + N);
const tileOf = (x, z) => [Math.round(x / TILE), Math.round(z / TILE)];

let grid = null;
/** Every tile of the island: whether it can be stood on, and whether it can be walked to from the start. */
function tiles() {
  if (grid) return grid;
  island();
  const walkable = new Uint8Array(SIDE * SIDE);
  const height = new Float32Array(SIDE * SIDE);
  for (let i = -N; i <= N; i++) {
    for (let j = -N; j <= N; j++) {
      const x = i * TILE;
      const z = j * TILE;
      const g = groundAt(x, z);
      height[index(i, j)] = g;
      walkable[index(i, j)] = g >= WATER_LEVEL - 0.2 && inSquare(x, z, 1) && !isSolid(x, z) ? 1 : 0;
    }
  }
  const reached = new Uint8Array(SIDE * SIDE);
  const [si, sj] = tileOf(START.x, START.z);
  const queue = [[si, sj]];
  reached[index(si, sj)] = 1;
  while (queue.length) {
    const [i, j] = queue.pop();
    const h = height[index(i, j)];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di;
      const nj = j + dj;
      if (ni < -N || ni > N || nj < -N || nj > N) continue;
      const k = index(ni, nj);
      if (reached[k] || !walkable[k] || Math.abs(height[k] - h) > MAX_STEP) continue;
      reached[k] = 1;
      queue.push([ni, nj]);
    }
  }
  grid = {
    walkable: (x, z) => walkable[index(...tileOf(x, z))] === 1,
    reached: (x, z) => reached[index(...tileOf(x, z))] === 1,
  };
  return grid;
}

const spot = (x, z) => `(${x.toFixed(1)}, ${z.toFixed(1)})`;

test('every lane, stair and quay can be walked from end to end', () => {
  const { plan } = island();
  const { walkable, reached } = tiles();
  const cut = [];
  for (const lane of plan.lanes) {
    const what = lane.stair ? 'stair' : lane.quay ? 'quay' : 'lane';
    for (let s = 0.6; s < lane.length - 0.6; s += 1) {
      const p = lanePoint(lane, s);
      if (!walkable(p.x, p.z)) cut.push(`${what} blocked at ${spot(p.x, p.z)}`);
      else if (!reached(p.x, p.z)) cut.push(`${what} out of reach at ${spot(p.x, p.z)}`);
    }
  }
  expectNone(cut, 'spots of the streets the avatar cannot walk');
});

test('every square can be crossed', () => {
  const { plan } = island();
  const { walkable, reached } = tiles();
  const cut = [];
  for (const pz of plan.piazzas) {
    const r = pz.r - 1.5;
    let open = 0;
    let all = 0;
    for (let dx = -r; dx <= r; dx += TILE) {
      for (let dz = -r; dz <= r; dz += TILE) {
        if (Math.hypot(dx, dz) > r) continue;
        all++;
        const x = pz.x + dx;
        const z = pz.z + dz;
        if (!walkable(x, z)) continue;
        open++;
        if (!reached(x, z)) cut.push(`square at ${spot(pz.x, pz.z)}: out of reach at ${spot(x, z)}`);
      }
    }
    if (open < all * 0.7) cut.push(`square at ${spot(pz.x, pz.z)}: only ${open} of ${all} tiles can be stood on`);
  }
  expectNone(cut, 'squares the avatar cannot cross');
});

test('every work zone and every path can be reached', () => {
  const { walkable, reached } = tiles();
  const cut = [];
  for (const zn of ZONES) {
    let open = 0;
    let lost = 0;
    for (let dx = -zn.r; dx <= zn.r; dx += TILE) {
      for (let dz = -zn.r; dz <= zn.r; dz += TILE) {
        if (Math.hypot(dx, dz) > zn.r || !walkable(zn.x + dx, zn.z + dz)) continue;
        open++;
        if (!reached(zn.x + dx, zn.z + dz)) lost++;
      }
    }
    if (!open) cut.push(`${zn.id}: nowhere to stand`);
    else if (lost) cut.push(`${zn.id}: ${lost} of its ${open} tiles out of reach`);
  }
  for (const [ax, az, bx, bz] of PATHS) {
    const len = Math.hypot(bx - ax, bz - az);
    for (let s = 0; s <= len; s += 1) {
      const x = ax + ((bx - ax) * s) / len;
      const z = az + ((bz - az) * s) / len;
      if (!walkable(x, z)) cut.push(`path from ${spot(ax, az)} blocked at ${spot(x, z)}`);
      else if (!reached(x, z)) cut.push(`path from ${spot(ax, az)} out of reach at ${spot(x, z)}`);
    }
  }
  expectNone(cut, 'places the avatar cannot reach');
});

// Known: the two benches at the end of the jetty. The avatar never sets foot on the decks of
// the harbour, which ride over the water, so he cannot get out to them. A ratchet until the
// decks can be walked.
const UNREACHED = 2;

test('every seat can be reached and sat on', () => {
  const { seats } = island();
  const { reached } = tiles();
  const lost = [];
  for (const seat of seats) {
    const { x, y, z } = seat.position;
    let ok = false;
    for (let dx = -SEAT_REACH; dx <= SEAT_REACH && !ok; dx += TILE / 2) {
      for (let dz = -SEAT_REACH; dz <= SEAT_REACH && !ok; dz += TILE / 2) {
        if (Math.hypot(dx, dz) >= SEAT_REACH) continue;
        if (reached(x + dx, z + dz) && Math.abs(groundAt(x + dx, z + dz) - y) < 3) ok = true;
      }
    }
    if (!ok) lost.push(`seat at ${spot(x, z)}, ${y.toFixed(1)} up`);
  }
  expectAtMost(lost, UNREACHED, 'seats the avatar cannot reach');
});

// A street lamp stands at the side of its lane; where a stair opens onto the lane, that side
// is the stair's mouth, and the lamp would stand in the way of whoever comes down it.
test('no street lamp stands in the mouth of a stair', () => {
  const { props, plan } = island();
  const stairs = plan.lanes.filter((lane) => lane.stair);
  const wrong = [];
  for (const lamp of props) {
    if (lamp.name !== 'street lamp') continue;
    const x = lamp.matrix.elements[12];
    const z = lamp.matrix.elements[14];
    for (const stair of stairs) {
      const { d, s } = laneAt(stair, x, z);
      if (d < stair.half + 0.25 && s > -0.6 && s < stair.length + 0.6) wrong.push(`${lamp.label} stands ${d.toFixed(2)} m from the axis of the stair at ${spot(x, z)}`);
    }
  }
  expectNone(wrong, 'street lamps in the way of a stair');
});

// A square lights itself: its own lanterns stand on its paving, by its edge. A lane's street
// lamp just outside it doubles them, and around a small square that makes a thicket of posts
// (six within a dozen metres of the well). The lanes keep their lamps a few metres off.
const SQUARE_LIT = 4;
test("no lane's street lamp crowds the lanterns of a square", () => {
  const { props, plan } = island();
  const wrong = [];
  for (const lamp of props) {
    if (lamp.name !== 'street lamp' || lamp.zone !== 'village') continue;
    const x = lamp.matrix.elements[12];
    const z = lamp.matrix.elements[14];
    for (const pz of plan.piazzas) {
      const out = Math.hypot(x - pz.x, z - pz.z) - pz.r;
      // Its own lanterns stand inside the edge of the paving; a lane passing far above or below
      // it is another street.
      if (Math.abs(lamp.box.min.y - pz.level) > 3) continue;
      if (out > -0.5 && out < SQUARE_LIT) wrong.push(`${lamp.label} stands ${out.toFixed(1)} m off the edge of the square at ${spot(pz.x, pz.z)}`);
    }
  }
  expectNone(wrong, 'lane lamps crowding a square');
});

// A door opens onto the way: nothing stands on its doorstep. A street lamp set down at the
// side of a lane where a house's door happens to be stood a hand in front of the door, between
// it and the street (on the hamlet's lower lane, week 49): the avatar walks past a door no one
// could open. A lamp keeps out of the space before a door, a stride deep and a hand to each
// side of its frame.
const DOORSTEP = 1.5;
test('no street lamp stands on a doorstep', () => {
  const { props, doors } = island();
  const wrong = [];
  for (const lamp of props) {
    if (lamp.name !== 'street lamp') continue;
    const x = lamp.matrix.elements[12];
    const z = lamp.matrix.elements[14];
    for (const door of doors) {
      if (Math.abs(lamp.box.min.y - door.y) > 1.5) continue;
      const out = (x - door.x) * door.nx + (z - door.z) * door.nz;
      const across = Math.abs((x - door.x) * -door.nz + (z - door.z) * door.nx);
      if (out > -0.2 && out < DOORSTEP && across < door.half + 0.35) wrong.push(`${lamp.label} stands ${out.toFixed(2)} m before the door at ${spot(door.x, door.z)}`);
    }
  }
  expectNone(wrong, 'street lamps on a doorstep');
});

// A footpath between the work areas is trodden earth (style.js paints it out to 1.5 m from its
// axis, a ragged third of a metre either way): nothing stands on its trodden middle. The
// agora's ring of standing stones was set every 40° with no look at where the paths leave the
// square, and two stood in them; the atelier's patch of sunflowers was sown across the path
// that comes to it (week 50). A path runs from the edge of one work area to the edge of the
// next: inside an area (the agora is an open square) it leads to the door or the furniture it
// was made for, and is left out.
const TRODDEN = 1.1;
test('nothing stands on the trodden middle of a footpath', () => {
  const { props } = island();
  const wrong = [];
  const ends = (x, z) => ZONES.some((zn) => Math.hypot(x - zn.x, z - zn.z) < zn.r);
  for (const prop of props) {
    const { box } = prop;
    if (box.max.y - box.min.y < 0.5) continue;
    const cx = (box.min.x + box.max.x) / 2;
    const cz = (box.min.z + box.max.z) / 2;
    // Hung from a branch or set on a roof: over the path, not on it.
    if (box.min.y > groundAt(cx, cz) + 0.6) continue;
    for (const [ax, az, bx, bz] of PATHS) {
      const len = Math.hypot(bx - ax, bz - az);
      let hit = false;
      for (let s = 0; s <= len && !hit; s += 0.25) {
        const x = ax + ((bx - ax) * s) / len;
        const z = az + ((bz - az) * s) / len;
        if (ends(x, z)) continue;
        const dx = Math.max(box.min.x - x, 0, x - box.max.x);
        const dz = Math.max(box.min.z - z, 0, z - box.max.z);
        hit = Math.hypot(dx, dz) < TRODDEN;
      }
      if (hit) {
        wrong.push(`${prop.label} stands on the path from ${spot(ax, az)} to ${spot(bx, bz)}`);
        break;
      }
    }
  }
  expectNone(wrong, 'things standing on a footpath');
});
