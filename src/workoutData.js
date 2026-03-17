// ============================================================
// WORKOUT DATA — FORGE Workout Randomizer
// ============================================================
// Each exercise has:
//   id, name, muscleGroups[], equipment[], difficulty (1-3),
//   sets, reps, duration (seconds, for timed), restSecs,
//   description (how to perform), imageQuery (for scraping),
//   imageUrl (populated by scraper), category
// ============================================================

export const MUSCLE_GROUPS = [
  { id: "chest",      label: "Chest",       icon: "💪", color: "#E85D24" },
  { id: "back",       label: "Back",        icon: "🔙", color: "#3B8BD4" },
  { id: "shoulders",  label: "Shoulders",   icon: "🏋️", color: "#9B59B6" },
  { id: "arms",       label: "Arms",        icon: "💪", color: "#E67E22" },
  { id: "core",       label: "Core",        icon: "🎯", color: "#27AE60" },
  { id: "legs",       label: "Legs",        icon: "🦵", color: "#E74C3C" },
  { id: "glutes",     label: "Glutes",      icon: "🍑", color: "#F39C12" },
  { id: "fullbody",   label: "Full Body",   icon: "⚡", color: "#1ABC9C" },
  { id: "cardio",     label: "Cardio",      icon: "❤️", color: "#C0392B" },
];

export const EQUIPMENT_OPTIONS = [
  { id: "none",       label: "No Equipment",   icon: "🙌" },
  { id: "dumbbells",  label: "Dumbbells",      icon: "🏋️" },
  { id: "barbell",    label: "Barbell",        icon: "🪝" },
  { id: "cables",     label: "Cable Machine",  icon: "🔗" },
  { id: "pullupbar",  label: "Pull-Up Bar",    icon: "🔝" },
  { id: "bench",      label: "Bench",          icon: "🪑" },
  { id: "kettlebell", label: "Kettlebell",     icon: "⚫" },
  { id: "bands",      label: "Resistance Bands", icon: "🟡" },
  { id: "machine",    label: "Machines",       icon: "⚙️" },
];

export const TIME_OPTIONS = [
  { id: "15", label: "15 min", sublabel: "Quick blast" },
  { id: "30", label: "30 min", sublabel: "Standard" },
  { id: "45", label: "45 min", sublabel: "Full session" },
  { id: "60", label: "60 min", sublabel: "Deep work" },
  { id: "90", label: "90 min", sublabel: "Athlete mode" },
];

export const INTENSITY_OPTIONS = [
  { id: "1", label: "Light",    sublabel: "Recovery / Beginner",   color: "#27AE60" },
  { id: "2", label: "Moderate", sublabel: "General fitness",        color: "#F39C12" },
  { id: "3", label: "Hard",     sublabel: "Strength / Hypertrophy", color: "#E85D24" },
  { id: "4", label: "Max",      sublabel: "HIIT / Elite",           color: "#C0392B" },
];

