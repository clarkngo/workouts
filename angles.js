// Other camera angles. Poses are drawn flat in figure.js; here each joint also
// gets a depth, so the same pose can be seen from an angle, the front, or above.
//
// World axes: x and y as in the flat drawing (y down, floor at FLOOR), and z
// toward the viewer. The limb nearest the viewer gets positive z.
const FLOOR = 178;
const WIDTH = { hip: 7, shoulder: 12 };
const OTHER = "#8d99a6";
const CAMERAS = {
  angled: { yaw: 52, pitch: 18 },
  front: { yaw: 80, pitch: 8 },
  back: { yaw: -76, pitch: 12 },
  top: { yaw: 0, pitch: 66 },
};
const VIEW_NAMES = { side: "Side view", front: "Front view", back: "Back view", angled: "Angled view", top: "Top view" };

// While a scene is being built, the props in figure.js add solids to it
// instead of drawing themselves flat.
let scene = null;

// The flat drawing comes first. Standing moves also get the front, and moves
// on the floor get the view from above.
function viewsOf(keys) {
  if (keys[0].view === "front") return ["front", "angled"];
  const lean = keys.map((key) => (key.lie ? 90 : Math.abs(key.torso || 0)));
  const low = Math.min(...lean) > 30 && Math.max(...lean) > 55;
  return ["side", "angled", low ? "top" : blocked(keys[0]) ? "back" : "front"];
}

// A wall or cable post ahead of the body would hide it from the front.
function blocked(spec) {
  const { j, props } = buildScene(spec, 130);
  return props.some((it) => (it.soft || it.post) && (it.at[0][0] - j.hip[0]) * j.face > 20);
}

const flatView = (keys) => (keys[0].view === "front" ? "front" : "side");

// The same pose with the sides changed over. armsOnly keeps the feet put.
function swapped(spec, armsOnly) {
  const trade = (to, from) => (armsOnly && to && from
    ? { ...to, shoulder: from.shoulder, elbow: from.elbow, out: from.out }
    : from);
  return {
    ...spec,
    near: trade(spec.near, spec.far), far: trade(spec.far, spec.near),
    left: trade(spec.left, spec.right), right: trade(spec.right, spec.left),
    twist: -(spec.twist || 0),
  };
}

function mirrorMarks(marks) {
  const swap = { near: "far", far: "near", left: "right", right: "left" };
  return marks.map((mark) => ({ ...mark, on: mark.on.replace(/^\w+(?=\.)/, (side) => swap[side]) }));
}

// Joints at full size with the floor at FLOOR, each with its depth.
function solidJoints(spec, cx) {
  const j = scaleJoints(grounded(spec), cx, 0, 1, 130, FLOOR);
  const at = (p, z, dx = 0) => (p ? [p[0] + dx, p[1], z] : p);
  const limb = (parts, z, dx = 0) => {
    if (!parts) return parts;
    const out = {};
    for (const key of ["hip", "knee", "ankle", "toe"]) out[key] = at(parts[key], z * WIDTH.hip, dx);
    for (const key of ["shoulder", "elbow", "wrist"]) out[key] = at(parts[key], z * WIDTH.shoulder, dx);
    // Both hands hold one weight.
    if (spec.grip && out.wrist) out.wrist[2] *= 0.3;
    return out;
  };
  if (j.view === "front") {
    // Feet point at the viewer, not out to the sides as they are drawn flat.
    const feet = (parts) => ({ ...parts, toe: j.turn ? at(parts.ankle, 9) : [parts.ankle[0], parts.ankle[1] + 2, 12] });
    return { ...j, hip: at(j.hip, 0), shoulder: at(j.shoulder, 0), head: at(j.head, 0), left: feet(limb(j.left, 0)), right: feet(limb(j.right, 0)) };
  }
  // The flat view nudges the far limbs aside so they show; undo that.
  const nudge = (j.face || 1) * (spec.gap ?? 9);
  const side = spec.flip ? -1 : 1;
  const near = limb(j.near, side);
  // Some flat drawings leave out a far limb that the near one hides.
  const far = limb(j.far, -side, nudge);
  const twin = limb(j.near, -side);
  for (const [key, drawn] of [["hip knee ankle toe", j.drawFarLeg], ["shoulder elbow wrist", j.drawFarArm]]) {
    if (!drawn) for (const name of key.split(" ")) far[name] = twin[name];
  }
  const solid = { ...j, hip: at(j.hip, 0), shoulder: at(j.shoulder, 0), head: at(j.head, 0), near, far, flip: spec.flip };
  return spec.twist ? twistChest(solid, spec.twist) : solid;
}

