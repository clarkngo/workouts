// Thumbs up or down on each card, saved in this browser only.
const VOTES_KEY = "workout-votes";
let votes = readVotes();

function readVotes() {
  try {
    const saved = JSON.parse(localStorage.getItem(VOTES_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveVotes() {
  // Private browsing may refuse: votes then last until the page closes.
  try { localStorage.setItem(VOTES_KEY, JSON.stringify(votes)); } catch { /* keep going */ }
  drawVotes();
}

function votesHtml(exercise) {
  const button = (vote, icon, label) => `<button type="button" class="vote" data-vote="${vote}" data-id="${exercise.id}" aria-pressed="${votes[exercise.id] === vote}" aria-label="${label}: ${esc(exercise.name)}">${icon}</button>`;
  return `<div class="votes">${button("up", "👍", "Thumbs up")}${button("down", "👎", "Thumbs down")}</div>`;
}

// Every voted card that still exists, in page order.
function votedCards() {
  return groups.flatMap((group) => group.exercises
    .filter((exercise) => votes[exercise.id])
    .map((exercise) => ({ group, exercise, vote: votes[exercise.id] })));
}

function drawVotes() {
  document.querySelectorAll("[data-vote]").forEach((button) => {
    button.setAttribute("aria-pressed", String(votes[button.dataset.id] === button.dataset.vote));
  });
  const cards = votedCards();
  const ups = cards.filter(({ vote }) => vote === "up").length;
  document.querySelector("#votes").hidden = !cards.length;
  document.querySelector("#votes-count").textContent = `Your votes: ${ups} up, ${cards.length - ups} down. Saved on this device only.`;
}

async function copyVotes(button) {
  const lines = votedCards().map(({ group, exercise, vote }) => {
    const kind = sessions.includes(group) ? `${group.title} session` : group.title;
    return `${vote === "up" ? "👍" : "👎"} ${kind}: ${exercise.name}`;
  });
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    button.textContent = "Copied";
  } catch {
    button.textContent = "Couldn't copy";
  }
  setTimeout(() => { button.textContent = "Copy votes"; }, 2000);
}

function wireVotes() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-vote]");
    if (!button) return;
    const { id, vote } = button.dataset;
    // A second tap on the same thumb takes the vote back.
    if (votes[id] === vote) delete votes[id];
    else votes[id] = vote;
    saveVotes();
  });
  document.querySelector("#votes-copy").addEventListener("click", (event) => copyVotes(event.currentTarget));
  document.querySelector("#votes-clear").addEventListener("click", () => {
    if (!confirm("Clear all votes on this device?")) return;
    votes = {};
    saveVotes();
  });
  // Another tab may have voted.
  window.addEventListener("storage", (event) => {
    if (event.key !== VOTES_KEY && event.key !== null) return;
    votes = readVotes();
    drawVotes();
  });
  drawVotes();
}