// ============================================================
// EXERCISE DATABASE
// imageQuery: a descriptive phrase to scrape the right image
// imageUrl: initially null — populated by the scraper script
// ============================================================
export const EXERCISES = [

  // ─── CHEST ────────────────────────────────────────────────
  {
    id: "barbell-bench-press",
    name: "Barbell Bench Press",
    muscleGroups: ["chest"],
    secondaryMuscles: ["shoulders", "arms"],
    equipment: ["barbell", "bench"],
    difficulty: 2,
    sets: 4, reps: "6-10", restSecs: 120,
    description: "Lie flat on a bench, grip the bar just outside shoulder-width. Unrack and lower the bar under control to mid-chest, keeping elbows at ~45°. Drive through your chest to press back to full extension without locking out hard.",
    imageQuery: "barbell bench press form gym",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "dumbbell-bench-press",
    name: "Dumbbell Bench Press",
    muscleGroups: ["chest"],
    secondaryMuscles: ["shoulders", "arms"],
    equipment: ["dumbbells", "bench"],
    difficulty: 2,
    sets: 3, reps: "8-12", restSecs: 90,
    description: "Lie on a flat bench holding dumbbells at chest level. Press both dumbbells up in an arc, bringing them together at the top. Lower slowly, feeling a stretch in the chest at the bottom.",
    imageQuery: "dumbbell bench press exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "incline-dumbbell-press",
    name: "Incline Dumbbell Press",
    muscleGroups: ["chest"],
    secondaryMuscles: ["shoulders"],
    equipment: ["dumbbells", "bench"],
    difficulty: 2,
    sets: 3, reps: "10-12", restSecs: 90,
    description: "Set bench to 30-45°. Press dumbbells up from upper chest height, targeting the upper pec. Keep shoulder blades pinched together and core tight throughout.",
    imageQuery: "incline dumbbell press upper chest",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "push-up",
    name: "Push-Up",
    muscleGroups: ["chest"],
    secondaryMuscles: ["shoulders", "arms", "core"],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: "12-20", restSecs: 60,
    description: "Start in a high plank with hands just outside shoulder-width. Lower your body in one rigid piece until your chest nearly touches the floor, then press back up explosively. Keep your core braced and hips level.",
    imageQuery: "push up exercise proper form",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "cable-fly",
    name: "Cable Fly",
    muscleGroups: ["chest"],
    secondaryMuscles: [],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Set cables to chest height. Stand in a split stance and bring the handles together in a wide arc in front of your chest. Hold the contraction for a beat, then slowly return. Keep a slight bend in the elbows throughout.",
    imageQuery: "cable fly chest exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "dumbbell-fly",
    name: "Dumbbell Fly",
    muscleGroups: ["chest"],
    secondaryMuscles: [],
    equipment: ["dumbbells", "bench"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Lie on a flat bench with dumbbells above your chest, slight bend in elbows. Open your arms wide in a wide arc, feeling a deep chest stretch at the bottom, then squeeze the pecs to bring them back together.",
    imageQuery: "dumbbell fly chest exercise bench",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "decline-push-up",
    name: "Decline Push-Up",
    muscleGroups: ["chest"],
    secondaryMuscles: ["shoulders", "arms"],
    equipment: ["none", "bench"],
    difficulty: 2,
    sets: 3, reps: "10-15", restSecs: 60,
    description: "Place feet on an elevated surface (bench, box, or stairs) with hands on the floor. Perform a push-up in this decline position to emphasize the upper chest. Maintain a straight body line.",
    imageQuery: "decline push up exercise upper chest",
    imageUrl: null,
    category: "compound",
  },

  // ─── BACK ─────────────────────────────────────────────────
  {
    id: "pull-up",
    name: "Pull-Up",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms"],
    equipment: ["pullupbar"],
    difficulty: 2,
    sets: 4, reps: "5-10", restSecs: 120,
    description: "Hang from a bar with an overhand grip, shoulder-width apart. Initiate the pull by depressing your shoulder blades, then pull your elbows down toward your hips until your chin clears the bar. Lower slowly.",
    imageQuery: "pull up exercise proper form bar",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "barbell-row",
    name: "Barbell Bent-Over Row",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms", "shoulders"],
    equipment: ["barbell"],
    difficulty: 3,
    sets: 4, reps: "6-10", restSecs: 120,
    description: "Hinge at the hips until your torso is nearly parallel to the floor, keeping a neutral spine. Pull the bar to your lower ribs, driving your elbows back and squeezing your shoulder blades hard at the top.",
    imageQuery: "barbell bent over row exercise form",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "dumbbell-row",
    name: "Single-Arm Dumbbell Row",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms"],
    equipment: ["dumbbells", "bench"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 75,
    description: "Place one knee and hand on a bench for support. With a neutral spine, row the dumbbell from arm's length up to your hip, keeping your elbow close to your body. Think 'elbow to pocket.' Avoid rotating your torso.",
    imageQuery: "single arm dumbbell row exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "lat-pulldown",
    name: "Lat Pulldown",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms"],
    equipment: ["cables", "machine"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 90,
    description: "Sit with thighs locked under the pad. Grip the bar wider than shoulder-width. Lean back slightly and pull the bar down to your upper chest, squeezing your lats at the bottom. Control the return.",
    imageQuery: "lat pulldown cable machine exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "cable-row",
    name: "Seated Cable Row",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms"],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 75,
    description: "Sit upright with a slight forward lean. Pull the handle to your lower abdomen, driving your elbows back past your torso. Pause and squeeze at full contraction. Control the eccentric return while maintaining upright posture.",
    imageQuery: "seated cable row exercise back",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "face-pull",
    name: "Cable Face Pull",
    muscleGroups: ["back", "shoulders"],
    secondaryMuscles: [],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "15-20", restSecs: 60,
    description: "Set a rope attachment at face height. Pull the rope toward your face, splitting it apart so your hands end up beside your ears. Focus on external rotation and rear-delt contraction. Great for shoulder health.",
    imageQuery: "cable face pull exercise rear delt",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "inverted-row",
    name: "Inverted Row",
    muscleGroups: ["back"],
    secondaryMuscles: ["arms", "core"],
    equipment: ["none", "bench"],
    difficulty: 1,
    sets: 3, reps: "10-15", restSecs: 60,
    description: "Set a bar at hip height. Hang underneath with straight arms and heels on the floor. Keeping your body rigid, pull your chest to the bar by driving your elbows back. The more horizontal your body, the harder the exercise.",
    imageQuery: "inverted row bodyweight exercise",
    imageUrl: null,
    category: "compound",
  },

  // ─── SHOULDERS ────────────────────────────────────────────
  {
    id: "overhead-press",
    name: "Barbell Overhead Press",
    muscleGroups: ["shoulders"],
    secondaryMuscles: ["arms", "core"],
    equipment: ["barbell"],
    difficulty: 3,
    sets: 4, reps: "5-8", restSecs: 120,
    description: "Hold the bar at shoulder height with a grip just outside shoulder-width. Press overhead in a straight line, tilting your head slightly back to let the bar pass. Lock out fully, then lower under control. Brace your core throughout.",
    imageQuery: "barbell overhead press exercise form",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "dumbbell-shoulder-press",
    name: "Dumbbell Shoulder Press",
    muscleGroups: ["shoulders"],
    secondaryMuscles: ["arms"],
    equipment: ["dumbbells", "bench"],
    difficulty: 2,
    sets: 3, reps: "8-12", restSecs: 90,
    description: "Sit upright or stand. Hold dumbbells at ear level with palms facing forward. Press both dumbbells overhead, bringing them slightly together at the top. Lower slowly back to ear level.",
    imageQuery: "dumbbell shoulder press exercise seated",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "lateral-raise",
    name: "Lateral Raise",
    muscleGroups: ["shoulders"],
    secondaryMuscles: [],
    equipment: ["dumbbells"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Stand holding dumbbells at your sides. Raise both arms out to the sides until parallel to the floor, with thumbs slightly lower than pinkies (like pouring a pitcher). Control the lowering. Avoid using momentum.",
    imageQuery: "lateral raise dumbbell shoulder exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "front-raise",
    name: "Dumbbell Front Raise",
    muscleGroups: ["shoulders"],
    secondaryMuscles: [],
    equipment: ["dumbbells"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Stand holding dumbbells in front of your thighs. Raise one or both arms forward to shoulder height, keeping a slight bend in the elbow. Lower with control. Avoid swinging.",
    imageQuery: "dumbbell front raise anterior deltoid exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "arnold-press",
    name: "Arnold Press",
    muscleGroups: ["shoulders"],
    secondaryMuscles: ["arms"],
    equipment: ["dumbbells"],
    difficulty: 2,
    sets: 3, reps: "10-12", restSecs: 75,
    description: "Start with dumbbells in front at chin height, palms facing you. As you press overhead, rotate your palms outward so they face forward at the top. Reverse the rotation on the way down. This hits all three delt heads.",
    imageQuery: "arnold press dumbbell exercise shoulder",
    imageUrl: null,
    category: "compound",
  },

  // ─── ARMS ─────────────────────────────────────────────────
  {
    id: "barbell-curl",
    name: "Barbell Curl",
    muscleGroups: ["arms"],
    secondaryMuscles: [],
    equipment: ["barbell"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 75,
    description: "Stand holding a barbell with an underhand grip. Curl the bar up toward your chest by flexing your elbows, keeping them fixed at your sides. Squeeze your biceps hard at the top. Lower slowly.",
    imageQuery: "barbell bicep curl exercise form",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "dumbbell-curl",
    name: "Dumbbell Curl",
    muscleGroups: ["arms"],
    secondaryMuscles: [],
    equipment: ["dumbbells"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 60,
    description: "Curl each dumbbell alternately or simultaneously. Supinate (rotate palm upward) as you curl for maximum bicep contraction. Keep upper arms stationary throughout.",
    imageQuery: "dumbbell bicep curl exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "hammer-curl",
    name: "Hammer Curl",
    muscleGroups: ["arms"],
    secondaryMuscles: [],
    equipment: ["dumbbells"],
    difficulty: 1,
    sets: 3, reps: "10-12", restSecs: 60,
    description: "Hold dumbbells with a neutral grip (thumbs up). Curl them up keeping the neutral grip throughout. This targets the brachialis and brachioradialis in addition to the bicep.",
    imageQuery: "hammer curl dumbbell exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "tricep-pushdown",
    name: "Cable Tricep Pushdown",
    muscleGroups: ["arms"],
    secondaryMuscles: [],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Attach a rope or bar to a high cable. Stand facing the machine and push the attachment down until your elbows are fully extended, squeezing the triceps at the bottom. Allow only forearm movement — upper arms stay at your sides.",
    imageQuery: "cable tricep pushdown exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "skull-crusher",
    name: "Skull Crusher",
    muscleGroups: ["arms"],
    secondaryMuscles: [],
    equipment: ["barbell", "bench"],
    difficulty: 2,
    sets: 3, reps: "10-12", restSecs: 75,
    description: "Lie on a bench with a barbell or EZ-bar. Extend arms straight up from shoulders. Lower the bar toward your forehead by hinging only at the elbows. Press back to full extension. Keep upper arms perpendicular to the floor.",
    imageQuery: "skull crusher tricep exercise bench barbell",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "dips",
    name: "Tricep Dips",
    muscleGroups: ["arms"],
    secondaryMuscles: ["chest", "shoulders"],
    equipment: ["none", "bench"],
    difficulty: 2,
    sets: 3, reps: "10-15", restSecs: 90,
    description: "Grip parallel bars or the edge of a bench. Lower your body by bending your elbows until upper arms are roughly parallel to the floor. Keep torso upright to target triceps (lean forward to shift more emphasis to chest). Press back up.",
    imageQuery: "tricep dips exercise parallel bars",
    imageUrl: null,
    category: "compound",
  },

  // ─── CORE ─────────────────────────────────────────────────
  {
    id: "plank",
    name: "Plank",
    muscleGroups: ["core"],
    secondaryMuscles: ["shoulders"],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: null, duration: 45, restSecs: 45,
    description: "Hold a push-up position on your forearms. Create a rigid, straight line from head to heels. Squeeze your core, glutes, and quads. Breathe steadily. Avoid letting hips pike up or sag down.",
    imageQuery: "plank exercise core form",
    imageUrl: null,
    category: "isometric",
  },
  {
    id: "cable-crunch",
    name: "Cable Crunch",
    muscleGroups: ["core"],
    secondaryMuscles: [],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "15-20", restSecs: 60,
    description: "Kneel facing a cable machine with a rope attachment held at your forehead. Crunch downward by flexing your spine — not pulling with your arms. Think of bringing your ribs toward your hips. Hold the contraction briefly.",
    imageQuery: "cable crunch abs exercise kneeling",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "dead-bug",
    name: "Dead Bug",
    muscleGroups: ["core"],
    secondaryMuscles: [],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: "10 each side", restSecs: 45,
    description: "Lie on your back with arms pointing to the ceiling and knees bent at 90°. Slowly extend one arm overhead and the opposite leg toward the floor simultaneously. Return and repeat on the other side. Keep your lower back pressed to the floor throughout.",
    imageQuery: "dead bug exercise core stability",
    imageUrl: null,
    category: "stability",
  },
  {
    id: "hanging-knee-raise",
    name: "Hanging Knee Raise",
    muscleGroups: ["core"],
    secondaryMuscles: [],
    equipment: ["pullupbar"],
    difficulty: 2,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Hang from a pull-up bar. Bring your knees toward your chest by flexing your hips and rounding your lower back at the top. Lower with control. Avoid swinging — if you swing, pause between reps.",
    imageQuery: "hanging knee raise abs exercise bar",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "ab-wheel-rollout",
    name: "Ab Wheel Rollout",
    muscleGroups: ["core"],
    secondaryMuscles: ["shoulders", "back"],
    equipment: ["none"],
    difficulty: 3,
    sets: 3, reps: "8-12", restSecs: 75,
    description: "Kneel and grip an ab wheel (or use a barbell). Roll forward until your body is nearly horizontal, keeping your core maximally braced. Pull back to the start by contracting your abs — not by pushing with your arms.",
    imageQuery: "ab wheel rollout exercise core",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "russian-twist",
    name: "Russian Twist",
    muscleGroups: ["core"],
    secondaryMuscles: [],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: "20 total", restSecs: 45,
    description: "Sit on the floor with knees bent, torso leaned back ~45°. Hold your hands together or hold a weight. Rotate your torso side to side, touching the floor (or weight) beside each hip. Elevate your feet for extra challenge.",
    imageQuery: "russian twist exercise obliques",
    imageUrl: null,
    category: "isolation",
  },

  // ─── LEGS ─────────────────────────────────────────────────
  {
    id: "barbell-squat",
    name: "Barbell Back Squat",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: ["core"],
    equipment: ["barbell"],
    difficulty: 3,
    sets: 4, reps: "5-8", restSecs: 150,
    description: "Bar on your upper traps, feet shoulder-width with toes slightly out. Brace your core, hinge and descend until thighs are parallel (or below). Drive through your full foot, keeping your chest tall and knees tracking over toes. Stand explosively.",
    imageQuery: "barbell back squat form exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "goblet-squat",
    name: "Goblet Squat",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: ["core"],
    equipment: ["dumbbells", "kettlebell"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 75,
    description: "Hold a dumbbell or kettlebell vertically at chest height. Squat down keeping the weight close to your body, elbows tracking inside your knees at the bottom. Great for quad development and learning squat mechanics.",
    imageQuery: "goblet squat dumbbell exercise form",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "romanian-deadlift",
    name: "Romanian Deadlift",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: ["back"],
    equipment: ["barbell", "dumbbells"],
    difficulty: 2,
    sets: 3, reps: "8-12", restSecs: 90,
    description: "Hold a barbell or dumbbells with arms straight. Hinge at the hips, pushing them back while lowering the weight along your legs. Feel a deep hamstring stretch, then drive your hips forward to return. Keep a neutral spine throughout.",
    imageQuery: "romanian deadlift hamstring exercise RDL",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "leg-press",
    name: "Leg Press",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: [],
    equipment: ["machine"],
    difficulty: 1,
    sets: 3, reps: "10-15", restSecs: 90,
    description: "Sit in the leg press with feet shoulder-width on the platform. Lower the platform toward your chest in a controlled manner, going as deep as your mobility allows without your lower back lifting off the pad. Press back to near full extension.",
    imageQuery: "leg press machine exercise gym",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "leg-curl",
    name: "Lying Leg Curl",
    muscleGroups: ["legs"],
    secondaryMuscles: [],
    equipment: ["machine"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Lie face down on the leg curl machine with the pad just above your heels. Curl your heels toward your glutes, squeezing the hamstrings hard at the top. Lower slowly. Avoid lifting your hips off the pad.",
    imageQuery: "lying leg curl machine hamstring exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "leg-extension",
    name: "Leg Extension",
    muscleGroups: ["legs"],
    secondaryMuscles: [],
    equipment: ["machine"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 60,
    description: "Sit in the machine with the pad on top of your lower shins. Extend your legs fully, squeezing the quads hard at the top. Hold for 1 second, then lower slowly. Avoid swinging the weight.",
    imageQuery: "leg extension machine quadriceps exercise",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "lunge",
    name: "Dumbbell Lunge",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: ["core"],
    equipment: ["dumbbells", "none"],
    difficulty: 1,
    sets: 3, reps: "10 each leg", restSecs: 75,
    description: "Step forward with one foot, lowering your back knee toward the floor. Keep your front shin vertical and torso upright. Push back through your front heel to return. Alternate legs or complete all reps on one side before switching.",
    imageQuery: "dumbbell lunge exercise legs",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "calf-raise",
    name: "Standing Calf Raise",
    muscleGroups: ["legs"],
    secondaryMuscles: [],
    equipment: ["none", "machine"],
    difficulty: 1,
    sets: 4, reps: "15-20", restSecs: 45,
    description: "Stand with feet hip-width. Rise onto the balls of your feet as high as possible, squeezing calves hard at the top. Pause, then lower your heels below the starting position for a full stretch. Slow and controlled beats heavy weight here.",
    imageQuery: "standing calf raise exercise gym",
    imageUrl: null,
    category: "isolation",
  },
  {
    id: "step-up",
    name: "Dumbbell Step-Up",
    muscleGroups: ["legs", "glutes"],
    secondaryMuscles: ["core"],
    equipment: ["dumbbells", "none"],
    difficulty: 1,
    sets: 3, reps: "10 each leg", restSecs: 60,
    description: "Stand in front of a bench or box. Step one foot up and drive through that heel to bring your body up. Stand fully on the box, then lower the other foot back to the floor. Control the descent.",
    imageQuery: "dumbbell step up exercise box",
    imageUrl: null,
    category: "compound",
  },

  // ─── GLUTES ───────────────────────────────────────────────
  {
    id: "hip-thrust",
    name: "Barbell Hip Thrust",
    muscleGroups: ["glutes"],
    secondaryMuscles: ["legs"],
    equipment: ["barbell", "bench"],
    difficulty: 2,
    sets: 4, reps: "10-12", restSecs: 90,
    description: "Sit with your upper back against a bench, barbell across your hips. Plant feet flat. Drive your hips to full extension by squeezing your glutes hard — your shin should be vertical at the top. Hold the contraction, then lower.",
    imageQuery: "barbell hip thrust glute exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "glute-bridge",
    name: "Glute Bridge",
    muscleGroups: ["glutes"],
    secondaryMuscles: ["legs", "core"],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: "15-20", restSecs: 45,
    description: "Lie on your back with knees bent and feet flat on the floor. Drive through your heels and squeeze your glutes to lift your hips until your body forms a straight line from shoulders to knees. Hold, then lower.",
    imageQuery: "glute bridge bodyweight exercise floor",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "sumo-squat",
    name: "Sumo Squat",
    muscleGroups: ["glutes", "legs"],
    secondaryMuscles: [],
    equipment: ["dumbbells", "none"],
    difficulty: 1,
    sets: 3, reps: "12-15", restSecs: 75,
    description: "Take a wide stance with toes pointing out at 45°. Hold a weight between your legs or at chest. Squat straight down, keeping your chest tall and knees tracking over your toes. The wide stance emphasizes glutes and inner thighs.",
    imageQuery: "sumo squat dumbbell wide stance exercise",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "cable-kickback",
    name: "Cable Glute Kickback",
    muscleGroups: ["glutes"],
    secondaryMuscles: [],
    equipment: ["cables"],
    difficulty: 1,
    sets: 3, reps: "15 each side", restSecs: 45,
    description: "Attach an ankle cuff to a low cable. Hold onto the machine for balance. Kick the attached leg straight back until your glute is fully contracted. Avoid arching your lower back. Lower under control.",
    imageQuery: "cable glute kickback exercise machine",
    imageUrl: null,
    category: "isolation",
  },

  // ─── FULL BODY ────────────────────────────────────────────
  {
    id: "deadlift",
    name: "Conventional Deadlift",
    muscleGroups: ["fullbody", "back", "legs", "glutes"],
    secondaryMuscles: ["arms", "core"],
    equipment: ["barbell"],
    difficulty: 3,
    sets: 4, reps: "3-6", restSecs: 180,
    description: "Feet hip-width, bar over mid-foot. Hinge down to grip the bar. Set your back flat, chest tall, shoulders just over the bar. Leg-press the floor away as you pull the bar up along your legs. Lock out hips and knees together at the top.",
    imageQuery: "conventional deadlift barbell form technique",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "kettlebell-swing",
    name: "Kettlebell Swing",
    muscleGroups: ["fullbody", "glutes", "legs"],
    secondaryMuscles: ["core", "back"],
    equipment: ["kettlebell"],
    difficulty: 2,
    sets: 4, reps: "15-20", restSecs: 60,
    description: "Hinge at the hips holding the kettlebell with both hands. Drive your hips forward explosively to swing the bell to shoulder height. It's a hip hinge, not a squat — your arms are just a pendulum. Absorb the swing on the way down.",
    imageQuery: "kettlebell swing exercise form hip hinge",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "burpee",
    name: "Burpee",
    muscleGroups: ["fullbody", "cardio"],
    secondaryMuscles: ["chest", "arms", "core", "legs"],
    equipment: ["none"],
    difficulty: 3,
    sets: 3, reps: "10-15", restSecs: 60,
    description: "From standing, drop your hands to the floor and jump your feet back into a plank. Do a push-up (optional), then jump feet forward. Explode upward into a jump with arms overhead. Land softly and repeat.",
    imageQuery: "burpee exercise full body HIIT",
    imageUrl: null,
    category: "compound",
  },
  {
    id: "clean-and-press",
    name: "Dumbbell Clean & Press",
    muscleGroups: ["fullbody", "shoulders"],
    secondaryMuscles: ["legs", "back", "arms"],
    equipment: ["dumbbells"],
    difficulty: 3,
    sets: 3, reps: "8 each side", restSecs: 90,
    description: "Hinge and pick up a dumbbell from the floor. In one explosive move, pull it up and catch it at shoulder height. From there, press it overhead. Lower in reverse. This is a power-based total-body exercise.",
    imageQuery: "dumbbell clean and press exercise power",
    imageUrl: null,
    category: "compound",
  },

  // ─── CARDIO ───────────────────────────────────────────────
  {
    id: "jump-rope",
    name: "Jump Rope",
    muscleGroups: ["cardio", "legs"],
    secondaryMuscles: ["arms", "core"],
    equipment: ["none"],
    difficulty: 1,
    sets: 3, reps: null, duration: 60, restSecs: 30,
    description: "Jump rope with small jumps on the balls of your feet. Keep elbows close to your sides and rotate only with your wrists. Stay light and relaxed — efficiency matters more than speed. Aim for a steady rhythm.",
    imageQuery: "jump rope exercise cardio fitness",
    imageUrl: null,
    category: "cardio",
  },
  {
    id: "mountain-climbers",
    name: "Mountain Climbers",
    muscleGroups: ["cardio", "core"],
    secondaryMuscles: ["shoulders", "chest"],
    equipment: ["none"],
    difficulty: 2,
    sets: 3, reps: null, duration: 40, restSecs: 20,
    description: "Start in a high plank. Drive alternate knees to your chest as fast as you can while keeping your hips level and core braced. Think of it as running in a plank position. The faster you go, the more cardio it becomes.",
    imageQuery: "mountain climbers exercise cardio core plank",
    imageUrl: null,
    category: "cardio",
  },
  {
    id: "box-jump",
    name: "Box Jump",
    muscleGroups: ["cardio", "legs", "glutes"],
    secondaryMuscles: ["core"],
    equipment: ["none"],
    difficulty: 2,
    sets: 4, reps: "8-10", restSecs: 60,
    description: "Stand in front of a box or step. Swing your arms back and drop into a quarter squat. Explode upward, driving your arms forward, and land softly with bent knees on the box. Step down (don't jump down) and reset.",
    imageQuery: "box jump plyometric exercise gym",
    imageUrl: null,
    category: "plyometric",
  },
];

// ============================================================
// WORKOUT GENERATION LOGIC
// ============================================================

/**
 * Given user selections, return a structured workout plan.
 * The function ensures muscle group balance — e.g., legs won't
 * just pick 10 calf exercises; it covers quads, hamstrings,
 * glutes, and calves proportionally.
 */
export function generateWorkout({ muscleGroups, equipment, timeMinutes, intensity }) {
  const intensityNum = parseInt(intensity);
  const totalTime = parseInt(timeMinutes);

  // Estimate exercises based on time (avg ~5-7 min per exercise with warmup)
  const warmupTime = 5;
  const cooldownTime = 3;
  const workTime = totalTime - warmupTime - cooldownTime;
  const avgExerciseTime = intensityNum >= 3 ? 6 : 7; // harder = shorter rest
  const targetExercises = Math.max(3, Math.min(10, Math.floor(workTime / avgExerciseTime)));

  // Filter by equipment
  const availableEquipment = new Set(equipment);
  const eligible = EXERCISES.filter(ex =>
    ex.equipment.some(eq => availableEquipment.has(eq)) &&
    ex.difficulty <= Math.min(3, intensityNum + 1) &&
    ex.difficulty >= Math.max(1, intensityNum - 1)
  );

  // Map muscle group aliases
  const expandedGroups = new Set();
  muscleGroups.forEach(g => {
    expandedGroups.add(g);
    if (g === "fullbody") {
      ["chest", "back", "shoulders", "arms", "core", "legs", "glutes"].forEach(x => expandedGroups.add(x));
    }
    if (g === "arms") {
      expandedGroups.add("arms");
    }
    if (g === "legs") {
      expandedGroups.add("legs");
      expandedGroups.add("glutes");
    }
  });

  // Sub-muscle balance targets for legs
  const LEG_BALANCE = {
    quads: ["barbell-squat", "goblet-squat", "leg-press", "leg-extension", "lunge", "step-up", "sumo-squat"],
    hamstrings: ["romanian-deadlift", "leg-curl"],
    calves: ["calf-raise"],
    glutes: ["hip-thrust", "glute-bridge", "cable-kickback"],
  };

  // Group eligible exercises by their primary muscle group
  const byGroup = {};
  eligible.forEach(ex => {
    ex.muscleGroups.forEach(mg => {
      if (expandedGroups.has(mg)) {
        if (!byGroup[mg]) byGroup[mg] = [];
        byGroup[mg].push(ex);
      }
    });
  });

  const selected = [];
  const usedIds = new Set();

  // Helper: pick random from array
  const pickRandom = (arr) => {
    if (!arr || arr.length === 0) return null;
    const available = arr.filter(e => !usedIds.has(e.id));
    if (available.length === 0) return null;
    const pick = available[Math.floor(Math.random() * available.length)];
    usedIds.add(pick.id);
    return pick;
  };

  const requestedGroups = muscleGroups.filter(g => g !== "cardio");

  if (requestedGroups.length === 0 || muscleGroups.includes("fullbody")) {
    // Full body: distribute evenly
    const allGroups = ["chest", "back", "legs", "shoulders", "arms", "core"];
    const perGroup = Math.ceil(targetExercises / allGroups.length);
    allGroups.forEach(group => {
      const pool = byGroup[group] || [];
      for (let i = 0; i < perGroup && selected.length < targetExercises; i++) {
        const ex = pickRandom(pool);
        if (ex) selected.push(ex);
      }
    });
  } else {
    // Focused: distribute proportionally
    // Special legs balance — ensure coverage of quads/hams/calves/glutes
    if (requestedGroups.includes("legs")) {
      const legsExPerCategory = Math.max(1, Math.floor(targetExercises * 0.6 / 4));
      const legPool = byGroup["legs"] || [];
      const glutePool = byGroup["glutes"] || [];

      // Quads
      const quadPool = legPool.filter(e => LEG_BALANCE.quads.includes(e.id));
      for (let i = 0; i < legsExPerCategory; i++) { const e = pickRandom(quadPool); if (e) selected.push(e); }
      // Hamstrings
      const hamPool = legPool.filter(e => LEG_BALANCE.hamstrings.includes(e.id));
      for (let i = 0; i < Math.max(1, legsExPerCategory - 1); i++) { const e = pickRandom(hamPool); if (e) selected.push(e); }
      // Calves (limit to 1)
      const calfPool = legPool.filter(e => LEG_BALANCE.calves.includes(e.id));
      const calf = pickRandom(calfPool); if (calf) selected.push(calf);
      // Glutes
      if (requestedGroups.includes("glutes") || muscleGroups.includes("legs")) {
        for (let i = 0; i < legsExPerCategory; i++) { const e = pickRandom(glutePool); if (e) selected.push(e); }
      }
    }

    // Other groups
    const otherGroups = requestedGroups.filter(g => g !== "legs" && g !== "glutes");
    const remaining = targetExercises - selected.length;
    const perGroup = otherGroups.length > 0 ? Math.ceil(remaining / otherGroups.length) : 0;

    otherGroups.forEach(group => {
      const pool = byGroup[group] || [];
      for (let i = 0; i < perGroup && selected.length < targetExercises; i++) {
        const ex = pickRandom(pool);
        if (ex) selected.push(ex);
      }
    });
  }

  // Add cardio finisher if requested or if intensity is high
  if (muscleGroups.includes("cardio") || (intensityNum >= 3 && totalTime >= 30)) {
    const cardioPool = EXERCISES.filter(e => e.muscleGroups.includes("cardio") && !usedIds.has(e.id));
    const cardioEx = pickRandom(cardioPool);
    if (cardioEx) selected.push(cardioEx);
  }

  // Adjust sets/reps by intensity
  return selected.slice(0, targetExercises).map(ex => {
    const adjusted = { ...ex };
    if (intensityNum === 1) {
      adjusted.sets = Math.max(2, ex.sets - 1);
      adjusted.restSecs = ex.restSecs + 30;
    } else if (intensityNum === 4) {
      adjusted.sets = ex.sets + 1;
      adjusted.restSecs = Math.max(30, ex.restSecs - 30);
    }
    return adjusted;
  });
}

export function estimateWorkoutTime(exercises, intensity) {
  const intensityNum = parseInt(intensity);
  return exercises.reduce((total, ex) => {
    const sets = ex.sets || 3;
    const rest = ex.restSecs || 60;
    const setTime = ex.duration ? ex.duration : 40; // seconds per set
    return total + (sets * setTime) + ((sets - 1) * rest);
  }, 0) / 60 + 8; // +8 for warmup/cooldown
}
