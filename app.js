const categories = [
  {
    id: "cable-walks",
    title: "Cable walks",
    kicker: "Hip stability",
    target: "Glute med",
    color: "#1aa6a6",
    ink: "#0c6e74",
    exercises: [
      {
        id: "lateral-walk",
        n: 1,
        name: "Lateral walk",
        dose: "3 × 8 each way",
        cue: "Quarter squat. Step wide. Knee tracks the toes.",
        marks: [
          { on: "left.hip", t: "Glute med", place: "tl" },
          { on: "right.thigh", t: "Quads", place: "tr" },
        ],
        build: poseLateralWalk,
      },
      {
        id: "forward-walk",
        n: 2,
        name: "Forward walk",
        dose: "3 × 8 each way",
        cue: "Short steps. Keep the cable tight and the chest tall.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "near.thigh", t: "Hip flexors", place: "tr" },
        ],
        build: poseForwardWalk,
      },
    ],
  },
  {
    id: "plyometrics",
    title: "Plyometrics",
    kicker: "Warm-up to basics, bodyweight",
    target: "Calves, quads, glutes",
    color: "#ef5a3c",
    ink: "#c2412c",
    exercises: [
      {
        id: "pogo-hop",
        n: 1,
        stage: "Warm-up",
        name: "Pogo hops",
        dose: "2 × 20",
        cue: "Stiff ankles. Small, quick hops on the balls of the feet.",
        marks: [{ on: "near.shin", t: "Calves", place: "tr" }],
        build: posePogo,
      },
      {
        id: "a-skip",
        n: 2,
        stage: "Warm-up",
        name: "A-skip",
        dose: "2 × 15 m",
        cue: "Drive one knee up, opposite arm forward. Land under the hip.",
        marks: [
          { on: "near.thigh", t: "Hip flexors", place: "tr" },
          { on: "far.shin", t: "Calves", place: "bl", tone: "deep" },
        ],
        build: poseASkip,
      },
      {
        id: "snap-down",
        n: 3,
        stage: "Basics",
        name: "Snap-down",
        dose: "3 × 5",
        cue: "Tall on the toes, arms up. Snap down to a quiet half squat.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSnapDown,
      },
      {
        id: "squat-jump",
        n: 4,
        stage: "Basics",
        name: "Squat jump",
        dose: "5 × 3",
        cue: "Drop fast. Jump tall. Land soft on the whole foot.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSquatJump,
      },
      {
        id: "split-jump",
        n: 5,
        stage: "Basics",
        name: "Split jump",
        dose: "3 × 3 each leg",
        cue: "Lunge stance. Jump, switch legs in the air, land soft.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSplitJump,
      },
      {
        id: "lateral-bound",
        n: 6,
        stage: "Basics",
        name: "Lateral bound",
        dose: "3 × 3 each way",
        cue: "Push the ground away. Stick the landing.",
        marks: [
          { on: "hip", t: "Glute med", place: "tl" },
          { on: "near.thigh", t: "Quads", place: "tr" },
        ],
        build: poseLateralBound,
      },
    ],
  },
  {
    id: "foam-roller",
    title: "Foam roller",
    kicker: "Unstick tissue",
    target: "Back, glutes",
    color: "#e6a817",
    ink: "#8f6408",
    exercises: [
      {
        id: "thoracic-roll",
        n: 1,
        name: "Thoracic roll",
        dose: "45–60 sec",
        cue: "Roll the upper back only. Keep the low back quiet.",
        marks: [{ on: "chest", t: "Upper back", place: "tr" }],
        build: poseThoracicRoll,
      },
      {
        id: "glute-roll",
        n: 2,
        name: "Glute roll",
        dose: "45 sec each side",
        cue: "Ankle on the knee. Slow rolls through the glute.",
        marks: [{ on: "hip", t: "Glutes", place: "tl" }],
        build: poseGluteRoll,
      },
    ],
  },
  {
    id: "explosiveness",
    title: "Explosiveness",
    kicker: "Fast ground contact",
    target: "Full body",
    color: "#e23b4a",
    ink: "#c22536",
    exercises: [
      {
        id: "broad-jump",
        n: 1,
        name: "Broad jump",
        dose: "4 × 3",
        cue: "Swing the arms. Jump out. Land soft, then stand tall.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "near.thigh", t: "Quads", place: "tr" },
        ],
        build: poseBroadJump,
      },
      {
        id: "clap-pushup",
        n: 2,
        name: "Clap push-up",
        dose: "4 × 3",
        cue: "Body stays one line. Hands leave the floor together.",
        marks: [
          { on: "chest", t: "Chest", place: "bl" },
          { on: "near.upper", t: "Triceps", place: "tr", tone: "deep" },
        ],
        build: poseClapPushup,
      },
    ],
  },
  {
    id: "medicine-ball",
    title: "Medicine ball",
    kicker: "Roll the hips",
    target: "Hips",
    color: "#7cb342",
    ink: "#4f7a24",
    exercises: [
      {
        id: "hip-roll",
        n: 1,
        name: "Hip roll",
        dose: "45 sec each side",
        cue: "Ball in the outer hip. Small moves. Keep breathing.",
        marks: [
          { on: "hip", t: "Piriformis", place: "tl", tone: "deep" },
          { on: "near.thigh", t: "Glutes", place: "tr" },
        ],
        build: poseHipRoll,
      },
      {
        id: "figure-4",
        n: 2,
        name: "Figure-4 opener",
        dose: "45 sec each side",
        cue: "Ankle over the knee. Lean until the hip opens.",
        marks: [
          { on: "hip", t: "Hips", place: "tl" },
          { on: "far.thigh", t: "Glutes", place: "tr", tone: "deep" },
        ],
        build: poseFigure4,
      },
    ],
  },
  {
    id: "hip-mobility",
    title: "Hip mobility",
    kicker: "Floor only, no machine",
    target: "Hips, glutes",
    color: "#7e57c2",
    ink: "#5b3a9e",
    exercises: [
      {
        id: "double-clamshell",
        n: 1,
        name: "Double clamshell",
        dose: "2 × 10 each side",
        cue: "Lie on your side. Lift both feet, then open the top knee. Hips stay stacked.",
        marks: [
          { on: "left.hip", t: "Glute med", place: "tl" },
          { on: "left.thigh", t: "Hip rotators", place: "tr", tone: "deep" },
        ],
        build: poseDoubleClam,
      },
      {
        id: "hip-flexor-stretch",
        n: 2,
        name: "Half-kneeling hip flexor",
        dose: "45 sec each side",
        cue: "Back knee down. Squeeze that glute and shift the hips forward.",
        marks: [
          { on: "far.thigh", t: "Hip flexors", place: "bl" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseHipFlexor,
      },
      {
        id: "cossack-squat",
        n: 3,
        name: "Cossack squat",
        dose: "2 × 6 each side",
        cue: "Wide stance. Sit into one hip. Straight leg, toes up.",
        marks: [
          { on: "left.thigh", t: "Adductors", place: "tl" },
          { on: "right.hip", t: "Glutes", place: "tr", tone: "deep" },
        ],
        build: poseCossack,
      },
      {
        id: "glute-bridge",
        n: 4,
        name: "Glute bridge",
        dose: "2 × 12",
        cue: "Feet flat. Drive through the heels. Pause with the hips high.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "near.thigh", t: "Hamstrings", place: "tr", tone: "deep" },
        ],
        build: poseBridge,
      },
    ],
  },
  {
    id: "kettlebell",
    title: "Kettlebell",
    kicker: "Strength and snap",
    target: "Posterior chain",
    color: "#e07a2f",
    ink: "#b45312",
    exercises: [
      {
        id: "swing",
        n: 1,
        name: "Swing",
        dose: "5 × 10",
        cue: "Hinge the hips back. Snap them through. Arms stay loose.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "bl" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSwing,
      },
      {
        id: "goblet-squat",
        n: 2,
        name: "Goblet squat",
        dose: "4 × 6",
        cue: "Bell at the chest. Elbows inside the knees. Heels down.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseGoblet,
      },
    ],
  },
  {
    id: "planks",
    title: "Plank strength",
    kicker: "Hold longer, then harder",
    target: "Abs, glutes, shoulders",
    color: "#3b7dd8",
    ink: "#1f5aa8",
    exercises: [
      {
        id: "dead-bug",
        n: 1,
        stage: "Basics",
        name: "Dead bug",
        dose: "3 × 8 each side",
        cue: "Low back flat. Reach one arm and the opposite leg long, slowly.",
        marks: [{ on: "abs", t: "Deep abs", place: "tl" }],
        build: poseDeadBug,
      },
      {
        id: "forearm-plank",
        n: 2,
        stage: "Basics",
        name: "Forearm plank",
        dose: "3 × 20–45 sec",
        cue: "Start on the knees. Elbows under shoulders. Squeeze the glutes, ribs down.",
        marks: [
          { on: "abs", t: "Abs", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseForearmPlank,
      },
      {
        id: "side-plank",
        n: 3,
        stage: "Basics",
        name: "Side plank",
        dose: "3 × 20–30 sec each side",
        cue: "Elbow under the shoulder. Feet stacked. Hips high, one straight line.",
        marks: [{ on: "abs", t: "Obliques", place: "tl" }],
        build: poseSidePlank,
      },
      {
        id: "shoulder-tap",
        n: 4,
        stage: "Build",
        name: "Plank shoulder tap",
        dose: "3 × 8 each side",
        cue: "Feet wide. Tap the opposite shoulder without rocking the hips.",
        marks: [{ on: "abs", t: "Obliques", place: "tl" }],
        build: poseShoulderTap,
      },
      {
        id: "plank-up-down",
        n: 5,
        stage: "Build",
        name: "Plank up-down",
        dose: "3 × 6, lead with each arm",
        cue: "Forearms to hands, one arm at a time. Hips stay level.",
        marks: [
          { on: "abs", t: "Abs", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "mr", tone: "deep" },
        ],
        build: posePlankUpDown,
      },
    ],
  },
  {
    id: "twists",
    title: "Russian twists",
    kicker: "Hold the lean, then turn",
    target: "Obliques, abs",
    color: "#d6457f",
    ink: "#a8295c",
    exercises: [
      {
        id: "v-sit-hold",
        n: 1,
        stage: "Basics",
        name: "V-sit hold",
        dose: "3 × 20–30 sec",
        cue: "Sit tall. Lean back until the abs work, then lift the feet.",
        marks: [
          { on: "abs", t: "Abs", place: "tl" },
          { on: "near.thigh", t: "Hip flexors", place: "tr", tone: "deep" },
        ],
        build: poseVSit,
      },
      {
        id: "twist-feet-down",
        n: 2,
        stage: "Basics",
        name: "Russian twist, feet down",
        dose: "3 × 10 each side",
        cue: "Heels down, chest tall. Turn the ribs, not just the arms. Touch by each hip.",
        marks: [{ on: "abs", t: "Obliques", place: "tl" }],
        build: poseTwistFeetDown,
      },
      {
        id: "twist-feet-up",
        n: 3,
        stage: "Build",
        name: "Russian twist, feet up",
        dose: "3 × 12 each side",
        cue: "Feet off the floor and still. Slow turns, exhale on each touch.",
        marks: [
          { on: "abs", t: "Obliques", place: "tl" },
          { on: "near.thigh", t: "Hip flexors", place: "tr", tone: "deep" },
        ],
        build: poseTwistFeetUp,
      },
      {
        id: "medball-twist",
        n: 4,
        stage: "Build",
        name: "Med-ball Russian twist",
        dose: "3 × 10 each side",
        cue: "Light ball, 2–4 kg. Same slow turn. Add weight only when the feet stay still.",
        marks: [
          { on: "abs", t: "Obliques", place: "tl" },
          { on: "near.thigh", t: "Hip flexors", place: "tr", tone: "deep" },
        ],
        build: poseMedballTwist,
      },
    ],
  },
  {
    id: "push-ups",
    title: "Push-ups",
    kicker: "Hands high, then down to the floor",
    target: "Chest, triceps, core",
    color: "#8d6e63",
    ink: "#5d4037",
    exercises: [
      {
        id: "incline-pushup",
        n: 1,
        stage: "Basics",
        name: "Incline push-up",
        dose: "3 × 8–12",
        cue: "Hands on a box or bench. Body in one line. Lower the chest to the edge.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "br", tone: "deep" },
        ],
        build: poseInclinePushup,
      },
      {
        id: "knee-pushup",
        n: 2,
        stage: "Basics",
        name: "Knee push-up",
        dose: "3 × 8–12",
        cue: "Knees down, hips in line with the shoulders. Chest between the hands.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "br", tone: "deep" },
        ],
        build: poseKneePushup,
      },
      {
        id: "pushup-negative",
        n: 3,
        stage: "Basics",
        name: "Push-up negative",
        dose: "3 × 5, 3–4 sec down",
        cue: "Start at the top. Lower slowly in one line. Knees down to come back up.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "br", tone: "deep" },
        ],
        build: posePushup,
      },
      {
        id: "pushup",
        n: 4,
        stage: "Build",
        name: "Push-up",
        dose: "3 × 6–12",
        cue: "Hands under the shoulders, elbows at about 45°. Chest to the floor, then press away.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "br", tone: "deep" },
        ],
        build: posePushup,
      },
      {
        id: "decline-pushup",
        n: 5,
        stage: "Build",
        name: "Decline push-up",
        dose: "3 × 6–10",
        cue: "Feet on a box. Keep the hips up. Lower until the nose nearly touches.",
        marks: [
          { on: "chest", t: "Upper chest", place: "tr" },
          { on: "near.upper", t: "Shoulders", place: "br", tone: "deep" },
        ],
        build: poseDeclinePushup,
      },
    ],
  },
  {
    id: "pull-ups",
    title: "Pull-ups",
    kicker: "Hang, row, lower, then pull",
    target: "Lats, upper back, biceps, grip",
    color: "#546e7a",
    ink: "#37474f",
    exercises: [
      {
        id: "dead-hang",
        n: 1,
        stage: "Basics",
        name: "Dead hang",
        dose: "3 × 20–30 sec",
        cue: "Grip just wider than the shoulders. Lift the feet and hang long.",
        marks: [
          { on: "near.fore", t: "Grip", place: "tl" },
          { on: "chest", t: "Lats", place: "tr", tone: "deep" },
        ],
        build: poseDeadHang,
      },
      {
        id: "scapular-pull",
        n: 2,
        stage: "Basics",
        name: "Scapular pull-up",
        dose: "3 × 8",
        cue: "From a dead hang, pull the shoulders down and back. Arms stay straight.",
        marks: [{ on: "chest", t: "Lats, mid back", place: "tr" }],
        build: poseScapularPull,
      },
      {
        id: "inverted-row",
        n: 3,
        stage: "Basics",
        name: "Inverted row",
        dose: "3 × 8–10",
        cue: "Bar at hip height. Heels down, body in one line. Pull the chest to the bar.",
        marks: [
          { on: "chest", t: "Upper back", place: "tl" },
          { on: "near.upper", t: "Biceps", place: "br", tone: "deep" },
        ],
        build: poseInvertedRow,
      },
      {
        id: "negative-pullup",
        n: 4,
        stage: "Basics",
        name: "Pull-up negative",
        dose: "3 × 3–5, 3–5 sec down",
        cue: "Step or jump to chin over the bar. Lower as slowly as you can.",
        marks: [
          { on: "chest", t: "Lats", place: "tr" },
          { on: "near.upper", t: "Biceps", place: "ml", tone: "deep" },
        ],
        build: poseNegativePullup,
      },
      {
        id: "pullup",
        n: 5,
        stage: "Build",
        name: "Pull-up",
        dose: "3 × 3–6",
        cue: "From a dead hang, drive the elbows down to the ribs. Chin over the bar.",
        marks: [
          { on: "chest", t: "Lats", place: "mr" },
          { on: "near.upper", t: "Biceps", place: "bl", tone: "deep" },
        ],
        build: posePullup,
      },
    ],
  },
  {
    id: "squats",
    title: "Squats",
    kicker: "Sit back, then go deeper",
    target: "Quads, glutes",
    color: "#9e9d24",
    ink: "#6b6a10",
    exercises: [
      {
        id: "wall-sit",
        n: 1,
        stage: "Basics",
        name: "Wall sit",
        dose: "3 × 30–45 sec",
        cue: "Back flat on the wall. Slide down until the thighs are level. Knees over the ankles.",
        marks: [{ on: "near.thigh", t: "Quads", place: "tr" }],
        build: poseWallSit,
      },
      {
        id: "box-squat",
        n: 2,
        stage: "Basics",
        name: "Box squat",
        dose: "3 × 10",
        cue: "Feet shoulder-width. Sit back until you touch the box, then stand. Don't flop down.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseBoxSquat,
      },
      {
        id: "air-squat",
        n: 3,
        stage: "Basics",
        name: "Bodyweight squat",
        dose: "3 × 12–15",
        cue: "Arms forward, chest up. Knees track the toes. Hips just below the knees.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseAirSquat,
      },
      {
        id: "split-squat",
        n: 4,
        stage: "Build",
        name: "Split squat",
        dose: "3 × 8 each leg",
        cue: "Long stance. Drop the back knee straight down. Front heel stays down.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSplitSquat,
      },
      {
        id: "bulgarian-split-squat",
        n: 5,
        stage: "Build",
        name: "Bulgarian split squat",
        dose: "3 × 6–8 each leg",
        cue: "Rear foot on a bench. Most of the weight on the front leg. Lower until the front thigh is level.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseBulgarianSquat,
      },
    ],
  },
  {
    id: "lunges",
    title: "Lunges",
    kicker: "Step, balance, then travel",
    target: "Quads, glutes, balance",
    color: "#00796b",
    ink: "#004d40",
    exercises: [
      {
        id: "step-up",
        n: 1,
        stage: "Basics",
        name: "Step-up",
        dose: "3 × 8 each leg",
        cue: "Whole foot on a knee-high box. Drive through that heel. Don't push off the back foot.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "ml" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseStepUp,
      },
      {
        id: "reverse-lunge",
        n: 2,
        stage: "Basics",
        name: "Reverse lunge",
        dose: "3 × 8 each leg",
        cue: "Step back, drop the back knee toward the floor. Push through the front heel to stand.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseReverseLunge,
      },
      {
        id: "forward-lunge",
        n: 3,
        stage: "Build",
        name: "Forward lunge",
        dose: "3 × 8 each leg",
        cue: "Step out long. Land heel first, then sink. Push back to the start in one move.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseForwardLunge,
      },
      {
        id: "lunge-knee-drive",
        n: 4,
        stage: "Build",
        name: "Reverse lunge to knee drive",
        dose: "3 × 6 each leg",
        cue: "From the bottom of the lunge, stand and drive the back knee up. Hold one second.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "far.thigh", t: "Hip flexors", place: "tr", tone: "deep" },
        ],
        build: poseLungeKneeDrive,
      },
      {
        id: "walking-lunge",
        n: 5,
        stage: "Build",
        name: "Walking lunge",
        dose: "2 × 10 each leg",
        cue: "Stand through the front leg and step straight into the next lunge. Chest stays tall.",
        marks: [
          { on: "far.thigh", t: "Quads", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseWalkingLunge,
      },
    ],
  },
  {
    id: "deadlifts",
    title: "Deadlifts",
    kicker: "Hinge first, then load it",
    target: "Glutes, hamstrings, back",
    color: "#8e24aa",
    ink: "#6a1b9a",
    exercises: [
      {
        id: "wall-hinge",
        n: 1,
        stage: "Basics",
        name: "Wall hip hinge",
        dose: "3 × 10",
        cue: "Stand a foot from a wall. Push the hips back to touch it. Soft knees, flat back.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "bl" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseWallHinge,
      },
      {
        id: "kb-deadlift",
        n: 2,
        stage: "Basics",
        name: "Kettlebell deadlift",
        dose: "3 × 8",
        cue: "Bell between the feet. Hips back, flat back, grip it. Stand tall by pushing the floor away.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "near.thigh", t: "Hamstrings", place: "bl", tone: "deep" },
        ],
        build: poseKbDeadlift,
      },
      {
        id: "rdl",
        n: 3,
        stage: "Build",
        name: "Romanian deadlift",
        dose: "3 × 8",
        cue: "Start standing. Slide the weight down the thighs, hips back, until the hamstrings pull. Knees stay soft.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "bl" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseRdl,
      },
      {
        id: "single-leg-rdl",
        n: 4,
        stage: "Build",
        name: "Single-leg RDL",
        dose: "3 × 6 each leg",
        cue: "Stand on one leg. Hinge forward as the back leg lifts in one line. Hips stay square.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "ml" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseSingleLegRdl,
      },
      {
        id: "barbell-deadlift",
        n: 5,
        stage: "Build",
        name: "Barbell deadlift",
        dose: "5 × 3–5",
        cue: "Bar over mid-foot. Hips down, chest up, back flat. Push the floor away; the bar stays on the legs.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "chest", t: "Back", place: "tr", tone: "deep" },
        ],
        build: poseBarbellDeadlift,
      },
    ],
  },
  {
    id: "nordic-curls",
    title: "Nordic curls",
    kicker: "Bridge, lean, lower, then curl",
    target: "Hamstrings, glutes",
    color: "#00838f",
    ink: "#005662",
    exercises: [
      {
        id: "hamstring-walkout",
        n: 1,
        stage: "Basics",
        name: "Hamstring walkout",
        dose: "3 × 5",
        cue: "From a bridge, walk the heels out in small steps, then back in. Hips stay up.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "tr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseHamstringWalkout,
      },
      {
        id: "towel-slide",
        n: 2,
        stage: "Basics",
        name: "Towel leg curl",
        dose: "3 × 6, 3 sec out",
        cue: "Heels on a towel on a smooth floor. Hips up, slide out slowly. Sit down, reset, repeat.",
        marks: [{ on: "near.thigh", t: "Hamstrings", place: "tr" }],
        build: poseTowelSlide,
      },
      {
        id: "nordic-lean",
        n: 3,
        stage: "Basics",
        name: "Nordic lean",
        dose: "3 × 5, hold 2 sec",
        cue: "Knees on a pad, ankles held down. Lean a few inches from the knees, hips straight, then return.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "mr" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseNordicLean,
      },
      {
        id: "nordic-box",
        n: 4,
        stage: "Build",
        name: "Nordic to a box",
        dose: "3 × 4, 3 sec down",
        cue: "Lower slowly until the hands land on a box. Push off it to come back. Use a lower box over time.",
        marks: [{ on: "near.thigh", t: "Hamstrings", place: "tl" }],
        build: poseNordicBox,
      },
      {
        id: "nordic-negative",
        n: 5,
        stage: "Build",
        name: "Nordic negative",
        dose: "3 × 3–5, 3–5 sec down",
        cue: "Lower as slowly as you can, one line from knees to head. Catch with the hands, push back up.",
        marks: [{ on: "near.thigh", t: "Hamstrings", place: "tl" }],
        build: poseNordicCurl,
      },
      {
        id: "nordic-curl",
        n: 6,
        stage: "Build",
        name: "Nordic curl",
        dose: "3 × 3–5",
        cue: "Lower all the way, then pull back up with the hamstrings. Use the hands as little as you can.",
        marks: [
          { on: "near.thigh", t: "Hamstrings", place: "tl" },
        ],
        build: poseNordicCurl,
      },
    ],
  },
  {
    id: "dumbbells",
    title: "Dumbbells",
    kicker: "Upper body, no bench",
    target: "Chest, back, shoulders, arms",
    color: "#d81b60",
    ink: "#a0134a",
    exercises: [
      {
        id: "floor-press",
        n: 1,
        name: "Floor press",
        dose: "3 × 10",
        cue: "Lie down, knees bent. Press the weights over the chest. Lower until the upper arms touch the floor.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "tr", tone: "deep" },
        ],
        build: poseFloorPress,
      },
      {
        id: "bent-row",
        n: 2,
        name: "Bent-over row",
        dose: "3 × 10",
        cue: "Push the hips back, flat back. Pull the elbows toward the hips, then lower slowly.",
        marks: [
          { on: "chest", t: "Upper back", place: "tl" },
          { on: "near.upper", t: "Biceps", place: "ml", tone: "deep" },
        ],
        build: poseBentRow,
      },
      {
        id: "shoulder-press",
        n: 3,
        name: "Shoulder press",
        dose: "3 × 8",
        cue: "Start at shoulder height. Press up, lower slowly. Squeeze the glutes so the back doesn't arch.",
        marks: [{ on: "left.upper", t: "Shoulders", place: "ml" }],
        build: poseShoulderPress,
      },
      {
        id: "pullover",
        n: 4,
        name: "Floor pullover",
        dose: "3 × 10",
        cue: "Hold one weight in both hands over the chest. Reach it back slowly. Stop before the ribs lift.",
        marks: [{ on: "chest", t: "Lats", place: "top" }],
        build: posePullover,
      },
      {
        id: "side-raise",
        n: 5,
        name: "Side raise",
        dose: "3 × 10, light",
        cue: "Light weights. Lift the arms out to shoulder height, elbows soft. Lower slowly, no swinging.",
        marks: [{ on: "left.upper", t: "Shoulders", place: "tl" }],
        build: poseSideRaise,
      },
      {
        id: "hammer-curl",
        n: 6,
        name: "Hammer curl",
        dose: "3 × 10",
        cue: "Palms face each other, elbows by the ribs. Curl up, then take two seconds to lower.",
        marks: [{ on: "near.upper", t: "Biceps", place: "ml" }],
        build: poseHammerCurl,
      },
      {
        id: "press-back",
        n: 7,
        name: "Triceps press-back",
        dose: "3 × 10, light",
        cue: "Light weights. Hinge forward, elbows by the ribs. Straighten the arms behind you and squeeze.",
        marks: [{ on: "near.upper", t: "Triceps", place: "tl" }],
        build: poseDumbbellPressBack,
      },
      {
        id: "farmer-march",
        n: 8,
        name: "Farmer march",
        dose: "3 × 45 sec",
        cue: "A weight in each hand, shoulders back. Lift one knee, then the other. Stand tall, don't sway.",
        marks: [
          { on: "near.fore", t: "Grip", place: "ml" },
          { on: "abs", t: "Abs", place: "tl", tone: "deep" },
        ],
        build: poseFarmerMarch,
      },
    ],
  },
  {
    id: "incline-dumbbells",
    title: "Bench dumbbells",
    kicker: "Upper body, flat and incline",
    target: "Chest, back, shoulders, arms",
    color: "#b26a00",
    ink: "#7a4800",
    exercises: [
      {
        id: "incline-press",
        n: 1,
        name: "Incline press",
        dose: "3 × 8",
        cue: "Bench at 30–45°. Feet flat. Lower the weights beside the chest, then press up over the shoulders.",
        marks: [
          { on: "chest", t: "Upper chest", place: "bl" },
          { on: "near.upper", t: "Triceps", place: "tr", tone: "deep" },
        ],
        build: poseInclinePress,
      },
      {
        id: "chest-supported-row",
        n: 2,
        name: "Chest-supported row",
        dose: "3 × 10",
        cue: "Lie face down on the bench, legs long. Pull the elbows to the hips, squeeze, then lower slowly.",
        marks: [
          { on: "chest", t: "Upper back", place: "tl" },
        ],
        build: poseSupportedRow,
      },
      {
        id: "bench-y-raise",
        n: 3,
        name: "Face-down Y raise",
        dose: "3 × 8, light",
        cue: "Chest on the bench, thumbs up. Lift the arms into a Y, in line with the body. No shrugging.",
        marks: [
          { on: "chest", t: "Upper back", place: "tl" },
          { on: "near.upper", t: "Shoulders", place: "br", tone: "deep" },
        ],
        build: poseBenchYRaise,
      },
      {
        id: "incline-curl",
        n: 4,
        name: "Incline curl",
        dose: "3 × 8, light",
        cue: "Lie back and let the arms hang straight down. Curl up without moving the elbows. Lower slowly.",
        marks: [
          { on: "near.upper", t: "Biceps", place: "ml" },
        ],
        build: poseInclineCurl,
      },
      {
        id: "incline-triceps",
        n: 5,
        name: "Incline triceps extension",
        dose: "3 × 8, light",
        cue: "Arms up over the shoulders. Bend only the elbows to lower beside the head, then straighten.",
        marks: [
          { on: "near.upper", t: "Triceps", place: "tr" },
        ],
        build: poseInclineTriceps,
      },
      {
        id: "seated-press",
        n: 6,
        name: "Seated shoulder press",
        dose: "3 × 8",
        cue: "Bench almost upright, back against it. Press from the shoulders to straight arms. Lower slowly.",
        marks: [
          { on: "near.upper", t: "Shoulders", place: "tr" },
        ],
        build: poseSeatedPress,
      },
      {
        id: "single-arm-row",
        n: 7,
        name: "Single-arm dumbbell row",
        aka: "one-arm row, lawn mower row",
        dose: "3 × 10 each side",
        cue: "Bench flat. Same-side hand and knee on it, back flat. Pull the elbow to the hip, then lower slowly.",
        marks: [
          { on: "chest", t: "Lats, upper back", place: "tl" },
          { on: "near.upper", t: "Biceps", place: "br", tone: "deep" },
        ],
        build: poseSingleArmRow,
      },
    ],
  },
  {
    id: "cable-machine",
    title: "Cable machine",
    kicker: "Two adjustable pulleys",
    target: "Full body",
    color: "#2e9e5b",
    ink: "#1c6b3c",
    exercises: [
      {
        id: "lat-pulldown",
        n: 1,
        stage: "High pulley",
        name: "Kneeling pulldown",
        dose: "3 × 10",
        cue: "Pulleys at the top, a handle in each hand. Kneel facing the machine. Pull the elbows to the ribs.",
        marks: [{ on: "chest", t: "Lats", place: "tl" }],
        build: posePulldown,
      },
      {
        id: "straight-arm-pulldown",
        n: 2,
        stage: "High pulley",
        name: "Straight-arm pulldown",
        dose: "3 × 10, light",
        cue: "Pulley at the top, rope or bar. Arms long, elbows soft. Sweep the hands down to the thighs.",
        marks: [
          { on: "chest", t: "Lats", place: "tl" },
        ],
        build: poseStraightArm,
      },
      {
        id: "rope-pushdown",
        n: 3,
        stage: "High pulley",
        name: "Rope pushdown",
        dose: "3 × 10",
        cue: "Pulley at the top, rope on. Elbows stay by the ribs. Push down until straight, rise slowly.",
        marks: [{ on: "near.upper", t: "Triceps", place: "ml" }],
        build: poseRopePushdown,
      },
      {
        id: "rope-crunch",
        n: 4,
        stage: "High pulley",
        name: "Kneeling rope crunch",
        dose: "3 × 10",
        cue: "Pulley at the top. Hold the rope by the head. Curl the ribs toward the hips. Hips stay still.",
        marks: [{ on: "abs", t: "Abs", place: "tl" }],
        build: poseRopeCrunch,
      },
      {
        id: "cable-fly",
        n: 5,
        stage: "High pulley",
        name: "High-to-low cable fly",
        dose: "3 × 10, light",
        cue: "Pulleys at the top, facing away. Elbows soft. Sweep the hands down and together in front of the hips.",
        marks: [{ on: "chest", t: "Chest", place: "tr" }],
        build: poseCableFly,
      },
      {
        id: "cable-press",
        n: 6,
        stage: "Chest height",
        name: "Standing chest press",
        dose: "3 × 10",
        cue: "Pulleys at chest height, facing away. One foot forward. Press straight ahead, return slowly.",
        marks: [
          { on: "chest", t: "Chest", place: "tl" },
          { on: "near.upper", t: "Triceps", place: "br", tone: "deep" },
        ],
        build: poseCablePress,
      },
      {
        id: "cable-row",
        n: 7,
        stage: "Chest height",
        name: "Standing row",
        dose: "3 × 10",
        cue: "Pulleys at chest height, facing the machine. Knees soft. Pull the elbows back, squeeze, return slowly.",
        marks: [{ on: "chest", t: "Upper back", place: "tl" }],
        build: poseCableRow,
      },
      {
        id: "cable-squat",
        n: 8,
        stage: "Low pulley",
        name: "Cable squat",
        dose: "3 × 10",
        cue: "Pulley at the bottom, rope in both hands. Sit back and down, chest tall. Push the floor away.",
        marks: [
          { on: "near.thigh", t: "Quads", place: "bl" },
          { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
        ],
        build: poseCableSquat,
      },
      {
        id: "pull-through",
        n: 9,
        stage: "Low pulley",
        name: "Cable pull-through",
        dose: "3 × 10",
        cue: "Pulley at the bottom, facing away, rope between the legs. Push the hips back, then stand and squeeze.",
        marks: [
          { on: "hip", t: "Glutes", place: "tl" },
          { on: "near.thigh", t: "Hamstrings", place: "mr", tone: "deep" },
        ],
        build: posePullThrough,
      },
      {
        id: "low-row",
        n: 10,
        stage: "Low pulley",
        name: "Low cable row",
        dose: "3 × 10",
        cue: "Pulleys at the bottom, facing the machine. Push the hips back, flat back. Pull the elbows to the hips.",
        marks: [
          { on: "chest", t: "Upper back", place: "tl" },
        ],
        build: poseLowRow,
      },
      {
        id: "cable-shoulder-press",
        n: 11,
        stage: "Low pulley",
        name: "Cable shoulder press",
        dose: "3 × 8",
        cue: "Pulleys at the bottom, facing away. Start with hands at the shoulders. Press up, ribs down.",
        marks: [
          { on: "left.upper", t: "Shoulders", place: "ml" },
        ],
        build: poseCableShoulderPress,
      },
      {
        id: "cable-side-raise",
        n: 12,
        stage: "Low pulley",
        name: "One-arm side raise",
        dose: "3 × 8 each, light",
        cue: "Pulley at the bottom, side on, handle in the far hand. Lift to shoulder height. Lower slowly.",
        marks: [
          { on: "right.upper", t: "Shoulders", place: "tr" },
        ],
        build: poseCableSideRaise,
      },
      {
        id: "y-raise",
        n: 13,
        stage: "Low pulley",
        name: "Cable Y raise",
        dose: "3 × 8, light",
        cue: "Face the machine, pulleys at the bottom. Hold each handle in the opposite hand. Lift up and out into a Y.",
        marks: [
          { on: "chest", t: "Upper back", place: "br" },
          { on: "left.upper", t: "Shoulders", place: "ml", tone: "deep" },
        ],
        build: poseYRaise,
      },
      {
        id: "overhead-triceps",
        n: 14,
        stage: "Low pulley",
        name: "Overhead triceps press",
        dose: "3 × 10",
        cue: "Pulley at the bottom, facing away, rope behind the head. Elbows stay high. Straighten the arms.",
        marks: [
          { on: "near.upper", t: "Triceps", place: "mr" },
        ],
        build: poseOverheadTriceps,
      },
      {
        id: "rope-curl",
        n: 15,
        stage: "Low pulley",
        name: "Rope curl",
        dose: "3 × 10",
        cue: "Pulley at the bottom, rope on. Elbows by the ribs. Curl up, then take two seconds to lower.",
        marks: [{ on: "near.upper", t: "Biceps", place: "ml" }],
        build: poseRopeCurl,
      },
    ],
  },
];