// Turns the shoulders and arms about the spine.
function twistChest(j, deg) {
  const [c, s] = polar(deg, 1);
  const len = Math.hypot(j.shoulder[0] - j.hip[0], j.shoulder[1] - j.hip[1]);
  const [ux, uy] = [(j.shoulder[0] - j.hip[0]) / len, (j.shoulder[1] - j.hip[1]) / len];
  const turn = (p) => {
    const [x, y, z] = [p[0] - j.shoulder[0], p[1] - j.shoulder[1], p[2]];
    const up = x * ux + y * uy;
    const out = -x * uy + y * ux;
    const ahead = out * c - z * s;
    return [j.shoulder[0] + up * ux - ahead * uy, j.shoulder[1] + up * uy + ahead * ux, out * s + z * c];
  };
  const arm = (limb) => ({ ...limb, shoulder: turn(limb.shoulder), elbow: turn(limb.elbow), wrist: turn(limb.wrist) });
  return { ...j, near: arm(j.near), far: arm(j.far), twist: turn };
}

function camera(view, face) {
  const { yaw, pitch } = CAMERAS[view];
  const [cy, sy] = polar(yaw, 1);
  const [cp, sp] = polar(pitch, 1);
  const turn = (p) => {
    const x = p[0] - 130;
    const z = p[2] || 0;
    const near = x * face * sy + z * cy;
    const y = p[1] - FLOOR;
    return { x: x * cy - z * face * sy, y: y * cp + near * sp, d: near * cp - y * sp };
  };
  // Direction to the camera, for which faces of a solid can be seen.
  turn.toward = [face * sy * cp, -sp, cy * cp];
  return turn;
}

const rod = (a, b, wa, wb, color, edge) => ({ kind: "rod", at: [a, b], wa, wb, color, edge });
const ball = (p, r, color, edge) => ({ kind: "ball", at: [p], r, color, edge });
const slab = (x1, x2, y1, y2, z1, z2, color, line, soft) => ({
  kind: "slab", box: [x1, x2, y1, y2, z1, z2], color, line, soft,
  at: [x1, x2].flatMap((x) => [y1, y2].flatMap((y) => [[x, y, z1], [x, y, z2]])),
});
const sprite = (p, r, draw) => ({ kind: "sprite", at: [p], r, draw });

// A round solid lying along z, or along x.
function tube(x, y, r, from, to, color, line, along = "z") {
  const ring = (end) => Array.from({ length: 20 }, (_, i) => {
    const [c, s] = polar(i * 18, r);
    return along === "z" ? [x + c, y + s, end] : [end, y + s, c];
  });
  return { kind: "tube", rings: [ring(from), ring(to)], at: [...ring(from), ...ring(to)], color, line };
}

