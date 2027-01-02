// One stick figure, posed by joint angles.
// Lengths never change, so a new exercise is only a few degrees.
//
// Side view, face 1 looks right and face -1 looks left.
//   torso:  0 stands up. Positive leans toward the face.
//   hip:     0 hangs down. Positive swings the thigh forward.
//   knee:    0 is straight. Positive bends the shin back.
//   shoulder: 0 hangs down. Positive swings the arm forward.
//   elbow:   0 is straight. Positive bends the hand forward.
//   foot:    0 is flat. Positive points the toes down.
//   bend:    0 is a flat back. Positive rounds it, negative arches it.
//   nod:     0 is in line with the torso. Positive tips the head forward.
//
// Front view uses abd (knee out), knee, out (arm away from the body), and elbow.

const BODY = "#1f242b";
const LIMB = "#4a5560";
const ARM = "#6a7682";
const FAR = "#a3aeb8";
const EDGE = "#1a1e24";

const BONE = {
  torso: 48,
  neck: 18,
  head: 9,
  upper: 28,
  fore: 25,
  thigh: 36,
  shin: 33,
  foot: 15,
};

const W = {
  torso: 18,
  neck: 11,
  arm: 12,
  leg: 15,
  foot: 8,
  muscle: 7,
};

function n(value) {
  return (Math.round(value * 10) / 10).toString();
}

function polar(deg, len) {
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r) * len, Math.sin(r) * len];
}

function add(a, b) {
  return [a[0] + b[0], a[1] + b[1]];
}

function along(a, b, t) {
  const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  // Keep the depth when there is one, for the other camera angles.
  return a.length > 2 ? [...p, a[2] + ((b[2] || 0) - a[2]) * t] : p;
}