// Sessions: timed 30-minute workouts. Each move runs
// rounds × (work + rest) seconds, and the clock on each card comes from that.
function reuse(id, changes) {
  const source = categories.flatMap((category) => category.exercises).find((exercise) => exercise.id === id);
  return { ...source, stage: undefined, ...changes };
}

// Six steps up to a Bulgarian split squat. Most are cards from other sections,
// so they get their own ids here and share the form check through `move`.
function buildUp(info, moves) {
  const exercises = moves.map((move, i) => ({
    ...move, id: `${info.id}-${move.id}`, move: move.id, n: i + 1, stage: `Step ${i + 1}`,
  }));
  return { ...info, exercises };
}

const SPLIT_MARKS = [
  { on: "near.thigh", t: "Quads", place: "tr" },
  { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
];

categories.splice(categories.findIndex((category) => category.id === "lunges") + 1, 0, buildUp({
  id: "bulgarian",
  title: "Bulgarian build-up",
  kicker: "Stay on a step until it feels steady",
  target: "Quads, glutes, balance",
  color: "#6d8b3a",
  ink: "#4b6324",
}, [
  reuse("box-squat", {
    dose: "3 × 10",
    cue: "Sit back to a chair, touch it lightly, stand. Move on when 3 × 10 feels steady.",
  }),
  reuse("step-up", {
    dose: "3 × 8 each leg",
    cue: "Start with a low step. Push through the top foot. Move on when you can come down slowly.",
  }),
  reuse("reverse-lunge", {
    dose: "3 × 8 each leg",
    cue: "Step back, drop the back knee, stand up. Move on when you don't wobble.",
  }),
  {
    id: "held-split-squat",
    name: "Supported split squat",
    dose: "3 × 8 each leg",
    cue: "Rest one hand on a counter or wall. Feet stay put. Go straight down and up. Move on when the hand barely helps.",
    marks: SPLIT_MARKS,
    build: poseHeldSplitSquat,
  },
  {
    id: "low-split-squat",
    name: "Low-step split squat",
    dose: "3 × 6–8 each leg",
    cue: "Toes of the back foot on a low step. Most of the weight on the front leg. Move on at 3 × 8 each leg.",
    marks: SPLIT_MARKS,
    build: poseLowSplitSquat,
  },
  reuse("bulgarian-split-squat", {
    dose: "3 × 5–8 each leg",
    cue: "Back foot on a bench or sofa. Go only as low as you control. Hold a wall at first if you need to.",
  }),
]));

function session(info, moves) {
  let clock = 0;
  const exercises = moves.map(({ time: [rounds, work, rest], ...move }, i) => {
    const from = clock;
    clock += (rounds * (work + rest)) / 60;
    return {
      ...move,
      id: `${info.id}-${move.id}`,
      move: move.id,
      n: i + 1,
      stage: `Min ${from}–${clock}`,
      rounds,
      work,
      rest,
      dose: `${rounds} × ${work} sec, ${rest} sec rest`,
    };
  });
  return { ...info, kicker: `${clock} minutes, ${info.gear || "no equipment"}`, exercises };
}

const sessions = [
  session({
    id: "abs-30",
    title: "Abs",
    target: "Abs, obliques, glutes",
    note: "Light to medium effort. Do the cards in order. Stop a round early if your low back lifts or aches.",
    color: "#3b7dd8",
    ink: "#1f5aa8",
  }, [
    {
      id: "pelvic-tilt",
      name: "Pelvic tilt",
      time: [2, 45, 15],
      cue: "Knees bent. Breathe out and press the low back flat into the floor. Let go and repeat.",
      marks: [{ on: "abs", t: "Deep abs", place: "tl" }],
      build: posePelvicTilt,
    },
    reuse("glute-bridge", { time: [3, 40, 20] }),
    {
      id: "heel-tap",
      name: "Lying heel tap",
      time: [3, 40, 20],
      cue: "Knees over hips, low back flat. Lower one heel to the floor, bring it back, switch.",
      marks: [{ on: "abs", t: "Deep abs", place: "tl" }],
      build: poseHeelTap,
    },
    reuse("dead-bug", { time: [3, 40, 20] }),
    {
      id: "bird-dog",
      name: "Bird dog",
      time: [3, 40, 20],
      cue: "Reach one arm and the opposite leg. Pause, then switch. Hips stay level.",
      marks: [
        { on: "abs", t: "Abs", place: "br" },
        { on: "hip", t: "Glutes", place: "tl", tone: "deep" },
      ],
      build: poseBirdDog,
    },
    {
      id: "crunch",
      name: "Crunch",
      time: [3, 30, 30],
      cue: "Lift only the shoulder blades. Breathe out on the way up. Don't pull on the neck.",
      marks: [{ on: "abs", t: "Abs", place: "tr" }],
      build: poseCrunch,
    },
    reuse("forearm-plank", {
      time: [3, 20, 40],
      cue: "Stay on the knees, or lift them if 20 seconds feels easy. Squeeze the glutes, ribs down.",
    }),
    reuse("side-plank", {
      time: [4, 20, 40],
      cue: "Switch sides each round. Bend the knees and rest on them to make it easier.",
    }),
    reuse("twist-feet-down", { time: [3, 30, 30] }),
    {
      id: "standing-knee-lift",
      name: "Standing knee lift",
      time: [3, 30, 30],
      cue: "Stand tall, arms up. Lift one knee and pull the hands down to it. Switch sides. Easy pace.",
      marks: [{ on: "abs", t: "Abs", place: "tl" }],
      build: poseStandingKneeLift,
    },
  ]),
  session({
    id: "upper-30",
    title: "Upper body",
    target: "Chest, shoulders, upper back, triceps",
    note: "Built for weak push-ups: the wall first, then slow lowering from the knees. When all 4 wall rounds feel easy, use a kitchen counter.",
    color: "#ef5a3c",
    ink: "#c2412c",
  }, [
    {
      id: "arm-circle",
      name: "Arm circles",
      time: [2, 45, 15],
      cue: "Big, slow circles. Forward in round one, backward in round two.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: poseArmCircle,
    },
    {
      id: "shoulder-squeeze",
      name: "Shoulder blade squeeze",
      time: [2, 45, 15],
      cue: "Arms forward. Pull the elbows back and squeeze the shoulder blades for two seconds.",
      marks: [{ on: "chest", t: "Upper back", place: "tr" }],
      build: poseShoulderSqueeze,
    },
    {
      id: "wall-pushup",
      name: "Wall push-up",
      time: [4, 30, 30],
      cue: "Hands on the wall at chest height, body in one line. Step closer to make it easier.",
      marks: [
        { on: "chest", t: "Chest", place: "tr" },
        { on: "near.upper", t: "Triceps", place: "bl", tone: "deep" },
      ],
      build: poseWallPushup,
    },
    {
      id: "prone-pull",
      name: "Face-down pull",
      time: [3, 30, 30],
      cue: "Lie face down, arms long. Lift the chest a little and pull the elbows to the ribs.",
      marks: [{ on: "chest", t: "Upper back", place: "tl" }],
      build: posePronePull,
    },
    {
      id: "wall-slide",
      name: "Wall slide",
      time: [3, 40, 20],
      cue: "Back and arms on the wall. Slide the hands up, then pull the elbows down. Ribs stay down.",
      marks: [
        { on: "left.upper", t: "Shoulders", place: "ml" },
        { on: "chest", t: "Upper back", place: "br", tone: "deep" },
      ],
      build: poseWallSlide,
    },
    reuse("knee-pushup", {
      name: "Knee push-up, lower only",
      time: [4, 20, 40],
      cue: "Take 3–4 seconds to reach the floor. Don't press up: sit back to hands and knees, then repeat.",
    }),
    {
      id: "kneeling-tap",
      name: "Kneeling shoulder tap",
      time: [3, 30, 30],
      cue: "On hands and knees. Tap the opposite shoulder, then switch. Keep the hips still.",
      marks: [
        { on: "far.upper", t: "Shoulders", place: "br" },
        { on: "abs", t: "Abs", place: "tl", tone: "deep" },
      ],
      build: poseKneelingTap,
    },
    reuse("forearm-plank", {
      time: [3, 20, 40],
      cue: "Stay on the knees the whole time if you need to. Push the floor away with the forearms.",
    }),
    {
      id: "press-back",
      name: "Triceps press-back",
      time: [3, 30, 30],
      cue: "Hinge forward, elbows by the ribs. Straighten the arms behind you and squeeze.",
      marks: [{ on: "near.upper", t: "Triceps", place: "tl" }],
      build: posePressBack,
    },
    {
      id: "punches",
      name: "Shadow punches",
      time: [3, 40, 20],
      cue: "One foot forward, hands by the chin. Punch straight, pull back fast. Switch feet each round.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: posePunch,
    },
  ]),
  session({
    id: "dumbbell-30",
    title: "Dumbbells",
    gear: "a pair of dumbbells",
    target: "Chest, back, shoulders, arms",
    note: "Beginner level. Pick a weight that leaves two good reps in you when the time is up. Go lighter, or use no weight, for the side raise and press-back. Set the weights down to rest. Stop for any sharp pain.",
    color: "#d81b60",
    ink: "#a0134a",
  }, [
    {
      id: "arm-circle",
      name: "Arm circles",
      time: [2, 45, 15],
      cue: "Warm up with no weights. Big, slow circles. Forward in round one, backward in round two.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: poseArmCircle,
    },
    {
      id: "shoulder-squeeze",
      name: "Shoulder blade squeeze",
      time: [2, 45, 15],
      cue: "Still no weights. Arms forward, then pull the elbows back and squeeze for two seconds.",
      marks: [{ on: "chest", t: "Upper back", place: "tr" }],
      build: poseShoulderSqueeze,
    },
    reuse("floor-press", { time: [4, 30, 30] }),
    reuse("bent-row", { time: [4, 30, 30] }),
    reuse("shoulder-press", { time: [4, 30, 30] }),
    reuse("pullover", { time: [3, 30, 30] }),
    reuse("side-raise", { time: [3, 30, 30] }),
    reuse("hammer-curl", { time: [3, 30, 30] }),
    reuse("press-back", { time: [3, 30, 30] }),
    reuse("farmer-march", { time: [2, 45, 15] }),
  ]),
  session({
    id: "incline-30",
    title: "Incline bench dumbbells",
    gear: "a pair of dumbbells and an adjustable bench",
    target: "Chest, back, shoulders, arms",
    note: "Beginner level. Set the bench to 30–45° and leave it there until the seated press, then raise it almost upright. Tap Pause while you do. Check that the bench is locked and can't roll. Go lighter than on the floor press, and lighter still for the Y raise, curl, and triceps. Keep two good reps in you. Stop for any sharp pain.",
    color: "#b26a00",
    ink: "#7a4800",
  }, [
    {
      id: "arm-circle",
      name: "Arm circles",
      time: [2, 45, 15],
      cue: "Warm up with no weights. Big, slow circles. Forward in round one, backward in round two.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: poseArmCircle,
    },
    {
      id: "shoulder-squeeze",
      name: "Shoulder blade squeeze",
      time: [2, 45, 15],
      cue: "Still no weights. Arms forward, then pull the elbows back and squeeze for two seconds.",
      marks: [{ on: "chest", t: "Upper back", place: "tr" }],
      build: poseShoulderSqueeze,
    },
    reuse("incline-press", { time: [4, 30, 30] }),
    reuse("chest-supported-row", { time: [4, 30, 30] }),
    reuse("bench-y-raise", { time: [3, 30, 30] }),
    reuse("incline-curl", { time: [3, 30, 30] }),
    reuse("incline-triceps", { time: [3, 30, 30] }),
    reuse("seated-press", { time: [4, 30, 30] }),
    reuse("incline-pushup", {
      time: [3, 20, 40],
      cue: "Hands on something high and solid, like a counter or wall. Body in one line. Stop before the form slips.",
    }),
    reuse("farmer-march", { time: [2, 45, 15] }),
  ]),
  session({
    id: "cable-30",
    title: "Cable machine",
    gear: "cable machine, handles, and rope",
    target: "Full body",
    note: "Beginner level. Slide the bench out of the way. The pulleys go from high, to chest height, to low, so you only move them twice. Tap Pause while you do. Check that the pin clicks in before you pull. Start with a light plate and keep two good reps in you. Stop for any sharp pain.",
    color: "#2e9e5b",
    ink: "#1c6b3c",
  }, [
    {
      id: "march",
      name: "Standing march",
      time: [2, 45, 15],
      cue: "Warm up. Lift one knee, then the other, and swing the arms.",
      marks: [{ on: "near.thigh", t: "Hip flexors", place: "tr" }],
      build: poseMarch,
    },
    reuse("lat-pulldown", { time: [4, 30, 30] }),
    reuse("rope-pushdown", { time: [3, 30, 30] }),
    reuse("rope-crunch", { time: [3, 30, 30] }),
    reuse("cable-press", { time: [4, 30, 30] }),
    reuse("cable-row", { time: [4, 30, 30] }),
    reuse("cable-squat", { time: [3, 30, 30] }),
    reuse("pull-through", { time: [4, 30, 30] }),
    reuse("rope-curl", { time: [3, 30, 30] }),
  ]),
  session({
    id: "cable-upper-30",
    title: "Cable upper body",
    gear: "cable machine, handles, and rope",
    target: "Chest, back, shoulders, arms",
    note: "Beginner level. Slide the bench out of the way. The pulleys go from high, to chest height, to low. Tap Pause while you move them, and check that the pin clicks in. Use the lightest plates for the straight-arm pulldown, fly, and Y raise. Keep two good reps in you. Stop for any sharp pain.",
    color: "#5c6bc0",
    ink: "#3a4a9f",
  }, [
    {
      id: "arm-circle",
      name: "Arm circles",
      time: [2, 45, 15],
      cue: "Warm up. Big, slow circles. Forward in round one, backward in round two.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: poseArmCircle,
    },
    reuse("lat-pulldown", { time: [3, 30, 30] }),
    reuse("straight-arm-pulldown", { time: [3, 30, 30] }),
    reuse("cable-fly", { time: [3, 30, 30] }),
    reuse("cable-press", { time: [4, 30, 30] }),
    reuse("cable-row", { time: [4, 30, 30] }),
    reuse("cable-shoulder-press", { time: [3, 30, 30] }),
    reuse("y-raise", { time: [3, 30, 30] }),
    reuse("overhead-triceps", { time: [3, 30, 30] }),
    reuse("rope-curl", { time: [2, 30, 30] }),
  ]),
  session({
    id: "stretch-30",
    music: "calm",
    title: "Stretch",
    target: "Hips, legs, back, shoulders",
    note: "Ease into each hold and keep breathing. Feel a pull, never a sharp pain. Use the 15 seconds to switch sides.",
    color: "#7e57c2",
    ink: "#5b3a9e",
  }, [
    {
      id: "cat-cow",
      name: "Cat-cow",
      time: [2, 45, 15],
      cue: "On hands and knees. Breathe in and let the belly drop. Breathe out and round the back.",
      marks: [{ on: "chest", t: "Spine", place: "tl" }],
      build: poseCatCow,
    },
    {
      id: "childs-pose",
      name: "Child's pose",
      time: [2, 45, 15],
      cue: "Sit the hips back to the heels. Reach the arms long and breathe slowly.",
      marks: [{ on: "chest", t: "Back, lats", place: "tl" }],
      build: poseChildsPose,
    },
    {
      id: "cobra",
      name: "Cobra",
      time: [2, 45, 15],
      cue: "Lie face down, hands by the chest. Press up only until the belly stretches. Hips stay down.",
      marks: [{ on: "abs", t: "Abs", place: "tl" }],
      build: poseCobra,
    },
    reuse("hip-flexor-stretch", {
      time: [4, 45, 15],
      cue: "Back knee down. Squeeze that glute and shift forward. Switch sides each round.",
    }),
    {
      id: "quad-stretch",
      name: "Standing quad stretch",
      time: [4, 45, 15],
      cue: "One hand on a wall. Pull the heel up behind you, knees together. Switch legs each round.",
      marks: [{ on: "near.thigh", t: "Quads", place: "br" }],
      build: poseQuadStretch,
    },
    {
      id: "calf-stretch",
      name: "Wall calf stretch",
      time: [4, 45, 15],
      cue: "Back leg straight, heel down. Bend the front knee and lean in. Switch legs each round.",
      marks: [{ on: "far.shin", t: "Calves", place: "tr" }],
      build: poseCalfStretch,
    },
    {
      id: "cross-body",
      name: "Cross-body shoulder stretch",
      time: [2, 45, 15],
      cue: "Pull one arm across the chest. Shoulder stays down. Switch arms each round.",
      marks: [{ on: "right.upper", t: "Rear shoulder", place: "tr" }],
      build: poseCrossBody,
    },
    {
      id: "seated-fold",
      name: "Seated forward fold",
      time: [3, 45, 15],
      cue: "Legs long, soft knees. Reach for the shins or feet, wherever you can hold and breathe.",
      marks: [
        { on: "near.thigh", t: "Hamstrings", place: "bl" },
        { on: "chest", t: "Back", place: "tl", tone: "deep" },
      ],
      build: poseSeatedFold,
    },
    {
      id: "lying-figure-4",
      name: "Lying figure-4",
      time: [4, 45, 15],
      cue: "Ankle over the opposite knee. Pull that thigh toward you. Switch sides each round.",
      marks: [{ on: "hip", t: "Glutes", place: "br" }],
      build: poseLyingFigure4,
    },
    {
      id: "knees-to-chest",
      name: "Knees to chest",
      time: [3, 45, 15],
      cue: "Hug both knees in. Let the low back relax into the floor. Slow breaths.",
      marks: [{ on: "abs", t: "Low back", place: "tl" }],
      build: poseKneesToChest,
    },
  ]),
  session({
    id: "roller-30",
    music: "calm",
    title: "Foam roller",
    gear: "roller only",
    target: "Legs, glutes, upper back, abs",
    note: "Beginner level. Roll slowly with light pressure, using your hands and feet to take weight off. Stay off joints and the low back. Ease up if it hurts.",
    color: "#e6a817",
    ink: "#8f6408",
  }, [
    {
      id: "calf-roll",
      name: "Calf roll",
      time: [3, 30, 30],
      cue: "Hands behind you, hips up. Roll from the ankle to just below the knee.",
      marks: [{ on: "near.shin", t: "Calves", place: "tr" }],
      build: poseCalfRoll,
    },
    {
      id: "hamstring-roll",
      name: "Hamstring roll",
      time: [3, 30, 30],
      cue: "Roller under the thighs. Roll from above the knee to below the glutes.",
      marks: [{ on: "near.thigh", t: "Hamstrings", place: "tr" }],
      build: poseHamstringRoll,
    },
    reuse("glute-roll", {
      time: [4, 30, 30],
      cue: "Ankle on the knee. Slow rolls through the glute. Switch sides each round.",
    }),
    {
      id: "quad-roll",
      name: "Quad roll",
      time: [3, 20, 40],
      cue: "Face down on the forearms, abs tight. Roll from the hips to just above the knees.",
      marks: [{ on: "near.thigh", t: "Quads", place: "tl" }],
      build: poseQuadRoll,
    },
    {
      id: "outer-thigh-roll",
      name: "Outer thigh roll",
      time: [4, 20, 40],
      cue: "On your side. Put the top foot on the floor in front to take weight off. Switch sides each round.",
      marks: [{ on: "right.thigh", t: "Outer thigh", place: "tl" }],
      build: poseOuterThighRoll,
    },
    reuse("thoracic-roll", { time: [3, 30, 30] }),
    {
      id: "roller-angel",
      name: "Roller angel",
      time: [2, 45, 15],
      cue: "Lie along the roller, head and hips on it. Sweep the arms from hips to overhead. Short roller? Use the floor.",
      marks: [{ on: "chest", t: "Chest", place: "tr" }],
      build: poseRollerAngel,
    },
    {
      id: "roller-bridge",
      name: "Roller bridge",
      time: [3, 20, 40],
      cue: "Feet on the roller. Lift the hips without letting it roll, then lower slowly.",
      marks: [
        { on: "hip", t: "Glutes", place: "tl" },
        { on: "near.thigh", t: "Hamstrings", place: "tr", tone: "deep" },
      ],
      build: poseRollerBridge,
    },
    {
      id: "kneeling-rollout",
      name: "Kneeling rollout",
      time: [3, 20, 40],
      cue: "Hands on the roller. Roll out a few inches with a flat low back, then pull back.",
      marks: [{ on: "abs", t: "Abs", place: "tl" }],
      build: poseKneelingRollout,
    },
    {
      id: "roller-wall-slide",
      name: "Roller wall slide",
      time: [2, 45, 15],
      cue: "Stand and hold the roller against a wall. Roll it up as high as is easy, then back down.",
      marks: [{ on: "near.upper", t: "Shoulders", place: "tr" }],
      build: poseRollerWallSlide,
    },
  ]),
  session({
    id: "machine-30",
    title: "Ab machine",
    gear: "folding ab machine and a chair",
    target: "Abs, chest, triceps, glutes",
    note: "Beginner level. Use the lowest setting, the same on both sides, and check the pins are locked. Once a day at most. Stop if anything hurts.",
    color: "#1e9bd7",
    ink: "#0f6696",
  }, [
    {
      id: "march",
      name: "Standing march",
      time: [2, 45, 15],
      cue: "Warm up off the machine. Lift one knee, then the other, and swing the arms.",
      marks: [{ on: "near.thigh", t: "Hip flexors", place: "tr" }],
      build: poseMarch,
    },
    {
      id: "half-sit-up",
      name: "Half sit-up",
      time: [3, 30, 30],
      cue: "Sit on the pad, bar across your back. Lean back halfway, then curl up. Hands off your neck.",
      marks: [{ on: "abs", t: "Abs", place: "tr" }],
      build: poseMachineHalfSitup,
    },
    {
      id: "sit-up",
      name: "Assisted sit-up",
      time: [4, 20, 40],
      cue: "Lean back slowly as far as you control. Let the bar help you back up. Breathe out as you rise.",
      marks: [{ on: "abs", t: "Abs", place: "tr" }],
      build: poseMachineSitup,
    },
    {
      id: "bar-push-down",
      name: "Seated bar push-down",
      time: [3, 30, 30],
      cue: "Sit on the pad, hands on the bar behind you. Push it down, then let it rise slowly.",
      marks: [{ on: "near.upper", t: "Triceps", place: "tl" }],
      build: poseMachinePushDown,
    },
    {
      id: "ab-tuck",
      name: "Chair ab tuck",
      time: [3, 30, 30],
      cue: "Sit on a sturdy chair, feet on the bar. Press it down, then let the knees rise slowly, belly tight.",
      marks: [{ on: "abs", t: "Lower abs", place: "tl" }],
      build: poseMachineTuck,
    },
    {
      id: "push-up",
      name: "Assisted push-up",
      time: [4, 20, 40],
      cue: "Bar under the chest, hands wide on the floor, knees down. Lower slowly; the bar helps lift you.",
      marks: [
        { on: "chest", t: "Chest", place: "tl" },
        { on: "near.upper", t: "Triceps", place: "mr", tone: "deep" },
      ],
      build: poseMachinePushup,
    },
    {
      id: "bridge",
      name: "Hip bridge on the bar",
      time: [3, 30, 30],
      cue: "Hips on the bar, hands and feet on the floor. Squeeze the glutes to lift, then lower slowly.",
      marks: [{ on: "hip", t: "Glutes", place: "tr" }],
      build: poseMachineBridge,
    },
    {
      id: "kneeling-press",
      name: "Kneeling press-down",
      time: [3, 30, 30],
      cue: "Kneel behind the machine, hands on the bar. Press it down, then let it rise slowly.",
      marks: [{ on: "near.upper", t: "Arms", place: "tr" }],
      build: poseMachineKneelingPress,
    },
    {
      id: "scissor-kick",
      name: "Scissor kick",
      time: [3, 20, 40],
      cue: "Lean on the forearms, calves on the bar. Lift one leg, lower it, then switch. Small lifts are fine.",
      marks: [{ on: "abs", t: "Abs", place: "tl" }],
      build: poseMachineScissor,
    },
    {
      id: "lean-hold",
      name: "Lean-back hold",
      time: [2, 20, 40],
      cue: "Bar across your back. Lean back a little and hold still. Keep breathing.",
      marks: [{ on: "abs", t: "Abs", place: "tr" }],
      build: poseMachineLeanHold,
    },
  ]),
  session({
    id: "nordic-30",
    title: "Nordic prep",
    gear: "knee pad, towel, box, and heavy sofa",
    target: "Hamstrings, glutes, abs",
    note: "Beginner level. Do it once or twice a week with two days between, as the hamstrings get sore. Hook the ankles under something that can't tip or slide. Stop for any sharp pain behind the thigh or knee.",
    color: "#00838f",
    ink: "#005662",
  }, [
    {
      id: "march",
      name: "Standing march",
      time: [2, 45, 15],
      cue: "Warm up. Lift one knee, then the other, and swing the arms.",
      marks: [{ on: "near.thigh", t: "Hip flexors", place: "tr" }],
      build: poseMarch,
    },
    reuse("glute-bridge", { time: [3, 30, 30] }),
    reuse("wall-hinge", { time: [3, 30, 30] }),
    reuse("nordic-lean", { time: [4, 20, 40] }),
    reuse("nordic-box", {
      time: [4, 20, 40],
      cue: "Two or three slow ones each round. Hands land on a sturdy box or firm stacked cushions. Push off to come back.",
    }),
    reuse("hamstring-walkout", { time: [4, 20, 40] }),
    reuse("towel-slide", { time: [4, 20, 40] }),
    reuse("dead-bug", { time: [3, 30, 30] }),
    reuse("forearm-plank", {
      time: [3, 20, 40],
      cue: "Knees down is fine. Squeeze the glutes: this is the straight line you need in a Nordic.",
    }),
  ]),
  session({
    id: "bulgarian-30",
    title: "Bulgarian prep",
    gear: "chair and low step",
    target: "Quads, glutes, balance",
    note: "Beginner level. Do it once or twice a week with two days between. One leg per round, then switch. Use a chair and step that can't slide, and keep a wall or counter in reach. Go less deep if your knees hurt, and stop if the pain stays.",
    color: "#6d8b3a",
    ink: "#4b6324",
  }, [
    {
      id: "march",
      name: "Standing march",
      time: [2, 45, 15],
      cue: "Warm up. Lift one knee, then the other, and swing the arms.",
      marks: [{ on: "near.thigh", t: "Hip flexors", place: "tr" }],
      build: poseMarch,
    },
    reuse("glute-bridge", { time: [3, 30, 30] }),
    reuse("box-squat", {
      time: [3, 30, 30],
      cue: "Sit back to a chair, touch it lightly, stand. Slow on the way down.",
    }),
    reuse("step-up", {
      time: [4, 30, 30],
      cue: "Low step. Push through the top foot and come down slowly. Switch legs each round.",
    }),
    reuse("bulgarian-held-split-squat", {
      id: "held-split-squat",
      time: [4, 30, 30],
      cue: "One hand on a counter or wall. Feet stay put. Straight down and up. Switch legs each round.",
    }),
    reuse("bulgarian-low-split-squat", {
      id: "low-split-squat",
      time: [4, 20, 40],
      cue: "Back toes on a low step. Hold a wall if you like. Too hard? Back foot on the floor. Switch each round.",
    }),
    reuse("wall-hinge", { time: [3, 30, 30] }),
    reuse("reverse-lunge", {
      time: [4, 30, 30],
      cue: "Step back, drop the back knee, stand up. Hold a wall if you wobble. Switch legs each round.",
    }),
    reuse("dead-bug", { time: [3, 30, 30] }),
  ]),
];

const groups = [...categories, ...sessions];

// mids are in-between poses for the animation only, start to finish.
function phases(base, start, finish, mids = []) {
  return {
    start: figure({ ...base, ...start, marks: [] }),
    finish: figure({ ...base, ...finish }),
    keys: [start, ...mids, finish].map((pose) => ({ ...base, ...pose, marks: [] })),
    marks: base.marks,
  };
}

function poseLateralWalk(color, marks, marker) {
  return phases({
    view: "front",
    color,
    marks,
    marker,
    hip: [130, 100],
    stance: 15,
    plant: 182,
    floor: 186,
    left: { abd: 24, knee: 36, out: 42, elbow: 6 },
    right: { abd: 20, knee: 32, out: 38, elbow: 4 },
    behind(j, ink) {
      return cableRig([16, j.left.ankle[1] - 6], j.left.ankle, ink);
    },
  }, {
    stance: 8,
    left: { abd: 8, knee: 16, out: 12, elbow: 4 },
    right: { abd: 8, knee: 16, out: 12, elbow: 4 },
  }, {});
}

function poseForwardWalk(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 110],
    torso: 8,
    plant: 182,
    floor: 186,
    near: { hip: 34, knee: 16, shoulder: -22, elbow: 18, foot: 6 },
    far: { hip: -26, knee: 14, shoulder: 32, elbow: 16, foot: 4 },
    behind(j, ink) {
      return cableRig([14, j.far.ankle[1] - 28], j.far.ankle, ink);
    },
  }, {
    torso: 2,
    near: { hip: 8, knee: 8, shoulder: 6, elbow: 8, foot: 2 },
    far: { hip: 4, knee: 6, shoulder: 4, elbow: 6, foot: 2 },
  }, {});
}