function bodySolids(j) {
  const out = [];
  const forward = j.view === "front" ? [0, 0, 1] : [j.face, 0, 0];
  const limb = (parts, color) => {
    if (!parts) return;
    const edge = color === LIMB ? EDGE : "#fff";
    if (parts.hip && parts.knee) {
      out.push(rod(parts.hip, parts.knee, 12, 9, color, edge), rod(parts.knee, parts.ankle, 9, 6, color, edge), rod(parts.ankle, parts.toe, 5.5, 4.5, color, edge));
    }
    if (parts.shoulder && parts.elbow) {
      const arm = color === LIMB ? ARM : color;
      out.push(rod(parts.shoulder, parts.elbow, 8, 6, arm, "#fff"), rod(parts.elbow, parts.wrist, 6, 5, arm, "#fff"));
    }
  };
  if (j.view === "front") {
    limb(j.left, LIMB);
    limb(j.right, LIMB);
  } else {
    limb(j.far, j.flip ? LIMB : OTHER);
    limb(j.near, j.flip ? OTHER : LIMB);
  }
  // The trunk is a flat shape from shoulder to shoulder and hip to hip.
  const across = (p, w) => (j.view === "front"
    ? [[p[0] - w, p[1], 0], [p[0] + w, p[1], 0]]
    : [[p[0], p[1], -w], [p[0], p[1], w]]);
  const steps = j.bend ? 6 : 1;
  const ribs = Array.from({ length: steps + 1 }, (_, i) => across(spinePoint(j, i / steps), 8.5 - (4 * i) / steps));
  if (j.twist) ribs[0] = ribs[0].map(j.twist);
  if (j.turn) ribs.splice(0, ribs.length, [j.shoulder, j.shoulder], [j.hip, j.hip]);
  out.push({ kind: "trunk", at: ribs.flat(), ribs, color: BODY });
  let nose = [0, 1, 2].map((i) => j.head[i] + forward[i] * 9);
  if (j.twist) nose = along3(nose, j.twist(nose), 0.7);
  out.push(rod(along3(j.shoulder, j.head, 0.2), along3(j.shoulder, j.head, 0.62), 7, 6.5, LIMB, "#fff"));
  out.push(ball(nose, 2.6, BODY), ball(j.head, BONE.head, BODY, "#fff"));
  return out;
}

function along3(a, b, t) {
  return [0, 1, 2].map((i) => (a[i] || 0) + ((b[i] || 0) - (a[i] || 0)) * t);
}

function markSolid(j, mark, color) {
  let [a, b] = markSegment(j, mark);
  const [side] = mark.on.split(".");
  const limb = mark.on.includes(".") ? j[side] : null;
  const hips = mark.on === "hip" && j.view !== "front" ? WIDTH.hip * (j.flip ? -1 : 1) : 0;
  const z = limb ? (/upper|fore/.test(mark.on) ? limb.shoulder : limb.hip)[2] : hips;
  a = [a[0], a[1], a[2] ?? z];
  b = [b[0], b[1], b[2] ?? z];
  return { kind: "muscle", at: [a, b], color: mark.tone === "deep" ? shade(color) : color, mark };
}

function buildScene(spec, cx) {
  const j = solidJoints(spec, cx);
  scene = [];
  try {
    spec.behind?.(j, spec.color, FLOOR);
    spec.front?.(j, spec.color, FLOOR);
    return { j, props: scene, body: bodySolids(j) };
  } finally {
    scene = null;
  }
}

// Every step of the move shares one size and place, so only the body moves.
function fitView(keys, view) {
  const cx = fitMotion(keys).cx;
  const turn = camera(view, keys[0].view === "front" ? 1 : keys[0].face ?? 1);
  const box = [Infinity, -Infinity, Infinity, -Infinity];
  const ground = [Infinity, -Infinity, Infinity, -Infinity];
  keys.forEach((key, i) => {
    for (const spec of [key, tween(key, keys[i + 1] || key, 0.5)]) {
      const { props, body } = buildScene(spec, cx);
      for (const solid of [...body, ...props]) {
        for (const p of solid.at) {
          const r = solid.kind === "ball" || solid.kind === "sprite" ? solid.r : 3;
          const q = turn(p);
          box[0] = Math.min(box[0], q.x - r);
          box[1] = Math.max(box[1], q.x + r);
          box[2] = Math.min(box[2], q.y - r);
          box[3] = Math.max(box[3], q.y + r);
          ground[0] = Math.min(ground[0], p[0]);
          ground[1] = Math.max(ground[1], p[0]);
          ground[2] = Math.min(ground[2], p[2] || 0);
          ground[3] = Math.max(ground[3], p[2] || 0);
        }
      }
    }
  });
  const floor = [[0, 2], [1, 2], [1, 3], [0, 3]].map(([x, z]) => [ground[x] + (x ? 14 : -14), FLOOR, ground[z] + (z === 3 ? 14 : -14)]);
  for (const q of floor.map(turn)) box[3] = Math.max(box[3], q.y);
  const s = Math.min(1.1, 236 / (box[1] - box[0]), 168 / (box[3] - box[2]));
  return { cx, turn, s, x: 130 - (s * (box[0] + box[1])) / 2, y: 190 - s * box[3], floor };
}