function shade(hex) {
  const value = parseInt(hex.slice(1), 16);
  const scale = (channel) => Math.max(0, Math.min(255, Math.round(channel * 0.78)));
  const r = scale((value >> 16) & 255);
  const g = scale((value >> 8) & 255);
  const b = scale(value & 255);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

function limbSide(hip, shoulder, ang, face) {
  const pose = ang || {};
  const thighDir = 90 - face * (pose.hip || 0);
  const knee = add(hip, polar(thighDir, BONE.thigh));
  const shinDir = thighDir + face * (pose.knee || 0);
  const ankle = add(knee, polar(shinDir, BONE.shin));
  const footDir = face === 1 ? (pose.foot || 0) : 180 - (pose.foot || 0);
  const toe = add(ankle, polar(footDir, BONE.foot));
  const upperDir = 90 - face * (pose.shoulder || 0);
  const elbow = add(shoulder, polar(upperDir, BONE.upper));
  const foreDir = upperDir - face * (pose.elbow || 0);
  const wrist = add(elbow, polar(foreDir, BONE.fore));
  return { hip, knee, ankle, toe, shoulder, elbow, wrist };
}

function limbFront(hip, shoulder, ang, side, stance) {
  const pose = ang || {};
  const hipJ = [hip[0] + side * stance, hip[1]];
  const shoulderJ = [shoulder[0] + side * (stance * 0.7 + 8), shoulder[1]];
  const thighDir = 90 - side * (pose.abd || 0);
  const knee = add(hipJ, polar(thighDir, BONE.thigh));
  const shinDir = thighDir + side * (pose.knee || 0);
  const ankle = add(knee, polar(shinDir, BONE.shin));
  const footDir = side === 1 ? (pose.foot || 0) : 180 - (pose.foot || 0);
  const toe = add(ankle, polar(footDir, BONE.foot));
  const upperDir = 90 - side * (pose.out || 0);
  const elbow = add(shoulderJ, polar(upperDir, BONE.upper));
  const foreDir = upperDir + side * (pose.elbow || 0);
  const wrist = add(elbow, polar(foreDir, BONE.fore));
  return { hip: hipJ, knee, ankle, toe, shoulder: shoulderJ, elbow, wrist };
}

function collectPoints(joints) {
  const pts = [joints.hip, joints.shoulder, joints.head, [joints.head[0], joints.head[1] - BONE.head]];
  for (const limb of [joints.far, joints.near, joints.left, joints.right]) {
    if (!limb) continue;
    for (const key of ["hip", "knee", "ankle", "toe", "shoulder", "elbow", "wrist"]) {
      if (limb[key]) pts.push(limb[key]);
    }
  }
  return pts;
}

function translate(joints, dx, dy) {
  const move = (p) => (p ? [p[0] + dx, p[1] + dy] : p);
  const moveLimb = (limb) => {
    if (!limb) return limb;
    return {
      hip: move(limb.hip),
      knee: move(limb.knee),
      ankle: move(limb.ankle),
      toe: move(limb.toe),
      shoulder: move(limb.shoulder),
      elbow: move(limb.elbow),
      wrist: move(limb.wrist),
    };
  };
  return {
    ...joints,
    hip: move(joints.hip),
    shoulder: move(joints.shoulder),
    head: move(joints.head),
    far: moveLimb(joints.far),
    near: moveLimb(joints.near),
    left: moveLimb(joints.left),
    right: moveLimb(joints.right),
  };
}

function bounds(joints) {
  const pts = collectPoints(joints);
  return pts.reduce((box, p) => ({
    minX: Math.min(box.minX, p[0]),
    maxX: Math.max(box.maxX, p[0]),
    minY: Math.min(box.minY, p[1]),
    maxY: Math.max(box.maxY, p[1]),
  }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
}

function scaleJoints(joints, cx, cy, s, tx, ty) {
  const move = (p) => (p ? [(p[0] - cx) * s + tx, (p[1] - cy) * s + ty] : p);
  const moveLimb = (limb) => {
    if (!limb) return limb;
    return {
      hip: move(limb.hip),
      knee: move(limb.knee),
      ankle: move(limb.ankle),
      toe: move(limb.toe),
      shoulder: move(limb.shoulder),
      elbow: move(limb.elbow),
      wrist: move(limb.wrist),
    };
  };
  return {
    ...joints,
    scale: (joints.scale || 1) * s,
    hip: move(joints.hip),
    shoulder: move(joints.shoulder),
    head: move(joints.head),
    far: moveLimb(joints.far),
    near: moveLimb(joints.near),
    left: moveLimb(joints.left),
    right: moveLimb(joints.right),
  };
}

// Spin the whole body about the hip, so a front view can lie on its side.
function turnJoints(joints, deg) {
  if (!deg) return joints;
  const [cx, cy] = joints.hip;
  const [c, s] = polar(deg, 1);
  const move = (p) => (p ? [cx + (p[0] - cx) * c - (p[1] - cy) * s, cy + (p[0] - cx) * s + (p[1] - cy) * c] : p);
  const moveLimb = (limb) => {
    if (!limb) return limb;
    return {
      hip: move(limb.hip),
      knee: move(limb.knee),
      ankle: move(limb.ankle),
      toe: move(limb.toe),
      shoulder: move(limb.shoulder),
      elbow: move(limb.elbow),
      wrist: move(limb.wrist),
    };
  };
  return {
    ...joints,
    turn: deg,
    hip: move(joints.hip),
    shoulder: move(joints.shoulder),
    head: move(joints.head),
    far: moveLimb(joints.far),
    near: moveLimb(joints.near),
    left: moveLimb(joints.left),
    right: moveLimb(joints.right),
  };
}

function frame(joints, spec) {
  const box = { l: 58, t: 30, r: 202, b: spec.float ? 158 : 172 };
  const b = bounds(joints);
  const w = Math.max(b.maxX - b.minX, 1);
  const h = Math.max(b.maxY - b.minY, 1);
  const s = Math.min(1, (box.r - box.l) / w, (box.b - box.t) / h);
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;
  return scaleJoints(joints, cx, cy, s, (box.l + box.r) / 2, (box.t + box.b) / 2);
}

function solve(spec) {
  return frame(solveRaw(spec), spec);
}

function solveRaw(spec) {
  if (spec.view === "front") return turnJoints(solveFront(spec), spec.turn);
  const face = spec.face ?? 1;
  const hip = spec.hip.slice();
  const torsoDir = -90 + face * (spec.torso || 0);
  const shoulder = add(hip, polar(torsoDir, BONE.torso));
  const head = add(shoulder, polar(torsoDir + face * (spec.nod || 0), BONE.neck + BONE.head));
  const gap = spec.gap ?? 9;
  const farHip = [hip[0] - face * gap, hip[1] + 1];
  const farShoulder = [shoulder[0] - face * gap, shoulder[1]];
  const far = limbSide(farHip, farShoulder, spec.far || {}, face);
  if (spec.farLeg === false) far.hip = far.knee = far.ankle = far.toe = null;
  if (spec.farArm === false) far.shoulder = far.elbow = far.wrist = null;
  return {
    view: "side",
    face,
    bend: spec.bend || 0,
    hip,
    shoulder,
    head,
    far,
    near: limbSide(hip, shoulder, spec.near || {}, face),
    drawFarLeg: spec.farLeg !== false,
    drawFarArm: spec.farArm !== false,
  };
}

function solveFront(spec) {
  const hip = spec.hip.slice();
  const shoulder = [hip[0], hip[1] - BONE.torso];
  const head = [shoulder[0], shoulder[1] - BONE.neck - BONE.head];
  const stance = spec.stance ?? 14;
  return {
    view: "front",
    face: 1,
    hip,
    shoulder,
    head,
    left: limbFront(hip, shoulder, spec.left, -1, stance),
    right: limbFront(hip, shoulder, spec.right, 1, stance),
  };
}

// A point on the spine, t from shoulder to hip, following a rounded back.
function spinePoint(joints, t) {
  const [x, y] = along(joints.shoulder, joints.hip, t);
  const dx = joints.hip[0] - joints.shoulder[0];
  const dy = joints.hip[1] - joints.shoulder[1];
  const len = Math.hypot(dx, dy) || 1;
  const out = 4 * t * (1 - t) * (joints.bend || 0) * (joints.scale || 1) * (joints.face || 1);
  return [x - (dy / len) * out, y + (dx / len) * out];
}

function markSegment(joints, mark) {
  const on = mark.on;
  const tip = (from, dx, dy) => {
    const [c, s] = polar(joints.turn || 0, 1);
    return [from[0] + dx * c - dy * s, from[1] + dx * s + dy * c];
  };
  if (on === "hip") {
    const face = joints.face || 1;
    return [joints.hip, tip(joints.hip, -face * 14, -6)];
  }
  if (on === "abs") return [spinePoint(joints, 0.5), spinePoint(joints, 0.9)];
  if (on === "chest") return [spinePoint(joints, 0.12), spinePoint(joints, 0.48)];
  const [side, bone] = on.split(".");
  const limb = joints[side];
  if (bone === "hip") {
    const outward = side === "left" ? -1 : side === "right" ? 1 : -(joints.face || 1);
    return [limb.hip, tip(limb.hip, outward * 13, -5)];
  }
  const ends = {
    thigh: ["hip", "knee"],
    shin: ["knee", "ankle"],
    upper: ["shoulder", "elbow"],
    fore: ["elbow", "wrist"],
  }[bone];
  return [along(limb[ends[0]], limb[ends[1]], 0.24), along(limb[ends[0]], limb[ends[1]], 0.76)];
}

const DIR = {
  top: [0.1, -1.1],
  tl: [-1, -0.75],
  tr: [1, -0.75],
  ml: [-1, 0.1],
  mr: [1, 0.1],
  bl: [-0.9, 0.7],
  br: [0.9, 0.7],
};

function labelSvg(mark, target) {
  const dir = DIR[mark.place] || DIR.tl;
  const textWidth = Math.min(86, mark.t.length * 5.5);
  let x = target[0] + dir[0] * 26;
  let y = target[1] + dir[1] * 20;
  const anchor = dir[0] >= 0 ? "start" : "end";
  if (anchor === "start") x = Math.min(Math.max(8, x), 252 - textWidth);
  else x = Math.max(Math.min(252, x), 8 + textWidth);
  y = Math.max(14, Math.min(158, y));
  return `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="#8b939e" font-size="11" font-family="Archivo, Helvetica, sans-serif" font-weight="500">${mark.t}</text>`;
}

function musclePatch(a, b, color, scale) {
  const mid = along(a, b, 0.5);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const rx = Math.max(9, len * 0.46) * scale;
  const ry = W.muscle * 0.72 * scale;
  return `<ellipse cx="${n(mid[0])}" cy="${n(mid[1])}" rx="${n(rx)}" ry="${n(ry)}" fill="${color}" transform="rotate(${n(ang)} ${n(mid[0])} ${n(mid[1])})"/>`;
}

function floorLine(y) {
  return `<line x1="34" y1="${y}" x2="226" y2="${y}" stroke="#e4e0da" stroke-width="1.6" stroke-linecap="round"/>`;
}

function shadow(x, y) {
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="24" ry="4" fill="#000" opacity="0.08"/>`;
}

function roller(x, y, r = 15) {
  if (asSolid("roller", arguments)) return "";
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#f4f0e6" stroke="${BODY}" stroke-width="2.4"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.38)}" fill="none" stroke="${BODY}" stroke-width="1.6"/>`;
}

function medball(x, y, r = 16) {
  if (asSolid("medball", arguments)) return "";
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#c44732"/><path d="M${n(x)} ${n(y - r + 1)} Q${n(x + r * 0.55)} ${n(y)} ${n(x)} ${n(y + r - 1)}" fill="none" stroke="#8e2f1d" stroke-width="1.5"/><path d="M${n(x - r + 1)} ${n(y)} Q${n(x)} ${n(y - r * 0.32)} ${n(x + r - 1)} ${n(y)}" fill="none" stroke="#8e2f1d" stroke-width="1.3"/><path d="M${n(x - r + 1)} ${n(y)} Q${n(x)} ${n(y + r * 0.32)} ${n(x + r - 1)} ${n(y)}" fill="none" stroke="#8e2f1d" stroke-width="1.3"/>`;
}

function kettlebell(x, y, s = 1) {
  if (asSolid("kettlebell", arguments)) return "";
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path d="M-9 8 C-9 -6 9 -6 9 8" fill="none" stroke="#2a3038" stroke-width="3.3" stroke-linecap="round"/><path d="M-9 8 H9" stroke="#2a3038" stroke-width="3.2" stroke-linecap="round"/><circle cx="0" cy="20" r="13" fill="#2a3038"/><path d="M-4 18 Q0 13 4 18" fill="none" stroke="#9aa3ab" stroke-width="1.4"/></g>`;
}

// A dumbbell seen from the side, its handle turned deg from level.
function dumbbell(at, deg, s = 1, color = "#2a3038") {
  if (asSolid("dumbbell", arguments)) return "";
  const head = (x) => `<rect x="${x}" y="-7" width="7" height="14" rx="2" fill="${color}"/>`;
  return `<g transform="translate(${n(at[0])} ${n(at[1])}) rotate(${n(deg)}) scale(${n(s * 100) / 100})"><rect x="-7" y="-1.8" width="14" height="3.6" fill="#9aa3ab"/>${head(-13)}${head(6)}</g>`;
}

// A plyo box or bench, from its top down to the floor.
function box(x, top, floorY, w = 36) {
  if (asSolid("box", arguments)) return "";
  return `<rect x="${n(x - w / 2)}" y="${n(top)}" width="${n(w)}" height="${n(Math.max(floorY - top, 4))}" rx="2.5" fill="#ece6da" stroke="#b9b1a3" stroke-width="1.6"/><line x1="${n(x - w / 2 + 4)}" y1="${n(top + 5)}" x2="${n(x + w / 2 - 4)}" y2="${n(top + 5)}" stroke="#d6cebf" stroke-width="1.2"/>`;
}

// A folding ab machine from the side: a low padded base, and a sprung arm with
// a foam bar that turns on the hinge. dir is the way the base runs from it.
function abMachine(hinge, bar, floorY, dir, s = 1) {
  if (asSolid("abMachine", arguments)) return "";
  const x = Math.min(hinge[0], hinge[0] + dir * 52 * s);
  const mid = [(hinge[0] + bar[0]) / 2 + dir * 5 * s, (hinge[1] + bar[1]) / 2 + 7 * s];
  return `<rect x="${n(x)}" y="${n(floorY - 6 * s)}" width="${n(52 * s)}" height="${n(5 * s)}" rx="2" fill="#8b949d"/><rect x="${n(x + 4 * s)}" y="${n(floorY - 10 * s)}" width="${n(44 * s)}" height="${n(5 * s)}" rx="2" fill="#2a3038"/><path d="M${n(hinge[0])} ${n(hinge[1])} Q${n(mid[0])} ${n(mid[1])} ${n(bar[0])} ${n(bar[1])}" fill="none" stroke="#6b747d" stroke-width="${n(4 * s)}" stroke-linecap="round"/><circle cx="${n(hinge[0])}" cy="${n(hinge[1])}" r="${n(5 * s)}" fill="#1e9bd7"/><circle cx="${n(bar[0])}" cy="${n(bar[1])}" r="${n(7 * s)}" fill="#3d444c" stroke="${BODY}" stroke-width="1.4"/><circle cx="${n(bar[0])}" cy="${n(bar[1])}" r="${n(2 * s)}" fill="#1e9bd7"/>`;
}

// A loaded barbell seen end-on: the plate, with the bar at its hub.
function plate(x, y, r) {
  if (asSolid("plate", arguments)) return "";
  return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="#2a3038"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(r * 0.72)}" fill="none" stroke="#4d565f" stroke-width="1.4"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(2.5, r * 0.16))}" fill="#9aa3ab"/>`;
}

// A wall the figure leans on; x is its face.
function wall(x, floorY) {
  if (asSolid("wall", arguments)) return "";
  return `<rect x="${n(x - 14)}" y="22" width="14" height="${n(floorY - 22)}" fill="#ece6da"/><line x1="${n(x)}" y1="22" x2="${n(x)}" y2="${n(floorY)}" stroke="#b9b1a3" stroke-width="1.6"/>`;
}

// A bar seen end-on, held up by one upright that stands on the floor.
function pullBar(at, floorY, postX, s = 1) {
  if (asSolid("pullBar", arguments)) return "";
  const top = at[1] - 12 * s;
  return `<rect x="${n(postX - 3)}" y="${n(top - 3)}" width="6" height="${n(floorY - top + 3)}" rx="2" fill="#d5dce3"/><rect x="${n(postX - 8)}" y="${n(floorY - 3)}" width="16" height="4" rx="1" fill="#c5ced6"/><path d="M${n(postX)} ${n(top)} L${n(at[0])} ${n(top)} L${n(at[0])} ${n(at[1])}" fill="none" stroke="#c5ced6" stroke-width="3" stroke-linejoin="round"/><circle cx="${n(at[0])}" cy="${n(at[1])}" r="${n(4.6 * s)}" fill="#8b949d" stroke="#4d565f" stroke-width="1.6"/>`;
}

function cableRig(post, end, color) {
  if (asSolid("cableRig", arguments)) return "";
  const x = post[0];
  const y = post[1];
  const bottom = Math.min(Math.max(y, end[1]) + 8, 184);
  const top = y - 18;
  return `<rect x="${n(x)}" y="${n(top)}" width="6" height="${n(bottom - top)}" rx="2" fill="#d5dce3"/><rect x="${n(x - 5)}" y="${n(bottom - 3)}" width="16" height="4" rx="1" fill="#c5ced6"/><circle cx="${n(x + 3)}" cy="${n(y)}" r="5.5" fill="#f7f8f6" stroke="#7d8792" stroke-width="2"/><line x1="${n(x + 9)}" y1="${n(y)}" x2="${n(end[0])}" y2="${n(end[1])}" stroke="${color}" stroke-width="2.3"/><circle cx="${n(end[0])}" cy="${n(end[1])}" r="4.6" fill="none" stroke="${color}" stroke-width="2.2"/>`;
}

// An adjustable bench: the back pad runs from lo to hi, the seat goes dir from lo.
function inclineBench(lo, hi, dir, floorY, s = 1) {
  if (asSolid("inclineBench", arguments)) return "";
  const line = (a, b, w, color) => `<line x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}" stroke="${color}" stroke-width="${n(w * s)}" stroke-linecap="round"/>`;
  const seat = [lo[0] + dir * 30 * s, lo[1]];
  const foot = [lo[0] - dir * 26 * s, floorY - 2 * s];
  const toe = [lo[0] + dir * 24 * s, floorY - 2 * s];
  return line(foot, toe, 4, "#c5ced6") + line([lo[0] + dir * 12 * s, lo[1]], [lo[0] + dir * 12 * s, floorY - 3 * s], 4, "#c5ced6")
    + line(along(lo, hi, 0.55), [foot[0] + dir * 6 * s, foot[1]], 3, "#c5ced6") + line(lo, seat, 7, "#8b949d") + line(lo, hi, 7, "#8b949d");
}

// A flat bench from the side, its pad running from x1 to x2.
function flatBench(x1, x2, top, floorY, s = 1) {
  if (asSolid("flatBench", arguments)) return "";
  const leg = (x) => `<path d="M${n(x)} ${n(top)} V${n(floorY - 3 * s)} M${n(x - 9 * s)} ${n(floorY - 2 * s)} H${n(x + 9 * s)}" stroke="#c5ced6" stroke-width="${n(4 * s)}" stroke-linecap="round"/>`;
  return leg(x1 + 14 * s) + leg(x2 - 14 * s) + `<rect x="${n(x1)}" y="${n(top - 3.5 * s)}" width="${n(x2 - x1)}" height="${n(7 * s)}" rx="${n(3 * s)}" fill="#8b949d"/>`;
}

// One column of a cable machine: its pulley slides to y, and the cable runs to the hand.
function cableColumn(x, y, floorY, hand, color, s = 1) {
  if (asSolid("cableColumn", arguments)) return "";
  const top = Math.max(4, floorY - 174 * s);
  y = Math.max(y, top + 9);
  return `<rect x="${n(x - 3)}" y="${n(top)}" width="6" height="${n(floorY - top)}" rx="2" fill="#d5dce3"/><rect x="${n(x - 10)}" y="${n(floorY - 4)}" width="20" height="4" rx="1" fill="#c5ced6"/><rect x="${n(x - 5)}" y="${n(y - 7)}" width="10" height="14" rx="2" fill="#8b949d"/><line x1="${n(x)}" y1="${n(y)}" x2="${n(hand[0])}" y2="${n(hand[1])}" stroke="${color}" stroke-width="2"/><circle cx="${n(x)}" cy="${n(y)}" r="5" fill="#f7f8f6" stroke="#7d8792" stroke-width="2"/>`;
}

function bone(a, b, wa, wb, color, edge = null) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const p = [
    [a[0] + px * wa / 2, a[1] + py * wa / 2],
    [b[0] + px * wb / 2, b[1] + py * wb / 2],
    [b[0] - px * wb / 2, b[1] - py * wb / 2],
    [a[0] - px * wa / 2, a[1] - py * wa / 2],
  ];
  const stroke = edge ? ` stroke="${edge}" stroke-width="${edge === "#fff" ? 2.2 : 1.4}" stroke-linejoin="round"` : "";
  return `<path d="${p.map((pt, i) => `${i ? "L" : "M"}${n(pt[0])} ${n(pt[1])}`).join("")}Z" fill="${color}"${stroke}/>`;
}

function disc(p, r, color, edge = null) {
  if (asSolid("disc", arguments)) return "";
  const stroke = edge ? ` stroke="${edge}" stroke-width="1.4"` : "";
  return `<circle cx="${n(p[0])}" cy="${n(p[1])}" r="${n(r)}" fill="${color}"${stroke}/>`;
}

function filledLimb(limb, s, color, part = "both", face = 1) {
  if (!limb) return "";
  const edge = color === FAR ? null : color === ARM ? "#fff" : EDGE;
  const parts = [];
  if (part !== "arm" && limb.hip && limb.knee && limb.ankle) {
    const hipW = 12.5 * s;
    const kneeW = 9 * s;
    const ankleW = 5.8 * s;
    const toeW = 3.6 * s;
    parts.push(bone(limb.hip, limb.knee, hipW, kneeW, color, edge));
    parts.push(bone(limb.knee, limb.ankle, kneeW, ankleW, color, edge));
    if (limb.toe) parts.push(bone(limb.ankle, limb.toe, ankleW * 0.85, toeW, color, edge));
    parts.push(disc(limb.hip, hipW / 2.4, color));
    parts.push(disc(limb.knee, kneeW / 2.3, color));
    parts.push(disc(limb.ankle, ankleW / 2.1, color));
    if (limb.toe) parts.push(disc(limb.toe, toeW / 2 + 0.2, color));
  }
  if (part !== "leg" && limb.shoulder && limb.elbow && limb.wrist) {
    const sh = limb.shoulder;
    const el = limb.elbow;
    const wr = limb.wrist;
    const shW = 7.2 * s;
    const elW = 5.6 * s;
    const wrW = 4.4 * s;
    parts.push(bone(sh, el, shW, elW, color, edge));
    parts.push(bone(el, wr, elW, wrW, color, edge));
    parts.push(disc(sh, shW / 2.5, color));
    parts.push(disc(el, elW / 2.3, color));
    parts.push(disc(wr, wrW / 2 + 0.2, color));
  }
  return parts.join("");
}

function filledTorso(joints, color) {
  const s = joints.scale || 1;
  const shR = 4.2 * s;
  const headR = BONE.head * s;
  const span = Math.hypot(joints.head[0] - joints.shoulder[0], joints.head[1] - joints.shoulder[1]) || 1;
  const neckBase = along(joints.shoulder, joints.head, (shR + 1.5) / span);
  const neckTop = along(joints.shoulder, joints.head, 1 - (headR + 1.5) / span);
  const steps = joints.bend ? 8 : 1;
  const spine = Array.from({ length: steps }, (_, i) => {
    const a = i / steps;
    const b = (i + 1) / steps;
    return bone(spinePoint(joints, a), spinePoint(joints, b), (12 - 1.5 * a) * s, (12 - 1.5 * b) * s, color)
      + (b < 1 ? disc(spinePoint(joints, b), (6 - 0.75 * b) * s, color) : "");
  });
  return [
    ...spine,
    disc(joints.hip, 5.2 * s, color),
    disc(joints.shoulder, shR, color),
    bone(neckBase, neckTop, 8 * s, 6.5 * s, LIMB, "#fff"),
    disc(joints.head, headR, color, EDGE),
  ].join("");
}

function drawBody(joints) {
  const s = joints.scale || 1;
  const face = joints.face || 1;
  const parts = [];
  if (joints.view === "front") {
    parts.push(filledLimb(joints.left, s, LIMB, "leg", -1));
    parts.push(filledLimb(joints.right, s, LIMB, "leg", 1));
    parts.push(filledTorso(joints, BODY));
    parts.push(filledLimb(joints.left, s, ARM, "arm", -1));
    parts.push(filledLimb(joints.right, s, ARM, "arm", 1));
  } else {
    if (joints.drawFarLeg) parts.push(filledLimb(joints.far, s, FAR, "leg", face));
    if (joints.drawFarArm) parts.push(filledLimb(joints.far, s, FAR, "arm", face));
    parts.push(filledLimb(joints.near, s, LIMB, "leg", face));
    parts.push(filledTorso(joints, BODY));
    parts.push(filledLimb(joints.near, s, ARM, "arm", face));
  }
  return parts.join("");
}

function soleOf(joints, spec) {
  const limbs = [joints.near, joints.drawFarLeg === false ? null : joints.far, joints.left, joints.right].filter((limb) => limb && limb.ankle);
  // Feet up on a box or legs on a roller: the hands are on the floor.
  if (spec.ground === "hands") {
    const arms = [joints.near, joints.drawFarArm === false ? null : joints.far, joints.left, joints.right].filter((limb) => limb && limb.wrist);
    return Math.max(...arms.map((limb) => limb.wrist[1]));
  }
  // Sitting on something: the floor sits a fixed drop below the hips.
  if (spec.ground === "hip") return joints.hip[1] + spec.drop * (joints.scale || 1);
  // Hanging from a bar: the floor sits a fixed drop below the hands.
  if (spec.ground === "bar") {
    const arms = [joints.near, joints.drawFarArm === false ? null : joints.far].filter((limb) => limb && limb.wrist);
    return Math.min(...arms.map((limb) => limb.wrist[1])) + (spec.drop || 183) * (joints.scale || 1);
  }
  // A lying body rests on its legs, not on its soles.
  if (spec.lie) return Math.max(...limbs.flatMap((limb) => [limb.hip, limb.knee, limb.ankle, limb.toe].map((p) => p[1]))) - 4;
  // lift: the lowest foot stands this high above the floor, on a box.
  return Math.max(...limbs.map((limb) => Math.max(limb.ankle[1], limb.toe[1]))) + (spec.lift || 0) * (joints.scale || 1);
}

// Motion: blend poses and keep one frame and one floor for every step,
// so the figure moves instead of rescaling.

function tween(a, b, t) {
  if (typeof a === "number" || typeof b === "number") return (a || 0) + ((b || 0) - (a || 0)) * t;
  if (Array.isArray(a) && Array.isArray(b)) return a.map((v, i) => tween(v, b[i], t));
  if (a && b && typeof a === "object" && typeof b === "object") {
    const out = {};
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) out[key] = tween(a[key], b[key], t);
    return out;
  }
  return a === undefined ? b : a;
}

// Raw joints with the floor moved to y = 0.
function grounded(spec) {
  const raw = solveRaw(spec);
  return translate(raw, 0, -(soleOf(raw, spec) + (spec.float || 10)));
}

function fitMotion(keys) {
  const pts = [];
  keys.forEach((key, i) => {
    const next = keys[i + 1] || key;
    for (let step = 0; step < 4; step++) pts.push(...collectPoints(grounded(tween(key, next, step / 4))));
  });
  const minX = Math.min(...pts.map((p) => p[0]));
  const maxX = Math.max(...pts.map((p) => p[0]));
  const minY = Math.min(...pts.map((p) => p[1]));
  const floorY = 178;
  const s = Math.min(1, 300 / Math.max(maxX - minX, 1), (floorY - 22) / Math.max(-minY, 1));
  return { cx: (minX + maxX) / 2, s, floorY };
}

function figure(spec) {
  const joints = spec.fit
    ? scaleJoints(grounded(spec), spec.fit.cx, 0, spec.fit.s, 130, spec.fit.floorY)
    : solve(spec);
  const color = spec.color;
  const parts = [];
  let floorY;
  if (spec.fit) {
    floorY = spec.fit.floorY;
    parts.push(floorLine(floorY));
    if (spec.float > 2) parts.push(shadow(joints.hip[0], floorY - 2));
  } else if (spec.floor != null) {
    const sole = soleOf(joints, spec);
    floorY = spec.float ? Math.min(190, sole + spec.float) : Math.min(190, sole + 10);
    parts.push(floorLine(floorY));
    if (spec.float) parts.push(shadow((joints.hip[0]), floorY - 2));
  }
  // Props get the floor so rollers and balls rest on it.
  if (spec.behind) parts.push(spec.behind(joints, color, floorY));
  // flip: the other side of the body does the work.
  const flip = spec.flip && joints.near && joints.drawFarLeg && joints.drawFarArm;
  parts.push(drawBody(flip ? { ...joints, near: joints.far, far: joints.near } : joints));
  if (spec.front) parts.push(spec.front(joints, color));
  const labels = [];
  for (const mark of spec.marks || []) {
    const [a, b] = markSegment(joints, mark);
    const tone = mark.tone === "deep" ? shade(color) : color;
    parts.push(musclePatch(a, b, tone, joints.scale || 1));
    labels.push(labelSvg(mark, along(a, b, 0.5)));
  }
  return parts.join("") + labels.join("");
}