function poseSquatJump(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 96],
    torso: -6,
    gap: 3,
    float: 22,
    floor: 190,
    near: { hip: 36, knee: 70, shoulder: 168, elbow: 6, foot: 34 },
    far: { hip: 24, knee: 74, shoulder: 160, elbow: 4, foot: 38 },
  }, {
    float: 0,
    torso: 12,
    near: { hip: 48, knee: 78, shoulder: -28, elbow: 20, foot: 8 },
    far: { hip: 40, knee: 74, shoulder: -22, elbow: 16, foot: 8 },
  }, {}, [{
    float: 6,
    torso: 0,
    near: { hip: 2, knee: 4, shoulder: 150, elbow: 4, foot: 40 },
    far: { hip: -2, knee: 4, shoulder: 146, elbow: 4, foot: 40 },
  }]);
}

function posePogo(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 100],
    torso: 2,
    floor: 190,
    gap: 3,
    near: { hip: 2, knee: 4, shoulder: 12, elbow: 80, foot: 36 },
    far: { hip: -2, knee: 4, shoulder: 6, elbow: 80, foot: 36 },
  }, {}, {
    float: 16,
    near: { hip: 0, knee: 2, shoulder: 18, elbow: 70, foot: 50 },
    far: { hip: -3, knee: 2, shoulder: 10, elbow: 70, foot: 50 },
  });
}