function figureFrom(spec, fit, both) {
  const { s, turn } = fit;
  const { j, props, body } = buildScene(spec, fit.cx);
  const place = (p) => {
    const q = turn(p);
    return [q.x * s + fit.x, q.y * s + fit.y];
  };
  const depth = (solid) => solid.at.reduce((sum, p) => sum + turn(p).d, 0) / solid.at.length;
  const poly = (points, color, line, more = "") => `<path d="${points.map((p, i) => `${i ? "L" : "M"}${n(p[0])} ${n(p[1])}`).join("")}Z" fill="${color}"${line ? ` stroke="${line}" stroke-width="${n(1.5 * s)}"` : ""} stroke-linejoin="round"${more}/>`;
  const draw = {
    rod: (it) => {
      const [a, b] = it.at.map(place);
      // A white rim keeps crossing limbs apart.
      return bone(a, b, it.wa * s, it.wb * s, it.color, it.edge) + disc(a, (it.wa / 2.1) * s, it.color) + disc(b, (it.wb / 2.1) * s, it.color);
    },
    ball: (it) => disc(place(it.at[0]), it.r * s, it.color, it.edge),
    sprite: (it) => it.draw(...place(it.at[0]), s),
    trunk: (it) => {
      const points = [...it.ribs.map((rib) => place(rib[0])), ...it.ribs.map((rib) => place(rib[1])).reverse()];
      return poly(points, it.color, null, ` stroke="${it.color}" stroke-width="${n(9.5 * s)}"`);
    },
    tube: (it) => {
      const [from, to] = it.rings;
      const front = turn(from[0]).d + turn(from[10]).d > turn(to[0]).d + turn(to[10]).d ? from : to;
      return poly(hull(it.at.map(place)), it.color, it.line) + poly(front.map(place), it.color, it.line);
    },
    slab: (it) => slabFaces(it, turn.toward).map(({ corners, dark }) => poly(corners.map(place), dark ? shade2(it.color, dark) : it.color, it.line, it.soft ? ` opacity="${it.soft}"` : "")).join(""),
    muscle: (it) => musclePatch(...it.at.map(place), it.color, s),
  };
  const muscles = (spec.marks || []).map((mark) => markSolid(j, mark, spec.color));
  const twins = both ? mirrorMarks((spec.marks || []).filter((mark) => mark.on.includes("."))).filter((mark) => j[mark.on.split(".")[0]]).map((mark) => markSolid(j, mark, spec.color)) : [];
  const slabs = props.filter((it) => it.kind === "slab");
  const solid = slabs.filter((it) => !it.soft);
  const hidden = (it) => solid.some((box) => it.at.every((p) => behindSlab(p, box.box, turn.toward)));
  const moving = [...body, ...props.filter((it) => it.kind !== "slab")].map((it) => ({ it, d: depth(it), back: hidden(it) }));
  moving.push(...[...muscles, ...twins].map((it) => ({ it, d: depth(it) + 9, back: false })));
  moving.sort((a, b) => a.d - b.d);
  slabs.sort((a, b) => depth(a) - depth(b));
  const show = (list) => list.map(({ it }) => draw[it.kind](it)).join("");
  return poly(fit.floor.map(place), "#f4f2ed")
    + slabs.filter((it) => it.soft).map(draw.slab).join("")
    + show(moving.filter((m) => m.back))
    + solid.map(draw.slab).join("")
    + show(moving.filter((m) => !m.back))
    + labelsFor(muscles.map((it) => ({ mark: it.mark, at: along(place(it.at[0]), place(it.at[1]), 0.5) })), solidSpots([...body, ...props], place, s));
}

// Points over everything drawn, each with its radius, for labels to avoid.
function solidSpots(solids, place, s) {
  const line = (a, b, r) => {
    const [p, q] = [place(a), place(b)];
    const steps = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 4));
    return Array.from({ length: steps + 1 }, (_, i) => [...along(p, q, i / steps), r * s]);
  };
  return solids.flatMap((it) => {
    if (it.kind === "rod") return line(...it.at, Math.max(it.wa, it.wb) / 2);
    if (it.kind === "trunk") return it.ribs.slice(1).flatMap((rib, i) => [0, 0.5, 1].flatMap((t) => line(along3(...it.ribs[i], t), along3(...rib, t), 6)));
    if (it.kind === "ball" || it.kind === "sprite") return [[...place(it.at[0]), it.r * s]];
    // Edges of a box or roller: a label may sit on a plain face.
    return it.soft ? [] : it.at.map((p) => [...place(p), 2 * s]);
  });
}

