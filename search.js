// Search by move, muscle, or equipment. Every word typed must start a word on
// the card, so "row" finds rows and not throws.

// Plain words people use for the muscles named on the cards.
const MUSCLE_WORDS = [
  [/quad|hamstring|calves|glute|thigh/i, "legs"],
  [/glute/i, "butt"],
  [/hip/i, "hips"],
  [/abs|oblique/i, "core stomach"],
  [/biceps|triceps/i, "arms"],
  [/lats|spine/i, "back"],
];

// Lowercase, no plural, no doubled letters: "Dumbbells" and "dumbell" match.
function searchWords(text) {
  return (text.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) || [])
    .map((word) => (word.length > 3 ? word.replace(/([^s])s$/, "$1") : word).replace(/(.)\1+/g, "$1"));
}

function searchIndex(exercise, group) {
  const labels = exercise.marks.map((mark) => mark.t).join(" ");
  const plain = MUSCLE_WORDS.filter(([muscle]) => muscle.test(labels)).map(([, words]) => words).join(" ");
  const named = [exercise.name, group.title].map(searchWords);
  // "push-up" is also found as "pushup", and "dead bug" as "deadbug".
  const joined = named.flatMap((words) => words.slice(1).map((word, i) => words[i] + word));
  return [...named.flat(), ...joined, ...searchWords(`${labels} ${plain} ${exercise.aka || ""}`)];
}

function searchMatches(index, query) {
  const words = searchWords(query);
  const starts = (word) => index.some((entry) => entry.startsWith(word));
  return words.every(starts) || starts(words.join(""));
}

function searchHtml() {
  return `<div class="search" role="search">
      <input type="search" id="search" placeholder="Search moves or muscles" aria-label="Search moves or muscles" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search">
      <button type="button" class="search-clear" aria-label="Clear search" hidden>✕</button>
    </div>`;
}

function searchQuery() {
  const value = document.querySelector("#search").value;
  return searchWords(value).length ? value.trim() : "";
}

function wireSearch() {
  const input = document.querySelector("#search");
  const clear = document.querySelector(".search-clear");
  const update = () => {
    clear.hidden = !input.value;
    applyFilter(currentFilter());
    // Results start under the bar, however far down the page was.
    const bar = document.querySelector("#filters").offsetHeight;
    const top = document.querySelector("#no-match").parentElement.getBoundingClientRect().top + scrollY - bar;
    if (scrollY > top) scrollTo({ top, behavior: "instant" });
  };
  const reset = () => {
    input.value = "";
    update();
  };
  input.addEventListener("input", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") input.blur();
    if (event.key === "Escape") {
      event.preventDefault();
      reset();
    }
  });
  clear.addEventListener("click", () => {
    reset();
    input.focus();
  });
  document.querySelector("#no-match button").addEventListener("click", (event) => {
    document.querySelector(`.tab[data-filter="${event.target.dataset.to}"]`).click();
  });
}