function poseASkip(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 100],
    torso: 2,
    floor: 190,
    gap: 3,
    near: { hip: 30, knee: 34, shoulder: 30, elbow: 70, foot: 30 },
    far: { hip: -6, knee: 6, shoulder: -24, elbow: 70, foot: 24 },
  }, {}, {
    float: 8,
    near: { hip: 88, knee: 96, shoulder: -34, elbow: 70, foot: 10 },
    far: { hip: -4, knee: 6, shoulder: 50, elbow: 80, foot: 34 },
  });
}

function poseSnapDown(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 100],
    torso: 0,
    floor: 190,
    gap: 3,
    near: { hip: 0, knee: 0, shoulder: 172, elbow: 0, foot: 40 },
    far: { hip: -2, knee: 0, shoulder: 168, elbow: 0, foot: 40 },
  }, {}, {
    torso: 30,
    near: { hip: 42, knee: 72, shoulder: -34, elbow: 12, foot: 4 },
    far: { hip: 36, knee: 66, shoulder: -28, elbow: 10, foot: 4 },
  });
}

function poseSplitJump(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 108],
    torso: 0,
    floor: 190,
    gap: 4,
    near: { hip: 82, knee: 86, shoulder: -24, elbow: 30, foot: 0 },
    far: { hip: -14, knee: 76, shoulder: 26, elbow: 30, foot: 150 },
  }, {}, {
    near: { hip: -14, knee: 76, shoulder: 26, elbow: 30, foot: 150 },
    far: { hip: 82, knee: 86, shoulder: -24, elbow: 30, foot: 0 },
  }, [{
    float: 24,
    near: { hip: 34, knee: 40, shoulder: 0, elbow: 30, foot: 30 },
    far: { hip: 28, knee: 50, shoulder: 0, elbow: 30, foot: 40 },
  }]);
}

function poseLateralBound(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [118, 100],
    torso: 28,
    plant: 188,
    float: 26,
    floor: 190,
    gap: 4,
    near: { hip: 48, knee: 36, shoulder: 55, elbow: 8, foot: 28 },
    far: { hip: -36, knee: 18, shoulder: -30, elbow: 12, foot: 20 },
  }, {
    torso: 18,
    float: 0,
    near: { hip: 36, knee: 62, shoulder: -20, elbow: 16, foot: 6 },
    far: { hip: 10, knee: 20, shoulder: 8, elbow: 8, foot: 4 },
  }, {});
}

function poseThoracicRoll(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: -1,
    hip: [168, 150],
    torso: 91,
    plant: 176,
    floor: 180,
    farLeg: false,
    farArm: false,
    near: { hip: -100, knee: -70, shoulder: 150, elbow: -110, foot: 12 },
    behind(j, ink, floorY) {
      const back = along(j.shoulder, j.hip, 0.35);
      return roller(back[0], floorY - 15, 15);
    },
  }, {
    torso: 46,
    near: { hip: -108, knee: -40, shoulder: 130, elbow: -110, foot: 8 },
  }, {});
}

function poseGluteRoll(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [118, 132],
    torso: -28,
    plant: 180,
    floor: 184,
    gap: 4,
    near: { hip: 104, knee: 109, shoulder: 40, elbow: 30, foot: 0 },
    far: { hip: 125, knee: 150, foot: 20 },
    farArm: false,
    behind(j, ink, floorY) {
      return roller(j.hip[0] + 4, floorY - 15, 15);
    },
  }, {
    torso: -20,
    near: { hip: 104, knee: 107, shoulder: 30, elbow: 30, foot: 0 },
    far: { hip: 128, knee: 152, foot: 20 },
  }, {});
}

function poseBroadJump(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [112, 108],
    torso: 36,
    plant: 188,
    float: 28,
    floor: 190,
    near: { hip: 42, knee: 48, shoulder: 62, elbow: 6, foot: 30 },
    far: { hip: -28, knee: 22, shoulder: -18, elbow: 8, foot: 18 },
  }, {
    torso: 48,
    float: 0,
    near: { hip: 28, knee: 42, shoulder: -36, elbow: 18, foot: 6 },
    far: { hip: 18, knee: 36, shoulder: -28, elbow: 14, foot: 6 },
  }, {});
}

function poseClapPushup(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: -1,
    hip: [150, 108],
    torso: 67,
    plant: 168,
    floor: 176,
    gap: 7,
    farLeg: false,
    near: { hip: -67, knee: 0, shoulder: 0, elbow: 0, foot: 20 },
    far: { shoulder: -4, elbow: 0 },
  }, {}, {
    torso: 58,
    near: { hip: -58, knee: 0, shoulder: 18, elbow: 24, foot: 20 },
    far: { shoulder: 14, elbow: 28 },
  });
}

function poseHipRoll(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: -1,
    hip: [146, 128],
    torso: 80,
    plant: 174,
    floor: 178,
    farLeg: false,
    farArm: false,
    near: { hip: -99, knee: -65, shoulder: 0, elbow: 90, foot: 18 },
    behind(j, ink, floorY) {
      return medball(j.hip[0] + 2, floorY - 16, 16);
    },
  }, {
    torso: 88,
    near: { hip: -84, knee: -30, shoulder: 0, elbow: 90, foot: 10 },
  }, {});
}

function poseFigure4(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [124, 118],
    torso: 30,
    floor: 184,
    gap: 2,
    farArm: false,
    near: { hip: 101, knee: 103, shoulder: 30, elbow: 12, foot: 0 },
    far: { hip: 125, knee: 150, foot: 20 },
    behind(j, ink, floorY) {
      return medball(j.hip[0] - 2, floorY - 16, 16);
    },
  }, {
    torso: 2,
    near: { hip: 101, knee: 103, shoulder: 18, elbow: 12, foot: 0 },
    far: { hip: 125, knee: 150, foot: 20 },
  }, {});
}

function poseDoubleClam(color, marks, marker) {
  // Front view laid on the right side, head on the bottom arm. Left is the top leg.
  return phases({
    view: "front",
    color,
    marks,
    marker,
    turn: 90,
    lie: true,
    hip: [130, 100],
    stance: 7,
    floor: 186,
    left: { abd: 0, knee: -28, out: 20, elbow: 30, foot: 120 },
    right: { abd: 0, knee: 28, out: 180, elbow: -160, foot: 60 },
  }, {}, {
    left: { abd: 34, knee: 56, out: 20, elbow: 30, foot: 60 },
  }, [{
    left: { abd: 16, knee: 14, out: 20, elbow: 30, foot: 90 },
  }]);
}

function poseHipFlexor(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [118, 110],
    torso: 0,
    floor: 186,
    gap: 4,
    near: { hip: 85, knee: 87, shoulder: 4, elbow: 10, foot: 0 },
    far: { hip: -10, knee: 80, shoulder: 2, elbow: 8, foot: 170 },
  }, {}, {
    torso: -6,
    near: { hip: 88, knee: 90, shoulder: 170, elbow: 6, foot: 0 },
    far: { hip: -22, knee: 68, shoulder: 166, elbow: 6, foot: 170 },
  });
}

function poseCossack(color, marks, marker) {
  return phases({
    view: "front",
    color,
    marks,
    marker,
    hip: [130, 100],
    stance: 14,
    floor: 186,
    left: { abd: 22, knee: 0, out: 12, elbow: 4, foot: 0 },
    right: { abd: 22, knee: 0, out: 12, elbow: 4, foot: 0 },
  }, {}, {
    left: { abd: 54, knee: 0, out: 30, elbow: 70, foot: 0 },
    right: { abd: 70, knee: 100, out: 30, elbow: 70, foot: 0 },
  });
}

function poseBridge(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    lie: true,
    hip: [140, 120],
    torso: -98,
    floor: 186,
    gap: 4,
    near: { hip: 128, knee: 135, shoulder: 93, elbow: 0, foot: 0 },
    far: { hip: 124, knee: 131, shoulder: 92, elbow: 0, foot: 0 },
  }, {}, {
    torso: -105,
    near: { hip: 110, knee: 120, shoulder: 85, elbow: 0, foot: 0 },
    far: { hip: 106, knee: 116, shoulder: 84, elbow: 0, foot: 0 },
  });
}

function poseSwing(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    grip: true,
    face: 1,
    hip: [108, 112],
    torso: 52,
    plant: 182,
    floor: 186,
    gap: 5,
    near: { hip: 18, knee: 24, shoulder: 8, elbow: 4, foot: 4 },
    far: { hip: 6, knee: 18, shoulder: 4, elbow: 2, foot: 2 },
    front(j) {
      return kettlebell(j.near.wrist[0], j.near.wrist[1] - 2, 0.9);
    },
  }, {}, {
    torso: 6,
    near: { hip: -8, knee: 8, shoulder: 150, elbow: 8, foot: 2 },
    far: { hip: -4, knee: 6, shoulder: 148, elbow: 6, foot: 2 },
  });
}

