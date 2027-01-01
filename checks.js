// Form checks: how a beginner can tell if a move is going right, without a
// mirror or a coach. Each move has [what right feels like, the usual sign that
// it is off, how to fix it]. Sessions share these through the move's own id.
const CHECKS = {
  // Cable walks
  "lateral-walk": ["The side of your hip burns and your belt line stays level.", "Your knees fall in or your body rocks side to side.", "Use less weight and take smaller steps."],
  "forward-walk": ["The cable stays tight and you never get pulled off balance.", "The weight yanks you backward or you lean far forward.", "Use less weight and shorten your steps."],

  // Plyometrics
  "pogo-hop": ["Your calves do the work and each landing is quick and quiet.", "Your heels slam down or your knees bend a lot.", "Hop lower. Barely leave the floor."],
  "a-skip": ["You feel light, and your foot lands right under you.", "You lean back or your foot lands out in front.", "Slow down and march it first, without the skip."],
  "snap-down": ["You freeze on landing with your whole foot down.", "You wobble, land loudly, or your knees fall in.", "Drop less deep and hold each landing for two seconds."],
  "squat-jump": ["You land quietly and could hold the landing.", "Your knees fall in or your heels stay up when you land.", "Jump lower and reset between jumps."],
  "split-jump": ["You land softly with both knees bent and your chest up.", "You wobble, or your back knee hits the floor.", "Jump lower, or do plain split squats first."],
  "lateral-bound": ["You land on one leg and can hold it for two seconds.", "You hop around to catch your balance.", "Jump a shorter distance until every landing sticks."],

  // Foam roller
  "thoracic-roll": ["You feel pressure on the upper back, between the shoulder blades.", "You feel it in your low back or your neck strains.", "Move the roller higher and hold your head in your hands."],
  "glute-roll": ["You feel firm pressure in one buttock and can still breathe slowly.", "You feel it on the bone, or you hold your breath.", "Tilt toward the side you are rolling and put more weight on your hands."],

  // Explosiveness
  "broad-jump": ["You land softly with your hips back and can hold it.", "You fall forward or your knees fall in.", "Jump a shorter distance. Hold each landing."],
  "clap-pushup": ["Your hands land softly and your body stays in one line.", "Your hips sag or your elbows lock as you land.", "Skip the clap, or do it with your hands on a bench."],

  // Medicine ball and hip mobility
  "hip-roll": ["You feel firm pressure deep in the outer hip.", "You feel tingling down the leg, or it makes you tense up.", "Move the ball a little and put less weight on it."],
  "figure-4": ["You feel a stretch in the outer hip of the crossed leg.", "You feel it in your knee or your back rounds.", "Sit taller and lean in less."],
  "double-clamshell": ["The side of your top hip burns.", "Your hips roll backward as the knee opens.", "Open the knee less. Put a hand on your hip to keep it still."],
  "hip-flexor-stretch": ["You feel a stretch at the front of the hip on the kneeling side.", "You feel it in your low back, or your back arches.", "Squeeze that glute first, then shift forward less."],
  "cossack-squat": ["You feel a stretch inside the straight leg, and the bent leg's heel stays down.", "Your heel lifts or you tip forward.", "Go less deep. Hold on to something in front of you."],
  "glute-bridge": ["Your buttocks are hard at the top when you poke them.", "You feel it in your low back, or the backs of your thighs cramp.", "Bring your heels closer and stop when shoulders, hips and knees line up."],

  // Kettlebell
  "swing": ["Your hips throw the bell. Your arms feel like ropes.", "Your shoulders tire first or your low back aches.", "Push the hips back instead of squatting. Practise the kettlebell deadlift first."],
  "goblet-squat": ["Your whole foot stays down and your chest stays up.", "Your heels lift or your knees fall in.", "Go less deep and push your knees out over your toes."],

  // Planks and core
  "dead-bug": ["Your low back stays pressed into the floor the whole time.", "You could slide a hand under your low back.", "Reach less far, or move only the legs."],
  "forearm-plank": ["Your belly and buttocks feel tight and you can still breathe.", "Your low back aches or your hips sag.", "Drop to your knees, or stop sooner. Short and straight beats long."],
  "side-plank": ["The side of your waist nearest the floor works hard.", "Your shoulder hurts or your hips drop.", "Put your elbow right under your shoulder and bend your knees."],
  "shoulder-tap": ["Your hips stay so still that a cup on your back wouldn't spill.", "Your hips swing side to side.", "Spread your feet wider and tap more slowly."],
  "plank-up-down": ["Your hips stay level while your arms do the climbing.", "Your hips twist or your low back sags.", "Widen your feet, or do it on your knees."],
  "v-sit-hold": ["Your belly shakes a bit, and your back stays long.", "Your back rounds or only the fronts of your hips burn.", "Keep your heels on the floor and lean back less."],
  "twist-feet-down": ["Your chest turns with your hands, and your waist works.", "Only your arms move, or your back rounds.", "Sit taller and turn a shorter way."],
  "twist-feet-up": ["Your feet and knees stay still while your chest turns.", "Your knees swing from side to side.", "Put your heels down and slow down."],
  "medball-twist": ["Your chest turns with the ball and your feet stay still.", "The ball pulls your arms around or your back rounds.", "Use a lighter ball, or none."],
  "pelvic-tilt": ["Your low back presses into the floor and your lower belly tightens.", "Your hips lift off the floor or you hold your breath.", "Make it smaller. Slide a hand under your back and gently squash it."],
  "heel-tap": ["Your low back stays flat as the heel goes down.", "Your back arches off the floor.", "Lower the heel only halfway."],
  "bird-dog": ["Your hips stay level and your belly feels tight.", "Your low back sags or you tip to one side.", "Lift lower, or move only the leg."],
  "crunch": ["Your upper belly tightens and your low back stays down.", "Your neck hurts.", "Look at the ceiling, rest your head in your hands, and lift less."],
  "standing-knee-lift": ["Your belly tightens as the hands meet the knee.", "You lean back or swing to lift the leg.", "Slow down, and hold a wall with one hand."],
  "march": ["You stand tall and can still talk.", "You lean back as the knee comes up.", "Lift the knee lower."],

  // Push-ups
  "incline-pushup": ["Your chest and the backs of your arms work, and your body moves as one piece.", "Your hips sag, or your shoulders creep up to your ears.", "Use something higher, even a wall."],
  "knee-pushup": ["Your chest and hips go down together.", "Your hips stay up behind you or your low back sags.", "Shift your knees back, squeeze your buttocks, and go down less far."],
  "pushup-negative": ["You control every inch, for three seconds or more.", "You drop the last part, or your hips get there first.", "Start from your knees, or put your hands on a bench."],
  "pushup": ["Chest and hips reach the floor together. Your chest and arms work.", "Your hips sag, or your elbows point straight out to the sides.", "Put your hands on a bench and point your elbows halfway back."],
  "decline-pushup": ["Your upper chest and shoulders work, and your belly stays tight.", "Your low back sags or aches.", "Use a lower box, or go back to the floor."],
  "wall-pushup": ["Your chest and arms work and your body moves as one piece.", "Your hips stay behind or your head pokes forward.", "Squeeze your buttocks and bring your chest to the wall, not your nose."],

  // Pull-ups
  "dead-hang": ["Your sides feel long and your grip works.", "You feel a pinch in your shoulder.", "Keep your toes on a box to take some weight."],
  "scapular-pull": ["Your body rises an inch or two with straight arms.", "Your elbows bend.", "Make it smaller. Think of moving your shoulders away from your ears."],
  "inverted-row": ["You feel a squeeze between your shoulder blades at the top.", "Your hips sag or your shoulders creep up.", "Raise the bar and stand more upright."],
  "negative-pullup": ["You come down at one steady speed for three seconds or more.", "You drop fast near the bottom.", "Keep one foot on a box to help."],
  "pullup": ["The sides of your back work and your body stays still.", "You kick, swing or only go halfway.", "Do slow negatives, or use a band."],

  // Squats and lunges
  "wall-sit": ["The fronts of your thighs burn and your back stays on the wall.", "Your knees hurt or go past your toes.", "Walk your feet out and slide up a little."],
  "box-squat": ["You touch the box lightly and could stop at any point.", "You drop onto the box or rock to get up.", "Use a higher box."],
  "air-squat": ["Your whole foot stays down. Thighs and buttocks work.", "Your heels lift, your knees fall in or your knees hurt.", "Squat to a chair, and push your knees out over your toes."],
  "split-squat": ["Your front leg does most of the work and its heel stays down.", "You wobble, or your front heel lifts.", "Set your feet hip-width apart, as if on train tracks. Hold a wall."],
  "held-split-squat": ["Your front leg does the work and your hand only steadies you.", "You pull yourself up with your hand or tip forward.", "Go less deep. Press down with a flat hand instead of gripping."],
  "low-split-squat": ["Your front thigh and buttock work, and the front heel stays down.", "You push off the back foot, or your front knee falls in.", "Use a lower step and go less deep."],
  "bulgarian-split-squat": ["Your front thigh and buttock work. The back leg only balances.", "Your back leg pushes, or your front heel lifts.", "Step the front foot farther out, or do plain split squats."],
  "step-up": ["The leg on the box lifts you, and you come down slowly.", "You bounce off the floor foot or your knee falls in.", "Use a lower step."],
  "reverse-lunge": ["Your front heel stays down and you push straight up.", "You wobble, or your front knee falls in.", "Step back wider, not behind your other foot. Hold a wall."],
  "forward-lunge": ["You land softly and push back in one move.", "You crash down or need extra steps to get back.", "Step shorter, or step backward instead."],
  "lunge-knee-drive": ["You can pause on one leg at the top.", "You tip over or lean back at the top.", "Touch your toe down instead of holding the knee up."],
  "walking-lunge": ["Each step lands softly and your chest stays up.", "You wobble or your front knee falls in.", "Pause with your feet together between steps."],

  // Deadlifts
  "wall-hinge": ["Your buttocks touch the wall and the backs of your thighs pull.", "Your knees bend a lot, as in a squat, or your back rounds.", "Stand closer. Keep your shins upright and push back, not down."],
  "kb-deadlift": ["Your buttocks and the backs of your thighs work.", "Your low back aches or rounds.", "Raise the bell on a box and use less weight."],
  "rdl": ["The backs of your thighs pull as the weight slides down your legs.", "You feel it mostly in your low back.", "Stop at the knees and keep the weight touching your legs."],
  "single-leg-rdl": ["The back of your standing thigh pulls and both hips face the floor.", "Your hip opens to the side or you hop around.", "Hold a wall, or keep your back toes on the floor."],
  "barbell-deadlift": ["The bar brushes your legs and your hips and chest rise together.", "Your hips shoot up first or your back rounds.", "Use less weight, or raise the bar on blocks."],

  // Nordic curls
  "hamstring-walkout": ["The backs of your thighs work harder as your feet go out.", "Your hips drop or you feel it in your low back.", "Take fewer steps out."],
  "towel-slide": ["You control the slide the whole way out.", "Your feet shoot away, your hips drop or you get a cramp.", "Slide only halfway, and rest longer."],
  "nordic-lean": ["The backs of your thighs grip and your hips stay straight.", "You bend at the hips, or your kneecaps hurt.", "Lean less, and put a thicker pad under your knees."],
  "nordic-box": ["You lower slowly the whole way to the box.", "You drop the last part or your hips fold.", "Use a higher box."],
  "nordic-negative": ["You stay in control past halfway, with your hips straight.", "You fall early or bend at the hips.", "Go back to the box."],
  "nordic-curl": ["Your hamstrings pull you up and your hips stay straight.", "Your hips go back first on the way up.", "Push off harder with your hands, or go back to slow negatives."],

  // Dumbbells
  "floor-press": ["Your chest and the backs of your arms work. Your wrists sit right above your elbows.", "Your wrists bend back or the weights drift toward your face.", "Use less weight, and point your knuckles at the ceiling."],
  "bent-row": ["You feel a squeeze beside your shoulder blades.", "You feel it in your low back or you stand up to lift.", "Use less weight, or rest one hand on a bench."],
  "shoulder-press": ["Your shoulders work and your ribs stay down.", "Your low back arches or your shoulders pinch.", "Use less weight, or sit with your back supported."],
  "pullover": ["You feel a stretch along your sides, under the armpits.", "Your ribs pop up or your back arches off the floor.", "Reach back less far."],
  "side-raise": ["The outsides of your shoulders burn.", "Your shoulders go up to your ears, or you swing.", "Use less weight and stop just below shoulder height."],
  "hammer-curl": ["The fronts of your upper arms work and your elbows stay put.", "You lean back or your elbows swing forward.", "Use less weight, and stand with your back to a wall."],
  "press-back": ["The backs of your upper arms squeeze when your arms are straight.", "Your elbows drop or the hands swing.", "Go slower, with less weight or none."],
  "farmer-march": ["You stay tall and your belly tightens with each knee lift.", "You sway or lean to one side.", "Use less weight and lift your knees lower."],

  // Bench dumbbells
  "incline-press": ["Your upper chest works and your shoulder blades stay on the bench.", "You feel a pinch at the front of your shoulder.", "Bring your elbows closer to your sides and lower the weights less far."],
  "chest-supported-row": ["You feel a squeeze between your shoulder blades. Your chest stays on the bench.", "Your chest lifts or your shoulders creep up.", "Use less weight and pull your elbows to your back pockets."],
  "bench-y-raise": ["You feel it between and below your shoulder blades.", "You feel it in your neck.", "Use no weight, and lift less high."],
  "incline-curl": ["You feel a stretch at the front of your arm at the bottom.", "Your elbows swing forward or your shoulder pinches.", "Use less weight, or set the bench more upright."],
  "incline-triceps": ["The backs of your upper arms work and your elbows stay still.", "Your elbows hurt or spread wide.", "Use less weight and bend your elbows less."],
  "seated-press": ["Your shoulders work and your low back stays near the bench.", "You slide down or your back arches.", "Use less weight and press your feet into the floor."],
  "single-arm-row": ["You feel it along the side of your back, and your shoulders stay level.", "Your chest twists open or only your arm gets tired.", "Use less weight and pull toward your hip, not your armpit."],

  // Cable machine
  "lat-pulldown": ["You feel it down your sides, under the armpits.", "You lean back or only your arms get tired.", "Use less weight. Start by pulling your shoulders down."],
  "straight-arm-pulldown": ["You feel it down your sides, and your elbows barely bend.", "It turns into a push-down and the backs of your arms burn.", "Use less weight and keep the same elbow bend throughout."],
  "rope-pushdown": ["The backs of your upper arms work and your elbows stay put.", "Your elbows drift forward or you lean on the rope.", "Use less weight and keep your elbows against your ribs."],
  "rope-crunch": ["Your belly squeezes as your ribs move toward your hips.", "Your hips sit back or your arms pull the rope.", "Use less weight, and keep your hands fixed by your head."],
  "cable-fly": ["You feel your chest squeeze as your hands meet.", "Your elbows bend and straighten like a press, or your shoulder pinches.", "Use less weight and don't let your hands go behind you."],
  "cable-press": ["Your chest and the backs of your arms work and your body stays still.", "The weight pulls you backward or your back arches.", "Use less weight and take a longer stance."],
  "cable-row": ["You feel a squeeze between your shoulder blades.", "You rock back to pull or your shoulders creep up.", "Use less weight and hold each squeeze for one second."],
  "cable-squat": ["Your thighs and buttocks work and your heels stay down.", "The cable pulls you forward onto your toes.", "Use less weight and sit back a little more."],
  "pull-through": ["Your buttocks squeeze hard as you stand.", "You pull with your arms or feel it in your low back.", "Use less weight, and push your hips back rather than squatting."],
  "low-row": ["You feel it in the middle of your back, and your body stays still.", "Your low back aches or rounds.", "Use less weight, or stand more upright."],
  "cable-shoulder-press": ["Your shoulders work and your ribs stay down.", "Your back arches or the cables pull you backward.", "Use less weight and put one foot forward."],
  "cable-side-raise": ["The outside of your shoulder burns.", "You lean away or your shoulder goes up to your ear.", "Use the lightest weight and stop just below shoulder height."],
  "y-raise": ["You feel it behind your shoulders and between your shoulder blades.", "You feel it in your neck or you lean back.", "Use the lightest weight and lift less high."],
  "overhead-triceps": ["The backs of your upper arms work and your elbows point forward.", "Your back arches or your elbows spread wide.", "Use less weight and put one foot forward."],
  "rope-curl": ["The fronts of your upper arms work and your elbows stay put.", "You lean back to lift.", "Use less weight and keep your elbows against your ribs."],

  // Upper body, no equipment
  "arm-circle": ["Your shoulders feel warm and loose.", "You feel a pinch or your shoulders creep up.", "Make the circles smaller."],
  "shoulder-squeeze": ["You feel a squeeze between your shoulder blades.", "Your shoulders go up to your ears or your ribs pop out.", "Pull your shoulders down first, then back."],
  "prone-pull": ["Your upper back works and your neck feels long.", "Your low back or neck feels squeezed.", "Keep your chest on the floor, look down and move only your arms."],
  "wall-slide": ["Your upper back works and your ribs stay down.", "Your low back arches off the wall.", "Slide less high and step your feet out a little. Arms may leave the wall."],
  "kneeling-tap": ["Your hips stay still as the hand lifts.", "Your hips swing toward the other side.", "Spread your knees wider and tap more slowly."],
  "punches": ["Your shoulders get warm and your elbows stay slightly soft.", "Your elbows snap straight or your shoulders creep up.", "Punch slower, and stop just short of straight."],

  // Stretches
  "cat-cow": ["Your whole back bends slowly in time with your breath.", "Only your neck moves, or something pinches.", "Make it smaller and slower."],
  "childs-pose": ["You feel a mild stretch along your back and sides.", "Your knees or hips hurt.", "Put a pillow between your hips and heels, and spread your knees."],
  "cobra": ["You feel a mild stretch down your belly.", "Your low back pinches.", "Stay on your forearms."],
  "quad-stretch": ["You feel a stretch down the front of your thigh.", "Your knee hurts or your back arches.", "Hold your heel farther from your buttock and stand tall."],
  "calf-stretch": ["You feel a stretch in the calf of the straight back leg.", "Your back heel lifts or you feel nothing.", "To get the heel down, step closer. To feel more, step farther back."],
  "cross-body": ["You feel a stretch at the back of your shoulder.", "You feel a pinch at the front.", "Lower the arm a little and pull more gently."],
  "seated-fold": ["You feel a mild pull in the backs of your thighs.", "You feel it behind your knees or in your low back.", "Bend your knees more and sit on a folded towel."],
  "lying-figure-4": ["You feel a stretch in the buttock of the crossed leg.", "Your knee hurts or your head lifts.", "Pull less, and rest your head on a pillow."],
  "knees-to-chest": ["Your low back feels loose and your shoulders rest on the floor.", "Your knees feel squeezed.", "Hold behind your thighs instead."],

  // Foam roller session
  "calf-roll": ["You feel firm pressure in the calf that eases as you breathe.", "It hurts enough to tense up, or you roll behind the knee.", "Leave your hips on the floor, and stop below the knee."],
  "hamstring-roll": ["You feel firm pressure along the backs of your thighs.", "You roll behind the knee, or your wrists hurt.", "Keep it short, and turn your fingers outward."],
  "quad-roll": ["You feel firm pressure along the fronts of your thighs.", "Your low back sags or you roll over the kneecap.", "Tighten your belly and stop above the knee."],
  "outer-thigh-roll": ["You feel pressure on the side of your thigh and can still breathe slowly.", "It hurts enough to hold your breath.", "Put more weight on your top foot and your arms."],
  "roller-angel": ["You feel a stretch across your chest.", "Your back arches or your hands go numb.", "Keep your arms lower and your ribs down."],
  "roller-bridge": ["The roller stays still while your hips go up.", "The roller slides away or the backs of your thighs cramp.", "Lift less high, or put your feet on the floor."],
  "kneeling-rollout": ["Your belly works and your low back stays flat.", "Your low back sags or aches.", "Roll out half as far."],
  "roller-wall-slide": ["Your shoulders move smoothly and your ribs stay down.", "Your back arches or your shoulder pinches.", "Stop lower on the wall."],

  // Ab machine
  "half-sit-up": ["Your belly does the lifting.", "Your neck or hips do the work.", "Lean back less and move more slowly."],
  "sit-up": ["You lower slowly, and your belly stays tight.", "You drop back, or jerk to get up.", "Stop halfway down."],
  "bar-push-down": ["The backs of your arms work and your shoulders stay low.", "Your shoulders pinch or go up to your ears.", "Push down less far, and sit tall."],
  "ab-tuck": ["Your lower belly tightens and the bar rises slowly.", "The bar snaps up or your back rounds into the chair.", "Move slower, and sit at the front of the seat."],
  "push-up": ["Your chest works and your body moves as one piece.", "You drop onto the bar or your hips sag.", "Go down less far, slowly."],
  "bridge": ["Your buttocks squeeze at the top.", "Your low back aches or arches.", "Lift less high and squeeze before you lift."],
  "kneeling-press": ["Your arms push and your belly stays tight.", "You drop your body weight on the bar, or the bar snaps up.", "Move slower, and let the bar rise over three seconds."],
  "scissor-kick": ["Your belly works and your low back feels fine.", "Your low back arches or aches.", "Lift each leg less high."],
  "lean-hold": ["Your belly feels tight and you can still talk.", "You hold your breath or your back arches.", "Lean back less."],
};

// Opens under the card's words. In a session it also holds the timer.
function checkHtml(exercise) {
  const [right, off, fix] = CHECKS[exercise.move || exercise.id];
  return `<div class="check">
      <button type="button" class="check-open" aria-expanded="false" aria-controls="check-${exercise.id}">Check my form</button>
      <dl class="check-list" id="check-${exercise.id}" hidden>
        <div class="check-right"><dt>Doing it right</dt><dd>${esc(right)}</dd></div>
        <div class="check-off"><dt>Something’s off</dt><dd>${esc(off)}</dd></div>
        <div class="check-fix"><dt>Fix it</dt><dd>${esc(fix)}</dd></div>
      </dl>
    </div>`;
}

function setCheck(box, open) {
  const button = box.querySelector(".check-open");
  box.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Close form check" : "Check my form";
  box.querySelector(".check-list").hidden = !open;
}

function wireChecks() {
  document.querySelector("#routines").addEventListener("click", (event) => {
    const button = event.target.closest(".check-open");
    if (button) setCheck(button.parentElement, button.getAttribute("aria-expanded") !== "true");
  });
}
