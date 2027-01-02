// The session player: one big card at a time with its timer. Swipe or use
// Back and Next to change cards; when a card's rounds are done it moves on.
// Time comes from the clock, not tick counts, so it stays right when the
// phone slows the page down.
const GET_READY = 5;
let run = null;
let sound = null;
let screenLock = null;
// The angle chosen in the player stays for the cards that follow.
let sessionLook;

const player = document.querySelector("#player");
const track = player.querySelector(".slides");
const part = (name) => player.querySelector(`.player-${name}`);

function clockText(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// Every step from one card to the end of the session.
function sessionSteps(group, from) {
  const steps = [{ card: from, phase: "Get ready", round: 1, seconds: GET_READY }];
  group.exercises.slice(from).forEach((exercise, i) => {
    for (let round = 1; round <= exercise.rounds; round++) {
      steps.push({ card: from + i, phase: "Work", round, seconds: exercise.work });
      steps.push({ card: from + i, phase: "Rest", round, seconds: exercise.rest });
    }
  });
  return steps;
}

function beep(pitch, length) {
  if (!sound) return;
  const at = sound.currentTime;
  const tone = sound.createOscillator();
  const volume = sound.createGain();
  tone.frequency.value = pitch;
  volume.gain.setValueAtTime(0.25, at);
  volume.gain.exponentialRampToValueAtTime(0.001, at + length);
  tone.connect(volume).connect(sound.destination);
  tone.start(at);
  tone.stop(at + length);
}

const isRunning = () => run && run.left == null && !run.done;

// Keeps the screen on while the timer runs, where the browser allows it.
async function holdScreen() {
  if (screenLock || !navigator.wakeLock || document.hidden) return;
  try {
    const lock = await navigator.wakeLock.request("screen");
    if (!isRunning() || screenLock) return void lock.release();
    screenLock = lock;
    lock.addEventListener("release", () => { if (screenLock === lock) screenLock = null; });
  } catch { /* Low battery or no permission: the timer still runs. */ }
}

function releaseScreen() {
  screenLock?.release();
  screenLock = null;
}

function slideHtml(exercise, group) {
  const { start, view } = filmOf(exercise, group.color, sessionLook);
  return `<article class="slide" style="--accent:${group.color}" aria-label="${esc(exercise.name)}">
    <svg viewBox="0 0 260 200" role="img" aria-label="${esc(exercise.name)}">${start}</svg>
    ${angleHtml(exercise, view)}
    <h2>${esc(exercise.name)}</h2>
    <p class="dose">${esc(exercise.dose)}</p>
    ${sidesHtml(exercise)}
    <p class="slide-cue">${esc(exercise.cue)}</p>
    <div class="slide-tools">
      ${checkHtml({ ...exercise, id: `slide-${exercise.id}` })}
      ${votesHtml(exercise)}
    </div>
  </article>`;
}

function openSession(id, from = 0) {
  const group = sessions.find((item) => item.id === id);
  for (const card of [...players.keys()]) stopPlay(card);
  // Sound may only start from a tap.
  const Sound = window.AudioContext || window.webkitAudioContext;
  if (Sound && !sound) sound = new Sound();
  sound?.resume();
  track.innerHTML = group.exercises.map((exercise) => slideHtml(exercise, group)).join("");
  part("title").textContent = group.title;
  setMusic(group);
  run = { group, card: -1, left: null, done: false };
  player.showModal();
  document.documentElement.classList.add("in-session");
  part("pause").focus();
  run.interval = setInterval(tick, 200);
  goTo(from, "instant");
}

function closeSession() {
  if (!run) return;
  clearInterval(run.interval);
  cancelAnimationFrame(run.raf);
  run = null;
  stopMusic();
  releaseScreen();
  document.documentElement.classList.remove("in-session");
  if (player.open) player.close();
}

// Jump to a card and count in again.
function goTo(card, behavior) {
  run.steps = sessionSteps(run.group, card);
  run.done = false;
  enterStep(0, Date.now(), behavior);
  if (isRunning()) holdScreen();
}

function enterStep(at, start, behavior) {
  const step = run.steps[at];
  run.at = at;
  run.end = start + step.seconds * 1000;
  if (run.left != null) run.left = step.seconds * 1000;
  run.shown = null;
  if (step.card !== run.card) showCard(step.card, behavior);
  drawStep();
  tick();
}

function showCard(card, behavior) {
  closeCheck();
  run.card = card;
  run.other = false;
  part("count").textContent = `${card + 1} of ${run.group.exercises.length}`;
  part("back").disabled = card === 0;
  part("next").disabled = card === run.group.exercises.length - 1;
  track.scrollTo({ left: card * track.clientWidth, behavior });
  animateCard(card);
}

function animateCard(card) {
  cancelAnimationFrame(run.raf);
  const exercise = run.group.exercises[card];
  const film = filmOf(exercise, run.group.color, sessionLook, run.other);
  const slide = track.children[card];
  slide.querySelector(".angle").outerHTML = angleHtml(exercise, film.view);
  const svg = slide.querySelector("svg");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    svg.setAttribute("viewBox", "0 0 260 200");
    svg.innerHTML = film.finish;
    return;
  }
  svg.setAttribute("viewBox", "-30 0 320 200");
  const t0 = performance.now();
  const draw = (now) => {
    const { spec, marks } = poseAt(film.loop, Math.max(0, now - t0));
    svg.innerHTML = film.draw(spec, marks);
    run.raf = requestAnimationFrame(draw);
  };
  run.raf = requestAnimationFrame(draw);
}