function poseGoblet(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    grip: true,
    face: 1,
    hip: [112, 116],
    torso: 6,
    plant: 182,
    floor: 186,
    farArm: false,
    near: { hip: 52, knee: 58, shoulder: 78, elbow: 108, foot: 2 },
    far: { hip: 40, knee: 55, foot: 2 },
    front(j) {
      return kettlebell(j.near.wrist[0] + 2, j.near.wrist[1] - 4, 0.86);
    },
  }, {
    torso: 2,
    near: { hip: 8, knee: 8, shoulder: 70, elbow: 100, foot: 0 },
    far: { hip: 6, knee: 6, foot: 0 },
  }, {});
}

// Planks: the forearms or hands sit at the toes' height, so both touch the floor.
const PLANK_LEGS = { hip: -82, knee: 0, foot: 70 };
const FOREARMS = { shoulder: 0, elbow: 90 };

function poseDeadBug(color, marks, marker) {
  const table = { hip: 180, knee: 90, foot: 0 };
  return phases({
    color,
    marks,
    marker,
    face: 1,
    lie: true,
    hip: [140, 120],
    torso: -89,
    floor: 186,
    gap: 4,
    near: { ...table, shoulder: 180, elbow: 0 },
    far: { ...table, shoulder: 180, elbow: 0 },
  }, {}, {
    near: { ...table, shoulder: 275, elbow: 0 },
    far: { hip: 98, knee: 0, foot: 0, shoulder: 180, elbow: 0 },
  });
}

function poseForearmPlank(color, marks, marker) {
  const knees = { hip: -81, knee: 9, foot: 180 };
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [110, 120],
    floor: 186,
    gap: 4,
  }, {
    torso: 62,
    near: { ...knees, ...FOREARMS },
    far: { ...knees, ...FOREARMS },
  }, {
    torso: 82,
    near: { ...PLANK_LEGS, ...FOREARMS },
    far: { ...PLANK_LEGS, ...FOREARMS },
  }, [{
    torso: 74,
    near: { hip: -82, knee: 6, foot: 140, ...FOREARMS },
    far: { hip: -82, knee: 6, foot: 140, ...FOREARMS },
  }]);
}

function poseSidePlank(color, marks, marker) {
  // Front view tipped onto the right forearm. Left is the top side.
  return phases({
    view: "front",
    color,
    marks,
    marker,
    turn: 74,
    lie: true,
    hip: [130, 100],
    stance: 4,
    floor: 186,
    right: { abd: 0, knee: 0, out: 74, elbow: -90, foot: 106 },
  }, {
    left: { abd: 0, knee: 0, out: 20, elbow: 120, foot: 74 },
  }, {
    left: { abd: 0, knee: 0, out: 106, elbow: 0, foot: 74 },
  });
}

function poseShoulderTap(color, marks, marker) {
  const legs = { hip: -72, knee: 0, foot: 75 };
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [110, 120],
    torso: 72,
    floor: 186,
    gap: 6,
    far: { ...legs, shoulder: 0, elbow: 0 },
  }, {
    near: { ...legs, shoulder: 0, elbow: 0 },
  }, {
    near: { ...legs, shoulder: -25, elbow: 165 },
  });
}

function posePlankUpDown(color, marks, marker) {
  const legs = { hip: -72, knee: 0, foot: 75 };
  return phases({
    color,
    marks,
    marker,
    face: 1,
    hip: [110, 120],
    floor: 186,
    gap: 4,
  }, {
    torso: 82,
    near: { ...PLANK_LEGS, ...FOREARMS },
    far: { ...PLANK_LEGS, ...FOREARMS },
  }, {
    torso: 72,
    near: { ...legs, shoulder: 0, elbow: 0 },
    far: { ...legs, shoulder: 0, elbow: 0 },
  }, [{
    torso: 77,
    near: { hip: -77, knee: 0, foot: 72, ...reach(8, 42) },
    far: { hip: -77, knee: 0, foot: 72, shoulder: 0, elbow: 57 },
  }]);
}

// Twists sit on the floor, so the body rests on its hips like a lying pose.
const SEAT = { face: 1, lie: true, hip: [110, 130], floor: 186, gap: 4 };
const HEELS_DOWN = { hip: 140, knee: 110, foot: 0 };
const FEET_UP = { hip: 125, knee: 35, foot: 0 };
const HANDS_CHEST = { shoulder: 60, elbow: 70 };
const HANDS_FLOOR = { shoulder: 34, elbow: 0 };

function poseVSit(color, marks, marker) {
  return phases({ ...SEAT, color, marks, marker }, {
    torso: -10,
    near: { ...HEELS_DOWN, shoulder: 90, elbow: 0 },
    far: { ...HEELS_DOWN, shoulder: 90, elbow: 0 },
  }, {
    torso: -38,
    near: { ...FEET_UP, shoulder: 95, elbow: 0 },
    far: { ...FEET_UP, shoulder: 95, elbow: 0 },
  });
}

function poseTwistFeetDown(color, marks, marker) {
  return phases({ ...SEAT, color, marks, marker, torso: -35 }, {
    near: { ...HEELS_DOWN, ...HANDS_CHEST },
    far: { ...HEELS_DOWN, ...HANDS_CHEST },
  }, {
    twist: 55,
    near: { ...HEELS_DOWN, ...HANDS_FLOOR },
    far: { ...HEELS_DOWN, ...HANDS_FLOOR },
  });
}

function poseTwistFeetUp(color, marks, marker) {
  return phases({ ...SEAT, color, marks, marker, torso: -38 }, {
    near: { ...FEET_UP, ...HANDS_CHEST },
    far: { ...FEET_UP, ...HANDS_CHEST },
  }, {
    twist: 55,
    near: { ...FEET_UP, ...HANDS_FLOOR },
    far: { ...FEET_UP, ...HANDS_FLOOR },
  });
}

function poseMedballTwist(color, marks, marker) {
  return phases({
    ...SEAT,
    grip: true,
    color,
    marks,
    marker,
    torso: -38,
    front(j) {
      const at = along(j.near.wrist, j.far.wrist, 0.5);
      return medball(at[0] + 4 * (j.scale || 1), at[1] - 3 * (j.scale || 1), 10 * (j.scale || 1), at[2]);
    },
  }, {
    near: { ...FEET_UP, ...HANDS_CHEST },
    far: { ...FEET_UP, ...HANDS_CHEST },
  }, {
    twist: 55,
    near: { ...FEET_UP, ...HANDS_FLOOR },
    far: { ...FEET_UP, ...HANDS_FLOOR },
  });
}

// Push-ups: top, halfway, and bottom from one solve, so the hands stay put.
// Hands sit just under the shoulder; elbows tuck back toward the feet.
const ON_TOES = (t) => ({ hip: -t, knee: 0, foot: 75 });
const ON_KNEES = (t) => ({ hip: -t, knee: 90 - t, foot: 180 });
const ARMS_TOP = { shoulder: -2, elbow: 0 };
const ARMS_MID = { shoulder: -45, elbow: 90 };
const ARMS_LOW = { shoulder: -58, elbow: 119 };

function pushupPhases(base, legs, [top, mid, low]) {
  const pose = (t, arms) => ({ torso: t, near: { ...legs(t), ...arms }, far: { ...legs(t), ...arms } });
  return phases({ face: 1, hip: [110, 120], floor: 186, gap: 5, ...base },
    pose(top, ARMS_TOP), pose(low, ARMS_LOW), [pose(mid, ARMS_MID)]);
}

function poseInclinePushup(color, marks, marker) {
  return pushupPhases({
    color,
    marks,
    marker,
    behind(j, ink, floorY) {
      return box(j.near.wrist[0] + 4, j.near.wrist[1] + 3 * (j.scale || 1), floorY);
    },
  }, ON_TOES, [54, 62.8, 68.5]);
}

function poseKneePushup(color, marks, marker) {
  return pushupPhases({ color, marks, marker }, ON_KNEES, [51, 63, 71.5]);
}

function posePushup(color, marks, marker) {
  return pushupPhases({ color, marks, marker }, ON_TOES, [71, 78.8, 84]);
}

function poseDeclinePushup(color, marks, marker) {
  return pushupPhases({
    color,
    marks,
    marker,
    ground: "hands",
    behind(j, ink, floorY) {
      return box(j.near.ankle[0] + 2, j.near.toe[1] + 3 * (j.scale || 1), floorY);
    },
  }, ON_TOES, [89, 96.5, 101.5]);
}

// Pull-ups: every pose puts the hands on the same bar, and the floor hangs a
// fixed drop below it, so the body moves and the bar stays put.
const HANG_LEGS = { near: { hip: -6, knee: 50, foot: 40 }, far: { hip: -2, knee: 46, foot: 40 } };

function hangSpec(hip, torso, arms) {
  return {
    hip,
    torso,
    near: { ...HANG_LEGS.near, ...arms },
    far: { ...HANG_LEGS.far, ...arms },
  };
}

const DEAD_HANG = hangSpec([128, 141], 0, { shoulder: 178, elbow: 0 });
const HALF_PULL = hangSpec([131.3, 127.9], -4, { shoulder: 139, elbow: 82 });
const CHIN_OVER = hangSpec([134.7, 105.5], -8, { shoulder: 112.4, elbow: 140.5 });

function onBar(color, marks, marker) {
  return {
    color,
    marks,
    marker,
    face: 1,
    ground: "bar",
    floor: 186,
    gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return pullBar(j.near.wrist, floorY, j.near.wrist[0] - 52 * s, s);
    },
  };
}

function poseDeadHang(color, marks, marker) {
  const toes = { hip: 0, knee: 0, foot: 60, shoulder: 178, elbow: 0 };
  return phases(onBar(color, marks, marker), {
    hip: [128, 141],
    torso: 0,
    near: toes,
    far: { ...toes, hip: -2 },
  }, DEAD_HANG);
}

function poseScapularPull(color, marks, marker) {
  return phases(onBar(color, marks, marker), DEAD_HANG,
    hangSpec([129.4, 140.4], -6, { shoulder: 172, elbow: 4 }));
}

function poseNegativePullup(color, marks, marker) {
  return phases(onBar(color, marks, marker), CHIN_OVER, DEAD_HANG, [HALF_PULL]);
}

function posePullup(color, marks, marker) {
  return phases(onBar(color, marks, marker), DEAD_HANG, CHIN_OVER, [HALF_PULL]);
}

function poseInvertedRow(color, marks, marker) {
  // Heels stay on the floor and the body pivots up to a hip-height bar.
  const row = (hip, torso, arms) => {
    const legs = { hip: -torso, knee: 0, foot: -80 };
    return { hip, torso, near: { ...legs, ...arms }, far: { ...legs, ...arms } };
  };
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return pullBar(j.near.wrist, floorY, j.near.wrist[0], s);
    },
  }, row([128.4, 141], 82.5, { shoulder: 213, elbow: 0 }),
  row([120.9, 117.6], 62, { shoulder: 315, elbow: -143 }),
  [row([125.7, 129], 72.25, { shoulder: 271, elbow: -99.5 })]);
}

// Squats: each pose is placed so the front ankle stays on one spot, so the
// feet stay planted while the hips move.
const SQ_ARMS_DOWN = { shoulder: 0, elbow: 10 };
const SQ_ARMS_OUT = { shoulder: 90, elbow: 0 };

function squatPose(hip, torso, legs, arms) {
  return { hip, torso, near: { ...legs, foot: 0, ...arms }, far: { ...legs, foot: 0, ...arms } };
}

const SQ_STAND = squatPose([130, 101], 0, { hip: 0, knee: 0 }, SQ_ARMS_DOWN);

function poseWallSit(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    behind(j, ink, floorY) {
      return wall(j.near.ankle[0] - 43 * (j.scale || 1), floorY);
    },
  }, squatPose([94.1, 111.1], 0, { hip: 31.4, knee: 0 }, SQ_ARMS_DOWN),
  squatPose([94, 137], 0, { hip: 90, knee: 90 }, SQ_ARMS_DOWN),
  [squatPose([89.7, 120.6], 0, { hip: 60.7, knee: 45 }, SQ_ARMS_DOWN)]);
}

function poseBoxSquat(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return box(j.near.ankle[0] - 34 * s, floorY - 39 * s, floorY);
    },
  }, SQ_STAND,
  squatPose([99.8, 136.2], 30, { hip: 88, knee: 98 }, SQ_ARMS_OUT),
  [squatPose([107.6, 112.2], 16, { hip: 46, knee: 52 }, { shoulder: 50, elbow: 0 })]);
}

function poseAirSquat(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, floor: 186 }, SQ_STAND,
    squatPose([106.6, 143.2], 36, { hip: 96, knee: 118 }, SQ_ARMS_OUT),
    [squatPose([109.3, 114.6], 18, { hip: 50, knee: 62 }, { shoulder: 50, elbow: 0 })]);
}

// Split stances: front leg near, back leg far, both feet fixed by the solve.
function splitPose(hip, torso, front, back, backFoot) {
  return {
    hip,
    torso,
    near: { ...front, foot: 0, ...SQ_ARMS_DOWN },
    far: { ...back, foot: backFoot, ...SQ_ARMS_DOWN },
  };
}

function poseSplitSquat(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    splitPose([96, 112], 0, { hip: 42.8, knee: 26 }, { hip: 4, knee: 79.8 }, 60),
    splitPose([96, 138], 0, { hip: 91.5, knee: 94.9 }, { hip: -2.9, knee: 120.1 }, 60),
    [splitPose([96, 125], 0, { hip: 70.5, knee: 70.4 }, { hip: 5, knee: 103.5 }, 60)]);
}

// The same stance with the back foot raised. The feet stay put and the hips
// travel straight down; arms come from the hip height.
function splitStance(hipY, raise, arms) {
  return {
    hip: [96, hipY],
    torso: 0,
    near: { ...step(34, 170 - hipY), foot: 0, ...SQ_ARMS_DOWN },
    far: { ...step(-38.5, 157 - raise - hipY), foot: 60, ...SQ_ARMS_DOWN, ...arms },
  };
}

function poseHeldSplitSquat(color, marks, marker) {
  const pose = (hipY) => splitStance(hipY, 0, reach(28, 154 - hipY));
  return phases({
    color, marks, marker, face: 1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return box(j.far.wrist[0] + s, j.far.wrist[1] + 3 * s, floorY, 34 * s, j.far.wrist[2], 12);
    },
  }, pose(112), pose(138), [pose(125)]);
}

function poseLowSplitSquat(color, marks, marker) {
  const pose = (hipY) => splitStance(hipY, 16);
  return phases({
    color, marks, marker, face: 1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return box(j.far.toe[0] - 9 * s, j.far.toe[1] + 3 * s, floorY, 36 * s);
    },
  }, pose(111), pose(136), [pose(124)]);
}

function poseBulgarianSquat(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      const foot = j.far;
      return box((foot.ankle[0] + foot.toe[0]) / 2, Math.max(foot.ankle[1], foot.toe[1]) + 3 * s, floorY);
    },
  }, splitPose([95, 111], 8, { hip: 36.6, knee: 12.4 }, { hip: -0.2, knee: 118.8 }, 172),
  splitPose([95, 138], 8, { hip: 91.6, knee: 93.3 }, { hip: -44.3, knee: 129 }, 172),
  [splitPose([95, 124.5], 8, { hip: 69.6, knee: 67.5 }, { hip: -18, knee: 129.2 }, 172)]);
}

// Lunges: angles come from a two-bone solve, so each planted foot stays on
// its spot and only the stepping foot moves.
const LUNGE_ARMS = { shoulder: 0, elbow: 10 };

function lungePose(hip, torso, near, far, arms = {}) {
  return {
    hip,
    torso,
    near: { ...near, ...LUNGE_ARMS, ...arms.near },
    far: { ...far, ...LUNGE_ARMS, ...arms.far },
  };
}

// Front foot flat at the ankle spot, back foot up on its toes.
const LUNGE_LOW = lungePose([96, 138], 0, { hip: 91.5, knee: 94.9, foot: 0 }, { hip: -2.9, knee: 120.1, foot: 60 });
const DRIVE_ARMS = { near: { shoulder: 60, elbow: 70 }, far: { shoulder: -30, elbow: 60 } };

function poseStepUp(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return box((j.near.ankle[0] + j.near.toe[0]) / 2 - 2 * s, floorY - 40 * s, floorY, 40);
    },
  }, lungePose([108, 104], 10, { hip: 85.1, knee: 110, foot: 0 }, { hip: 9.3, knee: 36.1, foot: 0 }),
  { ...lungePose([130, 68], 0, { hip: 0, knee: 0, foot: 0 }, { hip: 85, knee: 90, foot: 30 }, DRIVE_ARMS), lift: 33 },
  [{ ...lungePose([122, 84], 5, { hip: 45.6, knee: 78.1, foot: 0 }, { hip: -10, knee: 50, foot: 40 }), lift: 23 }]);
}

function poseReverseLunge(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    lungePose([130, 101], 0, { hip: 0, knee: 0, foot: 0 }, { hip: 0, knee: 0, foot: 0 }),
    LUNGE_LOW,
    [lungePose([113, 116], 4, { hip: 50.6, knee: 69.8, foot: 0 }, { hip: -22, knee: 55, foot: 40 })]);
}

function poseForwardLunge(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    lungePose([59, 101], 0, { hip: 0, knee: 0, foot: 0 }, { hip: 0, knee: 0, foot: 0 }),
    LUNGE_LOW,
    [lungePose([78, 112], 4, { hip: 60, knee: 60, foot: 10 }, { hip: 24.9, knee: 85.2, foot: 30 })]);
}

function poseLungeKneeDrive(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    LUNGE_LOW,
    lungePose([128, 101], 0, { hip: 1.7, knee: 0, foot: 0 }, { hip: 90, knee: 90, foot: 30 }, DRIVE_ARMS),
    [lungePose([118, 112], 4, { hip: 41.1, knee: 61.8, foot: 0 }, { hip: 5, knee: 85, foot: 45 })]);
}

function poseWalkingLunge(color, marks, marker) {
  // The back foot swings through and becomes the front foot of the next lunge.
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    LUNGE_LOW,
    lungePose([171, 138], 0, { hip: -8, knee: 112.3, foot: 60 }, { hip: 92.3, knee: 81.8, foot: 0 }),
    [lungePose([140, 104], 2, { hip: 35, knee: 79.6, foot: 60 }, { hip: 50, knee: 80, foot: 20 })]);
}

