// What was added lately, newest first. When a section or session is added, put
// it at the top with its date. Each tab shows its newest few, so older ones
// drop off by themselves.
const RECENT = [
  ["bulgarian-30", "2027-01-01"],
  ["bulgarian", "2027-01-01"],
  ["cable-upper-30", "2027-01-01"],
  ["incline-30", "2027-01-01"],
  ["incline-dumbbells", "2027-01-01"],
  ["cable-30", "2026-12-31"],
  ["cable-machine", "2026-12-31"],
  ["dumbbells", "2026-12-31"],
  ["dumbbell-30", "2026-12-31"],
  ["nordic-30", "2026-12-31"],
  ["nordic-curls", "2026-12-31"],
];
const RECENT_SHOWN = 4;

function recentGroups(tab) {
  return RECENT.map(([id]) => tab.groups.find((group) => group.id === id)).filter(Boolean).slice(0, RECENT_SHOWN);
}

// Shown only in the recently added view.
function addedHtml(group) {
  const entry = RECENT.find(([id]) => id === group.id);
  if (!entry) return "";
  const date = new Date(`${entry[1]}T12:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  return `<p class="added">Added <time datetime="${entry[1]}">${date}</time></p>`;
}

// The newest section goes on top in the recent view; otherwise page order.
function orderBoard(first) {
  const board = document.querySelector("#routines");
  const ids = [...new Set([...first, ...groups])].map((group) => group.id);
  if ([...board.children].every((section, i) => section.dataset.cat === ids[i])) return;
  board.append(...ids.map((id) => board.querySelector(`[data-cat="${id}"]`)));
}