function turnSlide() {
  const exercise = run.group.exercises[run.card];
  const { view, views } = filmOf(exercise, run.group.color, sessionLook);
  sessionLook = (views.indexOf(view) + 1) % views.length;
  animateCard(run.card);
  track.children[run.card].querySelector(".angle").focus({ preventScroll: true });
}

function drawStep() {
  const { card, phase, round } = run.steps[run.at];
  const { exercises } = run.group;
  const next = run.steps[run.at + 1];
  const moving = next && next.card !== card;
  // One side per round: show the side that is next while resting.
  let side = "";
  if (sidesOf(exercises[card]).mode === "one" && !moving && next) {
    const other = (phase === "Rest" ? round + 1 : round) % 2 === 0;
    side = phase === "Rest" ? ", now switch sides" : other ? ", other side" : ", first side";
    if (other !== run.other) {
      run.other = other;
      animateCard(card);
    }
  }
  player.dataset.phase = phase;
  part("round").textContent = moving
    ? `Next: ${exercises[next.card].name}`
    : `Round ${round} of ${exercises[card].rounds}${side}`;
  part("say").textContent = `${phase}. ${exercises[card].name}, round ${round} of ${exercises[card].rounds}${side}`;
  drawPause();
}

function drawPause() {
  const paused = run.left != null;
  player.classList.toggle("paused", paused);
  if (!run.done) part("phase").textContent = paused ? "Paused" : run.steps[run.at].phase;
  part("pause").textContent = run.done ? "Close" : paused ? "Resume" : "Pause";
}

function finish() {
  run.done = true;
  run.left = null;
  releaseScreen();
  player.dataset.phase = "Done";
  part("phase").textContent = "Session done";
  part("round").textContent = "Nice work.";
  part("say").textContent = `${run.group.title} session done`;
  part("clock").textContent = "0:00";
  drawPause();
  beep(1040, 0.9);
}

function tick() {
  if (!run || run.done) return;
  const now = Date.now();
  if (run.left == null && now >= run.end) {
    // Catch up if the page slept through one or more steps.
    let { at, end } = run;
    while (now >= end) {
      at += 1;
      if (at >= run.steps.length) return finish();
      end += run.steps[at].seconds * 1000;
    }
    const work = run.steps[at].phase === "Work";
    beep(work ? 880 : 520, 0.5);
    navigator.vibrate?.(work ? 300 : [120, 80, 120]);
    return enterStep(at, end - run.steps[at].seconds * 1000);
  }
  const seconds = Math.ceil((run.left ?? run.end - now) / 1000);
  if (seconds === run.shown) return;
  if (run.shown != null && seconds <= 3) beep(660, 0.12);
  run.shown = seconds;
  part("clock").textContent = clockText(seconds);
}

// Reading the form check holds the timer. Closing it, or moving on, picks the
// timer up again unless it was already paused.
function toggleCheck(box) {
  if (box.classList.contains("open")) return closeCheck();
  setCheck(box, true);
  run.held = isRunning();
  if (run.held) togglePause();
}

function closeCheck() {
  const box = track.querySelector(".check.open");
  if (!box) return;
  setCheck(box, false);
  const { held } = run;
  run.held = false;
  if (held && run.left != null) togglePause();
}

function togglePause() {
  if (run.done) return closeSession();
  if (run.left == null) {
    run.left = Math.max(1, run.end - Date.now());
    releaseScreen();
  } else {
    run.end = Date.now() + run.left;
    run.left = null;
    sound?.resume();
    holdScreen();
  }
  drawPause();
}

function moveBy(cards) {
  const card = run.card + cards;
  if (card >= 0 && card < run.group.exercises.length) goTo(card, "smooth");
}

function wireSessions() {
  document.querySelector("#routines").addEventListener("click", (event) => {
    const button = event.target.closest("[data-start]");
    if (button) openSession(button.dataset.start, Number(button.dataset.from || 0));
  });
  part("pause").addEventListener("click", () => {
    togglePause();
    if (isRunning()) closeCheck();
  });
  part("back").addEventListener("click", () => moveBy(-1));
  part("next").addEventListener("click", () => moveBy(1));
  part("close").addEventListener("click", closeSession);
  // Tap the card: left side goes back, right side goes on, the middle pauses.
  track.addEventListener("click", (event) => {
    const check = event.target.closest(".check");
    if (check) {
      if (event.target.closest(".check-open")) toggleCheck(check);
      return;
    }
    if (event.target.closest("[data-angle]")) return turnSlide();
    if (event.target.closest(".votes")) return;
    const box = track.getBoundingClientRect();
    const at = (event.clientX - box.left) / box.width;
    if (at < 0.3) moveBy(-1);
    else if (at > 0.7) moveBy(1);
    else if (!run.done) {
      togglePause();
      if (isRunning()) closeCheck();
    }
  });
  player.addEventListener("close", closeSession);
  player.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    moveBy(event.key === "ArrowRight" ? 1 : -1);
  });
  // A swipe scrolls the track; once it settles on another card, go there.
  let settle = 0;
  let width = 0;
  track.addEventListener("scroll", () => {
    clearTimeout(settle);
    settle = setTimeout(() => {
      if (!run || track.clientWidth !== width) return;
      const card = Math.round(track.scrollLeft / width);
      if (card !== run.card) goTo(card, "smooth");
    }, 140);
  });
  // Turning the phone changes the card width; stay on the same card.
  new ResizeObserver(() => {
    width = track.clientWidth;
    if (run) track.scrollTo({ left: run.card * width, behavior: "instant" });
  }).observe(track);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || !run) return;
    tick();
    if (isRunning()) holdScreen();
  });
}