// Deadlifts: the hips move and the feet stay planted; arms hang straight down
// so the weight rises and lowers in a straight line over the feet.
const HANG = { shoulder: 0, elbow: 0 };

function hingePose(hip, torso, legs, arms = HANG) {
  return { hip, torso, near: { ...legs, foot: 0, ...arms }, far: { ...legs, foot: 0, ...arms } };
}

const DL_STAND = hingePose([130, 101], 0, { hip: 0, knee: 0 });

function holdingBell(color, marks, marker) {
  return {
    color,
    marks,
    marker,
    grip: true, face: 1,
    floor: 186,
    front(j) {
      const s = j.scale || 1;
      return kettlebell(j.near.wrist[0], j.near.wrist[1] - 2 * s, 0.9 * s);
    },
  };
}

function poseWallHinge(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    behind(j, ink, floorY) {
      return wall(j.near.ankle[0] - 32 * (j.scale || 1), floorY);
    },
  }, DL_STAND,
  hingePose([106, 107.4], 65, { hip: 34.1, knee: 27.4 }),
  [hingePose([116, 104], 35, { hip: 23.5, knee: 24.2 })]);
}

function poseKbDeadlift(color, marks, marker) {
  return phases(holdingBell(color, marks, marker),
    hingePose([102.1, 132.9], 45, { hip: 82, knee: 95.6 }),
    DL_STAND,
    [hingePose([114.5, 127.9], 24, { hip: 66.8, knee: 99 })]);
}

function poseRdl(color, marks, marker) {
  return phases(holdingBell(color, marks, marker), DL_STAND,
    hingePose([100, 110], 70, { hip: 39.5, knee: 27.1 }),
    [hingePose([114, 104], 36, { hip: 23.4, knee: 20.4 })]);
}

function poseSingleLegRdl(color, marks, marker) {
  // Stand on the near leg; the far leg swings back in line with the torso.
  const pose = (hip, torso, stance, back) => ({
    hip,
    torso,
    near: { ...stance, foot: 0, ...HANG },
    far: { ...back, ...HANG },
  });
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    pose([128, 101], 4, { hip: 1.7, knee: 0 }, { hip: -15, knee: 40, foot: 40 }),
    pose([112, 104], 80, { hip: 22.4, knee: 15 }, { hip: -80, knee: 0, foot: 90 }),
    [pose([120, 102], 42, { hip: 13.2, knee: 10.1 }, { hip: -45, knee: 15, foot: 60 })]);
}

function poseBarbellDeadlift(color, marks, marker) {
  return phases({
    color,
    marks,
    marker,
    face: 1,
    floor: 186,
    behind(j) {
      const s = j.scale || 1;
      return plate(j.near.wrist[0], j.near.wrist[1], 22 * s);
    },
  }, hingePose([97.7, 132.5], 55, { hip: 82.5, knee: 88.4 }),
  DL_STAND,
  [hingePose([111.5, 130.4], 28, { hip: 72.8, knee: 101.5 })]);
}

// Session poses. reach() solves the shoulder and elbow that put the hand at
// (dx forward, dy down) from the shoulder, so hands stay on the floor or wall.
function twoBone(dx, dy, a, b) {
  const d = Math.min(Math.hypot(dx, dy), a + b - 0.01);
  const deg = 180 / Math.PI;
  return {
    line: Math.atan2(dx, dy) * deg,
    first: Math.acos((a * a + d * d - b * b) / (2 * a * d)) * deg,
    bend: 180 - Math.acos((a * a + b * b - d * d) / (2 * a * b)) * deg,
  };
}

function reach(dx, dy) {
  const { line, first, bend } = twoBone(dx, dy, BONE.upper, BONE.fore);
  return { shoulder: line - first, elbow: bend };
}

// The same for a foot, measured from the hip. The knee bends forward.
function step(dx, dy) {
  const { line, first, bend } = twoBone(dx, dy, BONE.thigh, BONE.shin);
  return { hip: line + first, knee: bend };
}

// Shoulder position from the hip, for a torso angle: [forward, down].
function shoulderAt(torso) {
  const [up, forward] = polar(torso, BONE.torso);
  return [forward, -up];
}

const KNEELING = { hip: 0, knee: 90, foot: 180 };
const ALL_FOURS = { ...KNEELING, shoulder: 0, elbow: 0 };

function poseCatCow(color, marks, marker) {
  return phases({
    color, marks, marker, face: 1, hip: [110, 120], torso: 69, floor: 186, gap: 4,
    near: ALL_FOURS,
    far: ALL_FOURS,
  }, { bend: -7, nod: -35 }, { bend: 12, nod: 45 });
}

function poseBirdDog(color, marks, marker) {
  return phases({
    color, marks, marker, face: 1, hip: [110, 120], torso: 69, floor: 186, gap: 4,
  }, { near: ALL_FOURS, far: ALL_FOURS }, {
    near: { ...KNEELING, shoulder: 105, elbow: 0 },
    far: { hip: -88, knee: 0, foot: 90, shoulder: 0, elbow: 0 },
  });
}

function poseKneelingTap(color, marks, marker) {
  return phases({
    color, marks, marker, face: 1, hip: [110, 120], torso: 69, floor: 186, gap: 6,
    far: ALL_FOURS,
  }, { near: ALL_FOURS }, { near: { ...KNEELING, shoulder: -25, elbow: 165 } });
}

function poseChildsPose(color, marks, marker) {
  // The knees and hands stay put while the hips travel back.
  const pose = (back, torso, more) => {
    const thigh = Math.asin(back / BONE.thigh) * 180 / Math.PI;
    const height = Math.sqrt(BONE.thigh ** 2 - back ** 2);
    const [x, y] = shoulderAt(torso);
    const limb = { hip: thigh, knee: thigh + 90, foot: 180, ...reach(62 + back - x, height - y - 1) };
    return { hip: [130 - back, 120], torso, near: limb, far: limb, ...more };
  };
  return phases({ color, marks, marker, face: 1, floor: 186, gap: 4 },
    pose(0, 73), pose(34, 86, { bend: 7, nod: 12 }), [pose(20, 78, { bend: 3, nod: 6 })]);
}

function poseCobra(color, marks, marker) {
  const pose = (torso, more) => {
    const [x, y] = shoulderAt(torso);
    const limb = { hip: -90, knee: 0, foot: 180, ...reach(40 - x, 3 - y) };
    return { torso, near: limb, far: limb, ...more };
  };
  return phases({ color, marks, marker, face: 1, lie: true, hip: [130, 120], floor: 186, gap: 4 },
    pose(82), pose(48, { bend: -6, nod: -20 }), [pose(65, { bend: -3, nod: -10 })]);
}

function posePronePull(color, marks, marker) {
  const legs = { hip: -90, knee: 0, foot: 180 };
  const pose = (torso, arms) => ({ torso, near: { ...legs, ...arms }, far: { ...legs, ...arms } });
  return phases({ color, marks, marker, face: 1, lie: true, hip: [130, 120], floor: 186, gap: 4 },
    pose(88, { shoulder: 92, elbow: 0 }),
    pose(76, { shoulder: 255, elbow: -155 }),
    [pose(80, { shoulder: 175, elbow: -70 })]);
}

function poseHeelTap(color, marks, marker) {
  const table = { hip: 180, knee: 90, foot: 0, shoulder: 90, elbow: 0 };
  return phases({
    color, marks, marker, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4,
    far: table,
  }, { near: table }, { near: { ...table, hip: 135 } });
}

const FEET_FLAT = { hip: 128, knee: 135, foot: 0 };

function poseCrunch(color, marks, marker) {
  // Hands stay behind the head, so the arms turn with the torso.
  const pose = (torso, more) => {
    const arms = { shoulder: 120 - torso, elbow: 123 };
    return { torso, near: { ...FEET_FLAT, ...arms }, far: { ...FEET_FLAT, ...arms }, ...more };
  };
  return phases({ color, marks, marker, face: 1, lie: true, hip: [140, 120], floor: 186, gap: 4 },
    pose(-89), pose(-70, { bend: 6, nod: 14 }));
}

function poseKneesToChest(color, marks, marker) {
  const start = { ...FEET_FLAT, shoulder: 90, elbow: 0 };
  const hug = { hip: 215, knee: 130, foot: 0, shoulder: 128, elbow: 0 };
  return phases({ color, marks, marker, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4 },
    { near: start, far: start }, { near: hug, far: hug });
}

function poseLyingFigure4(color, marks, marker) {
  // The near ankle rests on the far knee and follows it in.
  const pose = (thigh, knee, arms) => ({
    near: { hip: thigh + 55, knee: 117, foot: 20, ...arms },
    far: { hip: thigh, knee, foot: 0, ...arms },
  });
  return phases({ color, marks, marker, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4 },
    pose(128, 135, { shoulder: 90, elbow: 0 }),
    pose(168, 95, { shoulder: 112, elbow: 0 }));
}

function poseSeatedFold(color, marks, marker) {
  const legs = { hip: 90, knee: 0, foot: -80 };
  const pose = (torso, hand, more) => {
    const [x, y] = shoulderAt(torso);
    const limb = { ...legs, ...reach(hand - x, -8 - y) };
    return { torso, near: limb, far: limb, ...more };
  };
  return phases({ ...SEAT, color, marks, marker },
    pose(-2, 28), pose(52, 66, { bend: 9, nod: 18 }), [pose(25, 47, { bend: 4, nod: 9 })]);
}

function poseArmCircle(color, marks, marker) {
  const pose = (angle) => ({
    near: { hip: 0, knee: 0, foot: 0, shoulder: angle, elbow: 4 },
    far: { hip: 0, knee: 0, foot: 0, shoulder: angle, elbow: 4 },
  });
  return phases({ color, marks, marker, face: 1, hip: [130, 101], torso: 0, floor: 186, gap: 4 },
    pose(-30), pose(170), [pose(70)]);
}

// Facing a wall on the left, so the wall sits just past the hands.
function facingWall(color, marks, marker) {
  return {
    color, marks, marker, face: -1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      return wall(j.far.wrist[0] - 4 * (j.scale || 1), floorY);
    },
  };
}

function poseWallPushup(color, marks, marker) {
  // The body pivots at the ankles; the hands stay on one spot.
  const pose = (lean) => {
    const [up, forward] = polar(lean, 1);
    const leg = BONE.thigh + BONE.shin;
    const all = leg + BONE.torso;
    const limb = { hip: -lean, knee: 0, foot: 0, ...reach(76 - forward * all, up * all - 104) };
    return { hip: [150 - forward * leg, 101], torso: lean, near: limb, far: limb };
  };
  return phases(facingWall(color, marks, marker), pose(12), pose(25), [pose(19)]);
}

function poseQuadStretch(color, marks, marker) {
  const hold = { hip: 0, knee: 0, foot: 0, shoulder: 80, elbow: 0 };
  return phases({ ...facingWall(color, marks, marker), hip: [130, 101], torso: 0, far: hold }, {
    near: { hip: 0, knee: 0, foot: 0, shoulder: 0, elbow: 8 },
  }, {
    near: { hip: -8, knee: 155, foot: -100, ...reach(-17, 46) },
  }, [{
    near: { hip: -4, knee: 90, foot: -20, shoulder: -10, elbow: 6 },
  }]);
}

function poseCalfStretch(color, marks, marker) {
  // Both feet stay planted while the hips shift toward the wall.
  const pose = (shift, torso) => {
    const back = 26 + shift;
    const height = Math.sqrt((BONE.thigh + BONE.shin - 0.2) ** 2 - back ** 2);
    const [x, y] = shoulderAt(torso);
    const arms = reach(56 - shift - x, height - y - 104);
    return {
      hip: [130 - shift, 101],
      torso,
      near: { ...step(23 - shift, height), foot: 0, ...arms },
      far: { ...step(-back, height - 1), foot: 0, ...arms },
    };
  };
  return phases(facingWall(color, marks, marker), pose(0, 6), pose(12, 16));
}

function posePunch(color, marks, marker) {
  const guard = { shoulder: 35, elbow: 125 };
  const front = { hip: 18, knee: 18, foot: 0 };
  const back = { hip: -12, knee: 16, foot: 10 };
  return phases({
    color, marks, marker, face: 1, hip: [120, 101], torso: 4, floor: 186, gap: 5,
    far: { ...back, ...guard },
  }, { near: { ...front, ...guard } }, {
    torso: 9,
    near: { ...front, shoulder: 88, elbow: 0 },
  });
}

function posePelvicTilt(color, marks, marker) {
  const limb = { ...FEET_FLAT, shoulder: 90, elbow: 0 };
  return phases({
    color, marks, marker, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4, near: limb, far: limb,
  }, { bend: -7 }, { bend: 1 });
}

function poseStandingKneeLift(color, marks, marker) {
  const stand = { hip: 0, knee: 0, foot: 0 };
  const up = { shoulder: 165, elbow: 5 };
  const down = { shoulder: 45, elbow: 50 };
  return phases({ color, marks, marker, face: 1, hip: [130, 101], floor: 186, gap: 4 },
    { torso: 0, near: { ...stand, ...up }, far: { ...stand, ...up } },
    { torso: 6, bend: 3, near: { hip: 95, knee: 95, foot: 10, ...down }, far: { ...stand, ...down } });
}

function poseShoulderSqueeze(color, marks, marker) {
  const pose = (shoulder, elbow) => {
    const limb = { hip: 0, knee: 0, foot: 0, shoulder, elbow };
    return { near: limb, far: limb };
  };
  return phases({ color, marks, marker, face: 1, hip: [130, 101], torso: 0, floor: 186, gap: 4 },
    pose(82, 4), pose(-40, 125));
}

function posePressBack(color, marks, marker) {
  const pose = (elbow) => {
    const limb = { hip: 34, knee: 27, foot: 0, shoulder: -55, elbow };
    return { near: limb, far: limb };
  };
  return phases({ color, marks, marker, face: 1, hip: [110, 107], torso: 45, floor: 186, gap: 4 },
    pose(85), pose(-8));
}

const STAND_FRONT = { abd: 4, knee: 4, foot: 0 };

function poseWallSlide(color, marks, marker) {
  const pose = (out, elbow) => ({
    left: { ...STAND_FRONT, out, elbow },
    right: { ...STAND_FRONT, out, elbow },
  });
  return phases({
    view: "front", color, marks, marker, hip: [130, 100], stance: 8, floor: 186,
    behind(j, ink, floorY) {
      const w = 130 * (j.scale || 1);
      if (asSolid("backdrop", [j.hip[0], w, floorY])) return "";
      return `<rect x="${n(j.hip[0] - w / 2)}" y="16" width="${n(w)}" height="${n(floorY - 16)}" fill="#f1ece2"/>`;
    },
  }, pose(65, -100), pose(145, -25));
}

function poseCrossBody(color, marks, marker) {
  return phases({
    view: "front", color, marks, marker, hip: [130, 100], stance: 8, floor: 186,
  }, {
    left: { ...STAND_FRONT, out: 10, elbow: 4 },
    right: { ...STAND_FRONT, out: 10, elbow: 4 },
  }, {
    left: { ...STAND_FRONT, out: 25, elbow: 165 },
    right: { ...STAND_FRONT, out: -84, elbow: 0 },
  });
}

// Foam roller poses. Heights are above the hands or knees, which sit 10 above
// the floor line, so a limb resting on the 30-high roller is at ON_ROLLER.
const ON_ROLLER = 23;

function rollerAt(x, floorY, s) {
  return roller(x, floorY - 15 * s, 15 * s);
}

// The hands stay put and the roller travels half as far as the body on it.
function rollingUnder(offset) {
  return (j, ink, floorY) => {
    const s = j.scale || 1;
    const hand = (j.near || j.right).wrist;
    return rollerAt((j.hip[0] + hand[0]) / 2 + offset * s, floorY, s);
  };
}

function rollSeated(color, marks, marker, offset) {
  const torso = -54;
  const [x, y] = shoulderAt(torso);
  const pose = (ahead) => {
    const limb = { hip: 90, knee: 0, foot: -80, ...reach(-ahead - x, 22 - y) };
    return { hip: [100 + ahead, 120], near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, torso, ground: "hands", floor: 186, gap: 4, behind: rollingUnder(offset),
  }, pose(30), pose(46));
}

function poseCalfRoll(color, marks, marker) {
  return rollSeated(color, marks, marker, 73);
}

function poseHamstringRoll(color, marks, marker) {
  return rollSeated(color, marks, marker, 41);
}

function poseQuadRoll(color, marks, marker) {
  // The elbows stay put and the body rocks over them.
  const pose = (arm) => {
    const [down, forward] = polar(arm, BONE.upper);
    const torso = Math.acos((down - ON_ROLLER - 2) / BONE.torso) * 180 / Math.PI;
    const limb = { hip: -89, knee: 0, foot: 80, shoulder: arm, elbow: 90 - arm };
    return { hip: [160 - forward - shoulderAt(torso)[0], 120], torso, near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, ground: "hands", floor: 186, gap: 4, behind: rollingUnder(-55),
  }, pose(20), pose(-16));
}

function poseOuterThighRoll(color, marks, marker) {
  // Front view tipped onto the right forearm, legs level on the roller.
  const pose = (arm) => ({
    hip: [130 - polar(arm, BONE.upper)[1], 100],
    left: { abd: 13, knee: 0, out: 8, elbow: 10, foot: 77 },
    right: { abd: -13, knee: 0, out: 77 + arm, elbow: arm - 90, foot: 103 },
  });
  return phases({
    view: "front", color, marks, marker, turn: 77, stance: 4, ground: "hands", floor: 186, behind: rollingUnder(-54),
  }, pose(18), pose(-18));
}

function poseRollerAngel(color, marks, marker) {
  const legs = { ...step(35, 25), foot: 0 };
  const pose = (shoulder) => ({ near: { ...legs, shoulder, elbow: 0 }, far: { ...legs, shoulder, elbow: 0 } });
  return phases({
    color, marks, marker, face: 1, hip: [140, 120], torso: -90, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      // The roller seen from the side, under the spine from head to hips.
      const s = j.scale || 1;
      const left = j.head[0] - 8 * s;
      if (asSolid("longRoller", [left, j.hip[0] + 8 * s, floorY, 15 * s])) return "";
      return `<rect x="${n(left)}" y="${n(floorY - 30 * s)}" width="${n(j.hip[0] + 8 * s - left)}" height="${n(30 * s)}" rx="${n(4 * s)}" fill="#f4f0e6" stroke="${BODY}" stroke-width="2.4"/>`;
    },
  }, pose(92), pose(268), [pose(180)]);
}