// Puts each label in the nearest clear spot, on the side its flat label uses
// when there is a choice, with a thin line back to the muscle if it is far.
function labelsFor(items, spots) {
  const taken = [];
  const gap = (box, [x, y, r]) => Math.hypot(Math.max(box[0] - x, 0, x - box[2]), Math.max(box[1] - y, 0, y - box[3])) - r;
  return items.map(({ mark, at }) => {
    const wide = mark.t.length * 5.9;
    const liked = DIR[mark.place] || DIR.tl;
    let best = null;
    for (let reach = 22; reach <= 100; reach += 6) {
      for (let turn = 0; turn < 360; turn += 15) {
        const [c, d] = polar(turn, reach);
        const x = at[0] + c + (c > 1 ? 0 : c < -1 ? -wide : -wide / 2);
        const y = at[1] + d;
        const box = [x, y - 9, x + wide, y + 3];
        if (box[0] < 4 || box[2] > 256 || box[1] < 4 || box[3] > 198) continue;
        const clash = spots.reduce((sum, spot) => sum + Math.max(0, 3 - gap(box, spot)), 0)
          + taken.reduce((sum, b) => sum + (box[0] < b[2] + 4 && box[2] > b[0] - 4 && box[1] < b[3] + 2 && box[3] > b[1] - 2 ? 200 : 0), 0);
        const agree = (c * liked[0] + d * liked[1]) / (reach * Math.hypot(...liked));
        const cost = clash * 12 + reach - agree * 14;
        if (!best || cost < best.cost) best = { cost, box, x, y };
      }
    }
    if (!best) return labelSvg(mark, at);
    taken.push(best.box);
    const near = [Math.min(Math.max(at[0], best.box[0] - 2), best.box[2] + 2), Math.min(Math.max(at[1], best.box[1]), best.box[3])];
    const far = Math.hypot(near[0] - at[0], near[1] - at[1]) > 20;
    return (far ? `<line x1="${n(at[0])}" y1="${n(at[1])}" x2="${n(near[0])}" y2="${n(near[1])}" stroke="#6d737c" stroke-width="0.8"/>` : "")
      + `<text x="${n(best.x)}" y="${n(best.y)}" fill="#6d737c" font-size="11" font-family="Archivo, Helvetica, sans-serif" font-weight="500">${mark.t}</text>`;
  }).join("");
}

// Darker for faces that catch less light.
function shade2(hex, by) {
  const value = parseInt(hex.slice(1), 16);
  return `#${[16, 8, 0].map((bit) => Math.round(((value >> bit) & 255) * (1 - by)).toString(16).padStart(2, "0")).join("")}`;
}

function slabFaces({ box: [x1, x2, y1, y2, z1, z2] }, [tx, , tz]) {
  const x = tx > 0 ? Math.max(x1, x2) : Math.min(x1, x2);
  const faces = [];
  if (Math.abs(tx) > 0.05) faces.push({ dark: 0.1, corners: [[x, y1, z1], [x, y1, z2], [x, y2, z2], [x, y2, z1]] });
  if (tz > 0.05) faces.push({ dark: 0.05, corners: [[x1, y1, z2], [x2, y1, z2], [x2, y2, z2], [x1, y2, z2]] });
  faces.push({ dark: 0, corners: [[x1, y1, z1], [x2, y1, z1], [x2, y1, z2], [x1, y1, z2]] });
  return faces;
}

// Is a point on the far side of a solid? Not if it is above its top, or past
// one of the faces turned to the camera.
function behindSlab(p, [x1, x2, y1, , z1, z2], [tx, , tz]) {
  if (p[1] < y1 + 1) return false;
  if (tx > 0.05 ? p[0] > x2 - 1 : tx < -0.05 && p[0] < x1 + 1) return false;
  return !(tz > 0.05 && (p[2] || 0) > z2 - 1) && (p[2] || 0) >= z1 - 30;
}

