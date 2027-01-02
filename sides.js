// Which sides work, and when to switch.
//   both:  left and right move together.
//   swap:  switch sides on every rep. The animation shows both.
//   one:   finish one side, then do the other.
const SIDES = {
  both: {
    "Both arms together": `clap-pushup incline-pushup knee-pushup pushup-negative pushup decline-pushup wall-pushup
      dead-hang scapular-pull inverted-row negative-pullup pullup
      floor-press bent-row shoulder-press pullover side-raise hammer-curl press-back
      incline-press chest-supported-row bench-y-raise incline-curl incline-triceps seated-press
      lat-pulldown straight-arm-pulldown rope-pushdown cable-fly cable-press cable-row low-row cable-shoulder-press
      y-raise overhead-triceps rope-curl
      arm-circle shoulder-squeeze prone-pull wall-slide roller-angel roller-wall-slide kneeling-rollout
      bar-push-down push-up kneeling-press`,
    "Both legs together": `pogo-hop snap-down squat-jump broad-jump glute-bridge swing goblet-squat
      wall-sit box-squat air-squat wall-hinge kb-deadlift rdl barbell-deadlift
      towel-slide nordic-lean nordic-box nordic-negative nordic-curl cable-squat pull-through
      calf-roll hamstring-roll quad-roll roller-bridge ab-tuck bridge seated-fold knees-to-chest`,
    "Both sides together": `thoracic-roll forearm-plank v-sit-hold pelvic-tilt crunch rope-crunch
      cat-cow childs-pose cobra half-sit-up sit-up lean-hold`,
  },
  swap: {
    "Switch legs every rep": "a-skip split-jump heel-tap walking-lunge scissor-kick farmer-march standing-knee-lift march",
    "Switch feet every step": "forward-walk hamstring-walkout",
    "Switch arms every rep": "shoulder-tap plank-up-down kneeling-tap punches",
    "Opposite arm and leg, switch every rep": "dead-bug bird-dog",
    "Side to side, switch every rep": "twist-feet-down twist-feet-up medball-twist lateral-bound",
  },
  one: {
    "One leg, then switch": `split-squat bulgarian-split-squat held-split-squat low-split-squat step-up reverse-lunge
      forward-lunge lunge-knee-drive single-leg-rdl hip-flexor-stretch quad-stretch calf-stretch`,
    "One arm, then switch": "single-arm-row cable-side-raise cross-body",
    "One side, then switch": "glute-roll hip-roll figure-4 double-clamshell cossack-squat side-plank lying-figure-4 outer-thigh-roll",
    "One direction, then back": "lateral-walk",
  },
};

const SIDE_OF = new Map(Object.entries(SIDES).flatMap(([mode, labels]) => Object.entries(labels)
  .flatMap(([label, ids]) => ids.split(/\s+/).map((id) => [id, { mode, label }]))));

const sidesOf = (exercise) => SIDE_OF.get(exercise.move || exercise.id);

const SIDE_ICONS = {
  both: '<path d="M5 14V4M2 7l3-3 3 3M13 14V4M10 7l3-3 3 3"/>',
  swap: '<path d="M2 6h13M12 3l3 3-3 3M16 12H3M6 9l-3 3 3 3"/>',
  one: '<path d="M5 14V4M2 7l3-3 3 3"/><path d="M13 14V4" stroke-dasharray="1.5 3"/>',
};

function sidesHtml(exercise) {
  const { mode, label } = sidesOf(exercise);
  return `<p class="sides"><svg viewBox="0 0 18 18" aria-hidden="true">${SIDE_ICONS[mode]}</svg>${label}</p>`;
}