function poseRollerBridge(color, marks, marker) {
  // Shoulders, arms, and the feet on the roller stay put; the hips rise.
  const pose = (torso) => {
    const [x, y] = shoulderAt(torso);
    const limb = { ...step(90 + x, 2 + y - ON_ROLLER), foot: -15, shoulder: 88, elbow: 0 };
    return { hip: [90 - x, 120 - y], torso, nod: -90 - torso, near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, ground: "hands", floor: 186, gap: 4,
    behind(j, ink, floorY) {
      return rollerAt(j.near.ankle[0] + 3 * (j.scale || 1), floorY, j.scale || 1);
    },
  }, pose(-90), pose(-118));
}

function poseKneelingRollout(color, marks, marker) {
  // The knees stay put; the hands ride the roller, `hand` ahead of them.
  const pose = (thigh, torso, hand) => {
    const [down, forward] = polar(thigh, BONE.thigh);
    const [x, y] = shoulderAt(torso);
    const limb = { hip: thigh, knee: thigh + 90, foot: 180, ...reach(hand + forward - x, down - y - ON_ROLLER) };
    return { hip: [110 - forward, 120 - down], torso, near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      return rollerAt(j.near.wrist[0] - 2 * (j.scale || 1), floorY, j.scale || 1);
    },
  }, pose(0, 60, 62), pose(-25, 78, 106));
}

function poseRollerWallSlide(color, marks, marker) {
  const pose = (up) => {
    const limb = { hip: 0, knee: 0, foot: 0, ...reach(30, -up) };
    return { near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: -1, hip: [150, 101], torso: 0, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      const x = j.near.wrist[0] - 18 * s;
      return wall(x - 15 * s, floorY) + roller(x, j.near.wrist[1], 15 * s);
    },
  }, pose(-6), pose(38));
}

function poseMarch(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, hip: [130, 101], torso: 0, floor: 186, gap: 4 }, {
    near: { hip: 0, knee: 0, foot: 0, shoulder: 20, elbow: 60 },
    far: { hip: 0, knee: 0, foot: 0, shoulder: -20, elbow: 60 },
  }, {
    near: { hip: 75, knee: 85, foot: 10, shoulder: -30, elbow: 60 },
    far: { hip: 0, knee: 0, foot: 0, shoulder: 45, elbow: 70 },
  });
}

// Ab machine poses. The bar turns on a hinge MACHINE_HINGE above the floor
// line, so its spot comes from the hinge and whatever it is pressed against.
const MACHINE_ARM = 46;
const MACHINE_HINGE = 8;

// Bar position from the hinge at an angle above the floor: [ahead, up].
function barAt(angle) {
  return polar(angle, MACHINE_ARM);
}

// The bar centre pressed against the line a to b, `gap` to its right as you
// go from a to b, one arm length from the hinge.
function barAgainst(a, b, gap, hinge, s) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const from = [a[0] - d[1] * gap * s - hinge[0], a[1] + d[0] * gap * s - hinge[1]];
  const half = from[0] * d[0] + from[1] * d[1];
  const rest = from[0] ** 2 + from[1] ** 2 - (MACHINE_ARM * s) ** 2;
  const t = -half + Math.sqrt(Math.max(0, half * half - rest));
  return [hinge[0] + from[0] + d[0] * t, hinge[1] + from[1] + d[1] * t];
}

// Draws the machine; at() gives the hinge x and the bar centre.
function withMachine(dir, at) {
  return (j, ink, floorY) => {
    const s = j.scale || 1;
    const y = floorY - MACHINE_HINGE * s;
    const { x, bar } = at(j, s, y);
    return abMachine([x, y], bar, floorY, dir, s);
  };
}

const ON_PAD = { face: 1, hip: [120, 130], ground: "hip", drop: 6, floor: 186, gap: 4 };
const PAD_LEGS = { ...step(48, 6), foot: 0 };

// Sitting on the pad with the bar across the back.
function machineSitup(color, marks, marker, lean) {
  const pose = (torso) => {
    const limb = { ...PAD_LEGS, shoulder: 45 - torso, elbow: 118 };
    return { torso, near: limb, far: limb };
  };
  return phases({
    ...ON_PAD, color, marks, marker,
    behind: withMachine(-1, (j, s, y) => {
      const x = j.hip[0] + 12 * s;
      return { x, bar: barAgainst(j.hip, j.shoulder, -13, [x, y], s) };
    }),
  }, pose(-6), pose(lean));
}

function poseMachineHalfSitup(color, marks, marker) {
  return machineSitup(color, marks, marker, -34);
}

function poseMachineSitup(color, marks, marker) {
  return machineSitup(color, marks, marker, -54);
}

function poseMachineLeanHold(color, marks, marker) {
  return machineSitup(color, marks, marker, -24);
}

function poseMachinePushDown(color, marks, marker) {
  const pose = (angle) => {
    const [back, up] = barAt(angle);
    const [x, y] = shoulderAt(12);
    const limb = { ...PAD_LEGS, ...reach(12 - back - x, 8 - up - 8 - y) };
    return { near: limb, far: limb };
  };
  return phases({
    ...ON_PAD, color, marks, marker, torso: 12,
    behind: withMachine(-1, (j, s) => ({
      x: j.hip[0] + 12 * s,
      bar: [j.near.wrist[0], j.near.wrist[1] + 8 * s],
    })),
  }, pose(50), pose(26));
}

function poseMachineTuck(color, marks, marker) {
  // Sitting on a chair with the feet on top of the bar.
  const pose = (angle) => {
    const [ahead, up] = barAt(angle);
    const [x, y] = shoulderAt(-14);
    const limb = { ...step(12 + ahead, 40 - up - 11), foot: 0, ...reach(-20 - x, 4 - y) };
    return { near: limb, far: limb };
  };
  const machine = withMachine(1, (j, s) => ({
    x: j.hip[0] + 12 * s,
    bar: [j.near.ankle[0], j.near.ankle[1] + 11 * s],
  }));
  return phases({
    color, marks, marker, face: 1, hip: [110, 120], torso: -14, ground: "hip", drop: 38, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return box(j.hip[0] - 12 * s, j.hip[1] + 6 * s, floorY, 40 * s) + machine(j, ink, floorY);
    },
  }, pose(50), pose(22));
}

function poseMachinePushup(color, marks, marker) {
  return pushupPhases({
    color, marks, marker,
    behind: withMachine(1, (j, s, y) => {
      const x = j.near.knee[0] + 25 * s;
      return { x, bar: barAgainst(j.hip, j.shoulder, 13, [x, y], s) };
    }),
  }, ON_KNEES, [51, 63, 71.5]);
}

function poseMachineBridge(color, marks, marker) {
  // Hands and feet stay put; the hips ride the bar around its hinge.
  const pose = (up, torso) => {
    const back = Math.sqrt(MACHINE_ARM ** 2 - (up - MACHINE_HINGE) ** 2);
    const height = up + 13 - 10;
    const [x, y] = shoulderAt(torso);
    const limb = { ...step(back + 10, height), foot: 0, ...reach(back - 91 - x, height - y) };
    return { hip: [170 - back, 140 - height], torso, near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, ground: "hands", floor: 186, gap: 4,
    behind: withMachine(-1, (j, s) => ({
      x: j.near.ankle[0] - 10 * s,
      bar: [j.hip[0], j.hip[1] + 13 * s],
    })),
  }, pose(20, -55), pose(34, -75));
}

function poseMachineKneelingPress(color, marks, marker) {
  const pose = (angle, torso) => {
    const [ahead, up] = barAt(angle);
    const [x, y] = shoulderAt(torso);
    const limb = { ...KNEELING, ...reach(20 + ahead - x, BONE.thigh - y - (MACHINE_HINGE + up + 8 - 10)) };
    return { torso, near: limb, far: limb };
  };
  return phases({
    color, marks, marker, face: 1, hip: [110, 120], floor: 186, gap: 4,
    behind: withMachine(1, (j, s) => ({
      x: j.near.knee[0] + 20 * s,
      bar: [j.near.wrist[0], j.near.wrist[1] + 8 * s],
    })),
  }, pose(50, 48), pose(24, 55));
}

function poseMachineScissor(color, marks, marker) {
  const rest = { hip: 112, knee: 0, foot: -60, ...FOREARMS };
  return phases({
    ...ON_PAD, color, marks, marker, torso: -52, far: rest,
    behind: withMachine(1, (j, s, y) => {
      const x = j.hip[0] + 13 * s;
      const rest = j.near.ankle[1] > j.far.ankle[1] ? j.near : j.far;
      return { x, bar: barAgainst(rest.hip, rest.ankle, 11, [x, y], s) };
    }),
  }, { near: rest }, { near: { ...rest, hip: 138 } });
}

// Nordic curl poses. The shoulders and arms stay on the floor in the bridges;
// `foot` is how far the heels are from the shoulders.
function heelBridge(torso, foot, toes) {
  const [x, y] = shoulderAt(torso);
  const limb = { ...step(foot + x, 2 + y), foot: toes, shoulder: 88, elbow: 0 };
  return { hip: [90 - x, 120 - y], torso, nod: -90 - torso, near: limb, far: limb };
}

function poseHamstringWalkout(color, marks, marker) {
  return phases({ color, marks, marker, face: 1, ground: "hands", floor: 186, gap: 4 },
    heelBridge(-114, 72, 0), heelBridge(-106, 103, -35), [heelBridge(-111, 88, -20)]);
}

function poseTowelSlide(color, marks, marker) {
  return phases({
    color, marks, marker, face: 1, ground: "hands", floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      if (asSolid("pad", [j.near.ankle[0] - 13 * s, floorY - 3 * s, 28 * s, 3 * s, ink])) return "";
      return `<rect x="${n(j.near.ankle[0] - 13 * s)}" y="${n(floorY - 5 * s)}" width="${n(28 * s)}" height="${n(4 * s)}" rx="2" fill="${ink}" opacity="0.45"/>`;
    },
  }, heelBridge(-114, 72, -30), heelBridge(-99, 113, -60), [heelBridge(-109, 93, -45)]);
}

// A sofa with the ankles hooked under its front edge.
function sofaOver(ankle, floorY, s) {
  const x = ankle[0] - 36 * s;
  if (asSolid("sofa", [x, floorY])) return "";
  return `<rect x="${n(x + 3 * s)}" y="${n(floorY - 16 * s)}" width="${n(5 * s)}" height="${n(16 * s)}" fill="#b9b1a3"/><rect x="${n(x)}" y="${n(floorY - 46 * s)}" width="${n(46 * s)}" height="${n(30 * s)}" rx="${n(5 * s)}" fill="#ece6da" stroke="#b9b1a3" stroke-width="1.6"/>`;
}

// The body pivots at the knees as one straight line.
function nordicPose(lean, arms) {
  const [up, forward] = polar(lean, BONE.thigh);
  const limb = { ...ON_KNEES(lean), ...(arms || { shoulder: 45 - lean, elbow: 118 }) };
  return { hip: [110 + forward, 156 - up], torso: lean, near: limb, far: limb };
}

function nordicPhases(base, start, finish, mids) {
  return phases({
    face: 1, floor: 186, gap: 4,
    behind: (j, ink, floorY) => sofaOver(j.near.ankle, floorY, j.scale || 1),
    ...base,
  }, start, finish, mids);
}

function poseNordicLean(color, marks, marker) {
  return nordicPhases({ color, marks, marker }, nordicPose(0), nordicPose(22));
}

function poseNordicBox(color, marks, marker) {
  return nordicPhases({
    color, marks, marker,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return sofaOver(j.near.ankle, floorY, s) + box(j.near.knee[0] + 82 * s, floorY - 34 * s, floorY, 36 * s);
    },
  }, nordicPose(0), nordicPose(50, reach(10, 28)), [nordicPose(28, { shoulder: 25, elbow: 80 })]);
}

function poseNordicCurl(color, marks, marker) {
  return nordicPhases({ color, marks, marker },
    nordicPose(0), nordicPose(74, reach(12, 23)), [nordicPose(40, { shoulder: 10, elbow: 85 })]);
}

// Dumbbell poses. The weight sits in the hand, square to the forearm.
function inHand(limb, s, color) {
  const [x, y] = [limb.wrist[0] - limb.elbow[0], limb.wrist[1] - limb.elbow[1]];
  return dumbbell(limb.wrist, (Math.atan2(y, x) * 180) / Math.PI + 90, s, color);
}

const DUMBBELLS = {
  behind: (j) => inHand(j.far, j.scale || 1, FAR),
  front: (j) => inHand(j.near, j.scale || 1),
};

const bothSides = (limb) => ({ near: limb, far: limb });

function poseFloorPress(color, marks, marker) {
  const pose = (shoulder, elbow) => bothSides({ ...FEET_FLAT, shoulder, elbow });
  return phases({
    color, marks, marker, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4,
    behind: (j) => endOn(j.far, j.scale || 1),
    front: (j) => endOn(j.near, j.scale || 1),
  }, pose(85, 95), pose(180, 0));
}

function posePullover(color, marks, marker) {
  const pose = (shoulder) => bothSides({ ...FEET_FLAT, shoulder, elbow: 8 });
  return phases({
    color, marks, marker, grip: true, face: 1, lie: true, hip: [140, 120], torso: -89, floor: 186, gap: 4,
    front(j) {
      const { elbow, wrist } = j.near;
      const deg = (Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) * 180) / Math.PI;
      return dumbbell(along(elbow, wrist, 1.3).slice(0, 2), deg, j.scale || 1);
    },
  }, pose(176), pose(250));
}

function bentOver(color, marks, marker, start, finish) {
  const legs = { hip: 34, knee: 27, foot: 0 };
  return phases({ color, marks, marker, face: 1, hip: [110, 107], torso: 45, floor: 186, gap: 4, ...DUMBBELLS },
    bothSides({ ...legs, ...start }), bothSides({ ...legs, ...finish }));
}

function poseBentRow(color, marks, marker) {
  return bentOver(color, marks, marker, { shoulder: 0, elbow: 0 }, { shoulder: -62, elbow: 72 });
}

function poseDumbbellPressBack(color, marks, marker) {
  return bentOver(color, marks, marker, { shoulder: -55, elbow: 85 }, { shoulder: -55, elbow: -8 });
}

function frontArms(out, elbow) {
  const limb = { ...STAND_FRONT, out, elbow };
  return { left: limb, right: limb };
}

function poseShoulderPress(color, marks, marker) {
  return phases({
    view: "front", color, marks, marker, hip: [130, 100], stance: 8, floor: 186,
    front: (j) => inHand(j.left, j.scale || 1) + inHand(j.right, j.scale || 1),
  }, frontArms(60, -120), frontArms(165, -15));
}

function poseSideRaise(color, marks, marker) {
  return phases({
    view: "front", color, marks, marker, hip: [130, 100], stance: 8, floor: 186,
    front: (j) => endOn(j.left, j.scale || 1) + endOn(j.right, j.scale || 1),
  }, frontArms(10, -6), frontArms(84, -6));
}

function poseHammerCurl(color, marks, marker) {
  const pose = (shoulder, elbow) => bothSides({ hip: 0, knee: 0, foot: 0, shoulder, elbow });
  return phases({ color, marks, marker, face: 1, hip: [130, 101], torso: 0, floor: 186, gap: 4, ...DUMBBELLS },
    pose(0, 6), pose(8, 130));
}

function poseFarmerMarch(color, marks, marker) {
  const stand = { hip: 0, knee: 0, foot: 0, shoulder: 0, elbow: 4 };
  return phases({ color, marks, marker, face: 1, hip: [130, 101], torso: 0, floor: 186, gap: 4, far: stand, ...DUMBBELLS },
    { near: stand }, { near: { ...stand, hip: 70, knee: 80, foot: 10 } });
}

// Incline bench poses. The back pad runs along the trunk: under the back when
// lying face up, under the chest when face down.
function onBench(faceUp, prop) {
  return {
    face: 1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      const len = Math.hypot(j.shoulder[0] - j.hip[0], j.shoulder[1] - j.hip[1]);
      const [ux, uy] = [(j.shoulder[0] - j.hip[0]) / len, (j.shoulder[1] - j.hip[1]) / len];
      const side = faceUp ? 1 : -1;
      const pad = (t) => [j.hip[0] + (ux * t + uy * 11 * side) * s, j.hip[1] + (uy * t - ux * 11 * side) * s];
      return inclineBench(pad(faceUp ? 0 : -24), pad(faceUp ? 72 : 54), side, floorY, s) + prop(j.far, s, FAR);
    },
    front: (j) => prop(j.near, j.scale || 1),
  };
}

// A dumbbell seen end-on, for presses with the palms facing forward.
const endOn = (limb, s) => plate(limb.wrist[0], limb.wrist[1], 8 * s, limb.wrist[2]);

const FEET_DOWN = { ...step(40, 28), foot: 0 };
const LEGS_LONG = { hip: -46, knee: 4, foot: 42 };

function benchPhases(marked, torso, prop, start, finish) {
  const faceUp = torso < 0;
  const legs = faceUp ? FEET_DOWN : LEGS_LONG;
  return phases({ ...marked, hip: [120, 130], torso, ...onBench(faceUp, prop) },
    bothSides({ ...legs, ...start }), bothSides({ ...legs, ...finish }));
}

function poseInclinePress(color, marks, marker) {
  return benchPhases({ color, marks, marker }, -50, endOn, { shoulder: 50, elbow: 130 }, { shoulder: 176, elbow: 4 });
}

function poseSupportedRow(color, marks, marker) {
  return benchPhases({ color, marks, marker }, 50, inHand, { shoulder: 0, elbow: 0 }, { shoulder: -62, elbow: 72 });
}

function poseBenchYRaise(color, marks, marker) {
  return benchPhases({ color, marks, marker }, 50, inHand, { shoulder: 4, elbow: 4 }, { shoulder: 126, elbow: 4 });
}

function poseInclineCurl(color, marks, marker) {
  return benchPhases({ color, marks, marker }, -50, inHand, { shoulder: 0, elbow: 4 }, { shoulder: 6, elbow: 132 });
}

function poseInclineTriceps(color, marks, marker) {
  return benchPhases({ color, marks, marker }, -50, inHand, { shoulder: 178, elbow: 4 }, { shoulder: 184, elbow: 92 });
}

function poseSeatedPress(color, marks, marker) {
  return benchPhases({ color, marks, marker }, -10, endOn, { shoulder: 42, elbow: 136 }, { shoulder: 176, elbow: 4 });
}

// The far hand and knee rest on a flat bench; the near foot is on the floor.
function poseSingleArmRow(color, marks, marker) {
  const stand = { hip: 10, knee: 16, foot: 0 };
  return phases({
    color, marks, marker, face: 1, hip: [110, 112], torso: 72, floor: 186, gap: 4,
    far: { ...KNEELING, shoulder: 4, elbow: 4 },
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return flatBench(j.far.toe[0] + 4 * s, j.far.wrist[0] + 16 * s, j.far.knee[1] + 7 * s, floorY, s);
    },
    front: (j) => inHand(j.near, j.scale || 1),
  }, { near: { ...stand, shoulder: 0, elbow: 0 } }, { near: { ...stand, shoulder: -72, elbow: 76 } });
}