function hull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const out = [];
    for (const p of list) {
      while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop();
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
}

// Solids for each prop in figure.js, by the same arguments.
const SOLIDS = {
  disc: (p, r, color) => [ball([p[0], p[1], p[2] || 0], r, color)],
  roller: (x, y, r = 15) => [tube(x, y, r, -34, 34, "#f4f0e6", BODY)],
  medball: (x, y, r = 16, z = 0) => [sprite([x, y, z], r, (px, py, s) => medball(px, py, r * s))],
  kettlebell: (x, y, k = 1) => [sprite([x, y, 0], 22, (px, py, s) => kettlebell(px, py, k * s))],
  dumbbell(at, deg) {
    const color = "#2a3038";
    const [c, s] = polar(deg, 1);
    const p = (t) => [at[0] + c * t, at[1] + s * t, at[2] || 0];
    return [rod(p(-7), p(7), 3.6, 3.6, "#9aa3ab"), rod(p(-12), p(-8), 12, 12, color, "#fff"), rod(p(8), p(12), 12, 12, color, "#fff")];
  },
  plate(x, y, r, z = 0) {
    const p = (t) => [x, y, z + t];
    if (r < 12) return [rod(p(-7), p(7), 3.6, 3.6, "#9aa3ab"), rod(p(-12), p(-8), 12, 12, "#2a3038", "#fff"), rod(p(8), p(12), 12, 12, "#2a3038", "#fff")];
    return [rod(p(-46), p(46), 3.6, 3.6, "#9aa3ab"), tube(x, y, r, -46, -40, "#2a3038", "#4d565f"), tube(x, y, r, 40, 46, "#2a3038", "#4d565f")];
  },
  // A box between the viewer and the body is see-through.
  box: (x, top, floorY, w = 36, z = 0, deep = 26) => [slab(x - w / 2, x + w / 2, top, floorY, z - deep, z + deep, "#ece6da", "#b9b1a3", z > 1 ? 0.45 : 0)],
  wall: (x, floorY) => [slab(x - 5, x, 30, floorY, -42, 42, "#ece6da", "#b9b1a3", 0.45)],
  pad: (x, y, w, h, color) => [slab(x, x + w, y, y + h, -18, 18, color)],
  backdrop: (x, w, floorY) => [slab(x - w / 2, x + w / 2, 22, floorY, -16, -12, "#f1ece2", "#d9d2c5", 0.7)],
  longRoller: (x1, x2, floorY, r) => [tube(0, floorY - r, r, x1, x2, "#f4f0e6", BODY, "x")],
  sofa: (x, floorY) => [slab(x, x + 46, floorY - 46, floorY - 16, -40, 40, "#ece6da", "#b9b1a3")],
  pullBar(at, floorY) {
    const post = (z) => rod([at[0], at[1], z], [at[0], floorY, z], 5, 5, "#c5ced6");
    return [post(-44), post(44), rod([at[0], at[1], -44], [at[0], at[1], 44], 5, 5, "#8b949d")];
  },
  cableRig: (post, end, color) => cablePost(post[0] + 3, post[1], end, color, post[1] - 18),
  cableColumn: (x, y, floorY, hand, color, k, other) => cablePost(x, y, hand, color, 8, other),
  flatBench: (x1, x2, top, floorY) => [
    slab(x1, x2, top - 3.5, top + 3.5, -12, 12, "#8b949d", "#6b747d"),
    ...[x1 + 14, x2 - 14].map((x) => rod([x, top + 4, 0], [x, floorY, 0], 4, 4, "#c5ced6")),
  ],
  inclineBench(lo, hi, dir, floorY) {
    const pad = (a, b) => ({ kind: "trunk", at: [[...a, -8], [...a, 8], [...b, -8], [...b, 8]], ribs: [[[...a, -8], [...a, 8]], [[...b, -8], [...b, 8]]], color: "#8b949d", low: true });
    const flat = (p) => [p[0], p[1]];
    return [rod([lo[0] - dir * 26, floorY - 2, 0], [lo[0] + dir * 24, floorY - 2, 0], 4, 4, "#c5ced6"), rod([lo[0] + dir * 12, lo[1], 0], [lo[0] + dir * 12, floorY - 3, 0], 4, 4, "#c5ced6"),
      pad(flat(lo), [lo[0] + dir * 30, lo[1]]), pad(flat(lo), flat(hi))];
  },
  abMachine(hinge, bar, floorY, dir) {
    const x = Math.min(hinge[0], hinge[0] + dir * 52);
    const arm = (z) => rod([hinge[0], hinge[1], z], [bar[0], bar[1], z], 4, 4, "#6b747d");
    return [slab(x, x + 52, floorY - 10, floorY, -16, 16, "#3d444c"), arm(-20), arm(20), rod([bar[0], bar[1], -24], [bar[0], bar[1], 24], 12, 12, "#3d444c", "#fff"), ball([hinge[0], hinge[1], 20], 5, "#1e9bd7")];
  },
};