// Cable machine poses. The column stands dx from a joint that stays put, with
// its pulley at the given height above the floor.
function atCable(dx, height, anchor = "ankle") {
  return {
    face: 1, floor: 186, gap: 4,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return cableColumn(j.near[anchor][0] + dx * s, floorY - height * s, floorY, j.near.wrist, ink, s, j.far.wrist);
    },
    front: (j, ink) => disc(j.near.wrist, 4 * (j.scale || 1), ink),
  };
}

const PULLEY = { high: 164, chest: 118, low: 14 };
const SOFT_KNEES = { hip: 14, knee: 20, foot: 0 };

function posePulldown(color, marks, marker) {
  const pose = (arms) => bothSides({ ...KNEELING, ...arms });
  return phases({ color, marks, marker, hip: [110, 120], torso: 4, ...atCable(58, PULLEY.high, "knee") },
    pose(reach(22, -46)), pose(reach(16, 2)), [pose(reach(24, -22))]);
}

function poseRopePushdown(color, marks, marker) {
  const pose = (elbow) => bothSides({ ...SOFT_KNEES, shoulder: 2, elbow });
  return phases({ color, marks, marker, hip: [120, 101], torso: 8, ...atCable(55, PULLEY.high) }, pose(112), pose(6));
}

function poseRopeCrunch(color, marks, marker) {
  // The hands stay beside the forehead as the trunk curls.
  const pose = (torso, bend) => {
    const [up, forward] = polar(torso, 22);
    const [across, down] = polar(torso, 13);
    return { torso, bend, nod: bend, ...bothSides({ ...KNEELING, ...reach(forward + across, down - up) }) };
  };
  return phases({ color, marks, marker, hip: [110, 120], ...atCable(92, PULLEY.high, "knee") },
    pose(12, 0), pose(62, 10));
}

function poseCablePress(color, marks, marker) {
  const pose = (torso, arms) => ({
    torso,
    near: { hip: 18, knee: 18, foot: 0, ...arms },
    far: { hip: -12, knee: 16, foot: 10, ...arms },
  });
  return phases({ color, marks, marker, hip: [120, 101], ...atCable(-85, PULLEY.chest) },
    pose(5, { shoulder: -38, elbow: 125 }), pose(8, { shoulder: 84, elbow: 4 }));
}

function poseCableRow(color, marks, marker) {
  const pose = (arms) => bothSides({ ...SOFT_KNEES, ...arms });
  return phases({ color, marks, marker, hip: [120, 101], torso: 4, ...atCable(92, PULLEY.chest) },
    pose({ shoulder: 80, elbow: 5 }), pose({ shoulder: -40, elbow: 122 }));
}

function poseCableSquat(color, marks, marker) {
  return phases({ color, marks, marker, ...atCable(92, PULLEY.low) },
    squatPose([130, 101], 0, { hip: 0, knee: 0 }, { shoulder: 22, elbow: 10 }),
    squatPose([106.6, 143.2], 36, { hip: 96, knee: 118 }, { shoulder: 55, elbow: 10 }),
    [squatPose([109.3, 114.6], 18, { hip: 50, knee: 62 }, { shoulder: 38, elbow: 10 })]);
}

function posePullThrough(color, marks, marker) {
  return phases({ color, marks, marker, ...atCable(-78, PULLEY.low) },
    hingePose([100, 110], 70, { hip: 39.5, knee: 27.1 }, reach(-32, 40)),
    hingePose([130, 101], 0, { hip: 0, knee: 0 }, reach(10, 48)),
    [hingePose([114, 104], 36, { hip: 23.4, knee: 20.4 }, reach(-20, 45))]);
}

function poseRopeCurl(color, marks, marker) {
  const pose = (shoulder, elbow) => bothSides({ ...SOFT_KNEES, shoulder, elbow });
  return phases({ color, marks, marker, hip: [120, 101], torso: 2, ...atCable(60, PULLEY.low) }, pose(4, 10), pose(8, 128));
}

function poseStraightArm(color, marks, marker) {
  const pose = (shoulder) => bothSides({ ...SOFT_KNEES, shoulder, elbow: 8 });
  return phases({ color, marks, marker, hip: [120, 101], torso: 12, ...atCable(88, PULLEY.high) }, pose(112), pose(4));
}

function poseLowRow(color, marks, marker) {
  const pose = (arms) => bothSides({ hip: 34, knee: 27, foot: 0, ...arms });
  return phases({ color, marks, marker, hip: [110, 107], torso: 45, ...atCable(95, PULLEY.low) },
    pose({ shoulder: 32, elbow: 4 }), pose({ shoulder: -55, elbow: 85 }));
}

function poseOverheadTriceps(color, marks, marker) {
  const pose = (shoulder, elbow) => ({
    near: { hip: 18, knee: 18, foot: 0, shoulder, elbow },
    far: { hip: -12, knee: 16, foot: 10, shoulder, elbow },
  });
  return phases({ color, marks, marker, hip: [120, 101], torso: 6, ...atCable(-85, PULLEY.low) }, pose(160, 118), pose(168, 6));
}

// Front view between the two columns. links pairs each column with a hand.
function betweenCables(height, links) {
  return {
    view: "front", hip: [130, 100], stance: 8, floor: 186,
    behind(j, ink, floorY) {
      const s = j.scale || 1;
      return links.map(([side, hand]) => cableColumn(j.hip[0] + side * 84 * s, floorY - height * s, floorY, j[hand].wrist, ink, s)).join("");
    },
    front: (j, ink) => links.map(([, hand]) => disc(j[hand].wrist, 4 * (j.scale || 1), ink)).join(""),
  };
}

const EACH_SIDE = [[-1, "left"], [1, "right"]];
const CROSSED = [[-1, "right"], [1, "left"]];

function poseCableFly(color, marks, marker) {
  return phases({ color, marks, marker, ...betweenCables(PULLEY.high, EACH_SIDE) }, frontArms(98, 8), frontArms(8, 40));
}

function poseYRaise(color, marks, marker) {
  return phases({ color, marks, marker, ...betweenCables(PULLEY.low, CROSSED) }, frontArms(8, 40), frontArms(138, -4));
}

function poseCableShoulderPress(color, marks, marker) {
  return phases({ color, marks, marker, ...betweenCables(PULLEY.low, EACH_SIDE) }, frontArms(60, -120), frontArms(165, -15));
}

function poseCableSideRaise(color, marks, marker) {
  const pose = (out) => ({
    left: { ...STAND_FRONT, out: 48, elbow: 100 },
    right: { ...STAND_FRONT, out, elbow: -6 },
  });
  return phases({ color, marks, marker, ...betweenCables(PULLEY.low, [[-1, "right"]]) }, pose(8), pose(84));
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function figureSvg(label, inner) {
  return `<svg viewBox="0 0 260 200" role="img" aria-label="${esc(label)}">${inner}</svg>`;
}

// The angle chosen for each card: 0 flat, 1 angled, 2 front, back, or top.
const looks = new Map();

function stillsHtml(exercise, phases) {
  return `
      <div class="phase">${figureSvg(`${exercise.name}, start`, phases.start)}<span>Start</span></div>
      <div class="phase">${figureSvg(`${exercise.name}, finish`, phases.finish)}<span>Finish</span></div>`;
}

function cardHtml(exercise, category) {
  const phases = filmOf(exercise, category.color, looks.get(exercise.id));
  const play = `<button type="button" class="play" data-play="${exercise.id}" aria-pressed="false" aria-label="Play ${esc(exercise.name)}">Play</button>`;
  return `<article class="card" id="${exercise.id}" style="--accent:${category.color}">
    ${play}
    ${angleHtml(exercise, phases.view)}
    <div class="stage pair">
      ${stillsHtml(exercise, phases)}
    </div>
    <div class="title-row"><span></span><h3>${esc(exercise.name)}</h3><span class="n">${exercise.n}.</span></div>
    <p class="dose">${exercise.stage ? `<b class="stage-tag">${esc(exercise.stage)}</b>` : ""}${esc(exercise.dose)}</p>
    ${sidesHtml(exercise)}
    <p class="cue">${esc(exercise.cue)}</p>
    ${checkHtml(exercise)}
    ${exercise.rounds ? `<button type="button" class="start-here" data-start="${category.id}" data-from="${exercise.n - 1}" aria-label="Start at ${esc(exercise.name)}">Start here</button>` : ""}
    ${votesHtml(exercise)}
  </article>`;
}

function renderBoard() {
  const main = document.querySelector("#routines");
  main.innerHTML = groups.map((category) => `
    <section class="routine" data-cat="${category.id}">
      <header class="group-head">
        ${addedHtml(category)}
        <h2>${esc(category.title)}</h2>
        <p class="kicker">${esc(category.kicker)}</p>
        <p class="target" style="color:${category.ink}">Target: ${esc(category.target)}</p>
        ${category.note ? `<p class="note">${esc(category.note)}</p>
        <button type="button" class="start" data-start="${category.id}">Start session</button>` : ""}
      </header>
      <div class="cards">
        ${category.exercises.map((exercise) => cardHtml(exercise, category)).join("")}
      </div>
    </section>
  `).join("");
}

function chipHtml(id, label, count, color) {
  const dot = color ? `<i style="background:${color}"></i>` : "<i></i>";
  return `<button type="button" class="chip" data-filter="${id}" aria-pressed="false">${dot}<span>${esc(label)}</span><em>${count}</em></button>`;
}

// Two tabs share the page: single exercises, and timed sessions.
const tabs = [
  { id: "all", recent: "recent", label: "Exercises", groups: categories },
  { id: "sessions", recent: "recent-sessions", label: "30-minute sessions", groups: sessions },
];

function tabOf(id) {
  return tabs.find((tab) => tab.id === id || tab.recent === id || tab.groups.some((group) => group.id === id));
}

function renderFilters() {
  const nav = document.querySelector("#filters");
  nav.innerHTML = `
    <div class="filter-top">
      <div class="tabs">
        ${tabs.map((tab) => `<button type="button" class="tab" data-filter="${tab.id}" aria-pressed="false">${esc(tab.label)}<em></em></button>`).join("")}
      </div>
      ${searchHtml()}
    </div>
    ${tabs.map((tab) => `<div class="chips" data-tab="${tab.id}">${[
      chipHtml(tab.id, "All", tab.groups.reduce((sum, group) => sum + group.exercises.length, 0)),
      chipHtml(tab.recent, "Recently added", recentGroups(tab).reduce((sum, group) => sum + group.exercises.length, 0)),
      ...tab.groups.map((group) => chipHtml(group.id, group.title, group.exercises.length, group.color)),
    ].join("")}</div>`).join("")}`;
  nav.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const id = button.dataset.filter;
    const url = new URL(location.href);
    url.hash = id === "all" ? "" : id;
    history.replaceState(null, "", url);
    applyFilter(id);
  });
}

function currentFilter() {
  const hash = location.hash.replace("#", "");
  return tabOf(hash) ? hash : "all";
}

function applyFilter(id) {
  const tab = tabOf(id);
  const query = searchQuery();
  // A search covers the whole tab, and the other tab shows its own count.
  const found = new Map(tabs.map((each) => [each.id, each.groups.flatMap((group) => group.exercises
    .filter((exercise) => query && searchMatches(searchIndex(exercise, group), query))
    .map((exercise) => exercise.id))]));
  const hits = found.get(tab.id);
  const recent = !query && id === tab.recent;
  const shown = recent ? recentGroups(tab) : tab.groups.filter((group) => (query
    ? group.exercises.some((exercise) => hits.includes(exercise.id))
    : id === tab.id || group.id === id));
  orderBoard(recent ? shown : []);
  document.querySelector("#routines").classList.toggle("recent", recent);
  document.querySelectorAll(".routine").forEach((section) => {
    section.hidden = !shown.some((group) => group.id === section.dataset.cat);
  });
  document.querySelectorAll(".card").forEach((card) => {
    card.hidden = Boolean(query) && !hits.includes(card.id);
    if (card.hidden) stopPlay(card.id);
  });
  document.querySelectorAll(".chips").forEach((row) => {
    row.hidden = Boolean(query) || row.dataset.tab !== tab.id;
  });
  document.querySelectorAll(".chip").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === id ? "true" : "false");
  });
  // On phones the chips are one row that scrolls: bring the chosen one into view.
  const row = document.querySelector(`.chips[data-tab="${tab.id}"]`);
  const chosen = row.querySelector('[aria-pressed="true"]');
  row.scrollLeft = chosen.offsetLeft - (row.clientWidth - chosen.offsetWidth) / 2;
  document.querySelectorAll(".tab").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.filter === tab.id ? "true" : "false");
    button.querySelector("em").textContent = query ? found.get(button.dataset.filter).length : "";
  });
  const other = tabs.find((each) => each !== tab);
  const elsewhere = found.get(other.id).length;
  const empty = document.querySelector("#no-match");
  empty.hidden = !query || hits.length > 0;
  empty.querySelector("p").textContent = `No match for “${query}” in ${tab.label}.${elsewhere ? "" : " Try a move, a muscle, or equipment, like row, glutes, or cable."}`;
  const jump = empty.querySelector("button");
  jump.hidden = !elsewhere;
  jump.dataset.to = other.id;
  jump.textContent = `See ${elsewhere} in ${other.label}`;
  document.querySelector("#status").textContent = query
    ? `${hits.length} ${hits.length === 1 ? "match" : "matches"} in ${tab.label}`
    : id === tab.id
      ? `Showing all ${tab.label.toLowerCase()}`
      : recent
        ? `Showing recently added ${tab.label.toLowerCase()}`
        : `Showing ${shown[0].title}`;
}

// Plays start to finish and back. A click plays three times; a hover plays
// until the mouse leaves. On touch screens the card in the middle of the
// screen plays, one at a time. Then the card returns to the stills.
const HOLD_START = 320;
const STEP = 360;
const HOLD_FINISH = 520;
const LOOPS = 3;
const players = new Map();

function ease(t) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

function poseAt(loop, ms) {
  let t = ms % cycleLength(loop);
  for (let i = 0; i < loop.length; i++) {
    const { spec, marks, hold } = loop[i];
    if (t < hold) return { spec, marks };
    if (t < hold + STEP) return { spec: tween(spec, loop[(i + 1) % loop.length].spec, ease((t - hold) / STEP)), marks: [] };
    t -= hold + STEP;
  }
  return { spec: loop[0].spec, marks: [] };
}

function cycleLength(loop) {
  return loop.reduce((sum, { hold }) => sum + hold + STEP, 0);
}

function stopPlay(id) {
  const player = players.get(id);
  if (!player) return;
  cancelAnimationFrame(player.raf);
  players.delete(id);
  const { card, exercise, phases } = player;
  card.querySelector(".stage").innerHTML = stillsHtml(exercise, phases);
  card.querySelector(".stage").classList.remove("playing");
  const button = card.querySelector(".play");
  button.textContent = "Play";
  button.setAttribute("aria-pressed", "false");
}

function startPlay(id, loops = LOOPS, by = "click") {
  const category = groups.find((item) => item.exercises.some((exercise) => exercise.id === id));
  const exercise = category.exercises.find((item) => item.id === id);
  const phases = filmOf(exercise, category.color, looks.get(id));
  const card = document.getElementById(id);
  const stage = card.querySelector(".stage");
  stage.classList.add("playing");
  stage.innerHTML = `<div class="phase wide"><svg viewBox="-130 0 520 200" role="img" aria-label="${esc(exercise.name)}, moving"></svg><span>Start to finish</span></div>`;
  const svg = stage.querySelector("svg");
  const button = card.querySelector(".play");
  button.textContent = "Stop";
  button.setAttribute("aria-pressed", "true");
  const player = { card, exercise, phases, raf: 0, by };
  players.set(id, player);
  const total = cycleLength(phases.loop) * loops;
  const t0 = performance.now();
  const tick = (now) => {
    const ms = now - t0;
    if (ms >= total) return stopPlay(id);
    const { spec, marks } = poseAt(phases.loop, ms);
    svg.innerHTML = phases.draw(spec, marks);
    player.raf = requestAnimationFrame(tick);
  };
  player.raf = requestAnimationFrame(tick);
}

// Turns one card to its next angle, and keeps it moving if it was.
function turnCard(id) {
  const category = groups.find((item) => item.exercises.some((exercise) => exercise.id === id));
  const exercise = category.exercises.find((item) => item.id === id);
  const { view, views } = filmOf(exercise, category.color, looks.get(id));
  looks.set(id, (views.indexOf(view) + 1) % views.length);
  const film = filmOf(exercise, category.color, looks.get(id));
  const card = document.getElementById(id);
  const was = players.get(id);
  stopPlay(id);
  card.querySelector(".stage").innerHTML = stillsHtml(exercise, film);
  const button = card.querySelector(".angle");
  button.outerHTML = angleHtml(exercise, film.view);
  card.querySelector(".angle").focus({ preventScroll: true });
  if (was) startPlay(id, was.by === "click" ? LOOPS : Infinity, was.by);
}

function wirePlayback() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const paused = new Set();
  document.querySelector("#routines").addEventListener("click", (event) => {
    const angle = event.target.closest("[data-angle]");
    if (angle) return turnCard(angle.dataset.angle);
    const card = event.target.closest(".card");
    if (!card || event.target.closest("[data-start], .votes, .check")) return;
    const player = players.get(card.id);
    stopPlay(card.id);
    // A tap pauses the scrolling autoplay until the card leaves the middle.
    if (player && player.by === "view") paused.add(card.id);
    else if (!player || player.by !== "click") startPlay(card.id);
  });
  if (still) return;
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !players.has(card.id)) startPlay(card.id, Infinity, "hover");
    });
    card.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && players.get(card.id)?.by === "hover") stopPlay(card.id);
    });
  });
  if (!matchMedia("(hover: none)").matches) return;
  const middle = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const id = entry.target.id;
      if (!entry.isIntersecting) {
        paused.delete(id);
        if (players.get(id)?.by === "view") stopPlay(id);
        continue;
      }
      if (paused.has(id) || players.has(id)) continue;
      for (const [other, player] of players) if (player.by === "view") stopPlay(other);
      startPlay(id, Infinity, "view");
    }
  }, { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".card").forEach((card) => middle.observe(card));
}

renderFilters();
renderBoard();
wirePlayback();
wireSessions();
wireVotes();
wireChecks();
wireSearch();
applyFilter(currentFilter());
window.addEventListener("hashchange", () => applyFilter(currentFilter()));