function cablePost(x, y, hand, color, top, other) {
  const rope = (end) => rod([x, y, 0], [end[0], end[1], end[2] || 0], 2, 2, color);
  return [{ ...rod([x, top, 0], [x, FLOOR, 0], 6, 6, "#d5dce3"), post: true }, ball([x, y, 0], 6, "#8b949d", "#7d8792"), rope(hand), ...(other ? [rope(other)] : [])];
}

// Called first by every prop: true when a scene took it.
function asSolid(name, args) {
  if (!scene) return false;
  scene.push(...SOLIDS[name](...args));
  return true;
}

// Moves that already show both sides, or whose feet are tied to one side.
const SHOWN_WHOLE = ["split-jump", "walking-lunge", "forward-walk", "hamstring-walkout", "lateral-bound"];

// One loop of a move: out and back, then the other side if it switches every rep.
function loopOf(built, exercise) {
  const { keys, marks } = built;
  const there = keys.map((spec, i) => ({ spec, marks: i === keys.length - 1 ? marks : [], hold: i === 0 ? HOLD_START : i === keys.length - 1 ? HOLD_FINISH : 0 }));
  const loop = [...there, ...there.slice(1, -1).reverse()];
  const { mode, label } = sidesOf(exercise);
  if (mode !== "swap" || SHOWN_WHOLE.includes(exercise.move || exercise.id)) return loop;
  const armsOnly = label.startsWith("Switch arms");
  return [...loop, ...loop.map((step) => ({ ...step, spec: swapped(step.spec, armsOnly), marks: mirrorMarks(step.marks) }))];
}

// The same loop done by the other side, for moves that do one side at a time.
function otherSide(loop) {
  const [{ spec: first }] = loop;
  if (first.view !== "front") return loop.map((step) => ({ ...step, spec: { ...step.spec, flip: true } }));
  if (first.turn || first.behind) return loop;
  return loop.map((step) => ({ ...step, spec: swapped(step.spec), marks: mirrorMarks(step.marks) }));
}

// Everything needed to draw a move from one angle.
function filmOf(exercise, color, look, other = false) {
  const built = exercise.build(color, exercise.marks);
  const { keys } = built;
  const views = viewsOf(keys);
  const view = views[look ?? (views[0] === "side" ? 1 : 0)] || views[0];
  const loop = other ? otherSide(loopOf(built, exercise)) : loopOf(built, exercise);
  const both = sidesOf(exercise).mode === "both";
  const flat = view === views[0];
  const fit = flat ? fitMotion(keys) : fitView(loop.map((step) => step.spec), view);
  const draw = flat
    ? (spec, marks) => figure({ ...spec, fit, marks })
    : (spec, marks) => figureFrom({ ...spec, marks }, fit, both);
  const last = loop[keys.length - 1];
  return {
    view, views, loop, draw,
    start: flat && !other ? built.start : draw(loop[0].spec, []),
    finish: flat && !other ? built.finish : draw(last.spec, last.marks),
  };
}

function angleHtml(exercise, view) {
  return `<button type="button" class="angle" data-angle="${exercise.id}" aria-label="${VIEW_NAMES[view]} of ${esc(exercise.name)}. Change angle">${VIEW_NAMES[view]}</button>`;
}
