import { productPageMeta, productRouteIds, storeCatalogItems } from "./storeData.js";

export const pages = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "store", label: "Store" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const projectPageIds = ["divine-harvest", "divine-harvest-legacy", "countdown", "ai-anticheat"];
export const routeIds = [...pages.map((page) => page.id), "skills", ...projectPageIds, ...productRouteIds];

export const pageMeta = {
  home: {
    title: "ballai.dev - Game Dev Tools & Assets",
    description:
      "Portfolio and store of Ballai Fokt Jeno, featuring Unity games, game assets, AI security, predictive maintenance, SCADA simulation, Flutter apps, and OpenGL work.",
  },
  projects: {
    title: "Projects | Ballai Fokt Jeno",
    description:
      "Game development, behavior-based AI anti-cheat research, predictive maintenance, automation, Flutter, and OpenGL projects by Ballai Fokt Jeno.",
  },
  store: {
    title: "Ballai - Unity Tools & Game Assets",
    description:
      "Unity tools, game-development systems, and pixel-art assets by Ballai.",
  },
  "divine-harvest": {
    title: "Divine Harvest | Ballai Fokt Jeno",
    description:
      "Divine Harvest is a released Unity Metroidvania with exploration, boss fights, branching endings, and at least 2 hours of content.",
  },
  "divine-harvest-legacy": {
    title: "Divine Harvest: Legacy | Ballai Fokt Jeno",
    description:
      "Return to Ephebor as Commander Sevris in Divine Harvest: Legacy, a standalone 2D Metroidvania. Watch the trailer and download the Windows demo on itch.io.",
    image: "https://ballai.dev/assets/divine-harvest-legacy-cover.webp",
  },
  countdown: {
    title: "CountDown | Ballai Fokt Jeno",
    description:
      "CountDown is a four-day GMTK 2026 arena survivor built around reverse progression, time pressure, bosses, and leaderboard runs.",
  },
  "ai-anticheat": {
    title: "AI Anti-Cheat Research for CS2 | Ballai Fokt Jeno",
    description:
      "An ongoing behavior-based AI anti-cheat research project that analyzes Counter-Strike 2 demos and ranks suspicious actions for human review.",
    image: "https://ballai.dev/assets/project-ai-anticheat.webp",
  },
  about: {
    title: "About | Ballai Fokt Jeno",
    description:
      "About Ballai Fokt Jeno, a game developer and software engineer building Unity games, tools, mobile apps, graphics projects, and applied AI systems.",
  },
  skills: {
    title: "About | Ballai Fokt Jeno",
    description: "About Ballai Fokt Jeno and his game development, software engineering, and frontend certifications.",
  },
  contact: {
    title: "Contact | Ballai Fokt Jeno",
    description:
      "Contact Ballai Fokt Jeno for game development, software engineering, web, automation, and AI security work.",
  },
  ...productPageMeta,
};

export const storeItems = [
  {
    title: "Divine Harvest",
    category: "games",
    kind: "Released game",
    price: "Name your own price",
    image: "assets/project-divine-harvest.webp",
    imageAlt: "Divine Harvest logo",
    text: "A released Unity Metroidvania with exploration, bosses, branching endings, and at least 2 hours of content.",
    tags: ["Windows", "Metroidvania", "Unity"],
    pageId: "divine-harvest",
  },
  {
    title: "Divine Harvest: Legacy",
    category: "games",
    kind: "Windows demo",
    price: "Name your own price",
    image: "assets/divine-harvest-legacy-cover.webp",
    imageAlt: "Commander Sevris on the cover of Divine Harvest: Legacy",
    text: "Explore Ephebor after the fall of the gods in the introductory demo of this standalone Metroidvania.",
    tags: ["Windows", "Metroidvania", "Dark fantasy"],
    pageId: "divine-harvest-legacy",
  },
  {
    title: "CountDown",
    category: "games",
    kind: "4 day project",
    price: "Playable jam build",
    image: "assets/countdown-cover.webp",
    imageAlt: "CountDown cover",
    text: "A four-day GMTK arena survivor about starting powerful, losing abilities, and racing against time.",
    tags: ["GMTK 2026", "Browser", "Windows", "Linux"],
    pageId: "countdown",
  },
  ...storeCatalogItems,
];

export const projects = [
  {
    id: "ai-anticheat",
    name: "AI Anti-Cheat Research",
    type: "Featured ongoing research",
    summary:
      "A behavior-based CS2 demo analysis pipeline for ranking suspicious player-rounds and actions while keeping human review in control.",
    accent: "anticheat",
    featured: true,
    image: "assets/project-ai-anticheat.webp",
    imageAlt: "AI Anti-Cheat behavior-based detection research banner",
  },
  {
    id: "divine-harvest",
    name: "Divine Harvest",
    type: "Released Unity Metroidvania",
    summary:
      "An indie Unity Metroidvania finished and released on April 19, 2026, with at least 2 hours of content.",
    accent: "harvest",
    image: "assets/project-divine-harvest.webp",
    imageAlt: "Divine Harvest game logo",
  },
  {
    id: "divine-harvest-legacy",
    name: "Divine Harvest: Legacy",
    type: "2D Metroidvania in development",
    summary:
      "Return to Ephebor as Commander Sevris and face the Covenant in a standalone follow-up to Divine Harvest. Play the introductory demo on Windows.",
    accent: "legacy",
    badge: "Demo available",
    image: "assets/divine-harvest-legacy-cover.webp",
    imageAlt: "Commander Sevris on the cover of Divine Harvest: Legacy",
  },
  {
    id: "seconds-thief-3d",
    name: "Second's Thief",
    type: "Upcoming 3D isometric action game",
    summary:
      "A new frontier action adventure starring Rook Morrow, with gun-and-sword combat, contracts, and a race against the clock. Separate from the GMTK prototype.",
    accent: "thief-3d",
    upcoming: true,
    graphicTitle: "SECOND'S THIEF",
    graphicSubtitle: "THE NEW 3D GAME",
  },
  {
    id: "countdown",
    name: "CountDown",
    type: "4 day project",
    summary:
      "A GMTK 2026 arena survivor made in four days, about losing power while fighting for more time.",
    accent: "countdown",
    image: "assets/countdown-cover.webp",
    imageAlt: "CountDown game cover",
  },
  {
    id: "predictive-maintenance",
    name: "Predictive Maintenance Control Center",
    type: "Machine learning and cloud application",
    summary:
      "An AI4I maintenance dashboard that classifies observed operating conditions with a calibrated Random Forest and demonstrated Cloud Run, BigQuery, and Looker Studio integration.",
    accent: "predictive",
    image: "assets/project-predictive-maintenance.webp",
    imageAlt: "Predictive Maintenance Control Center equipment overview with filters, failure counts, risk estimates, and charts",
    href: "https://github.com/Ballaii/predictive-maintenance-control-center",
    linkLabel: "View repository",
  },
  {
    id: "malware-ai",
    name: "AI Malware Detection",
    type: "Neural network security tool",
    summary:
      "A machine learning project for detecting malicious software patterns and improving threat classification workflows.",
    accent: "neural",
    image: "assets/project-malware-detection.webp",
    imageAlt: "Illustration of malware detection with magnifying glass and computer",
  },
  {
    id: "automation",
    name: "Automation and HVAC Simulation",
    type: "Internship work",
    summary:
      "SCADA internship work modelling heat flow, insulation, window state, gas heating, A/C modes, and monthly energy reports.",
    accent: "automation",
    image: "assets/project-accenture.webp",
    imageAlt: "Accenture logo",
  },
  {
    id: "fitness-tracker",
    name: "Chad Goals",
    type: "Flutter mobile app",
    summary:
      "A Flutter/Firebase app for exercise logging, weekly performance scoring, calorie tracking, local caching, and nutrition lookup.",
    accent: "fitness",
    image: "assets/project-chad-goals.webp",
    imageAlt: "Chad Goals Flutter mobile app screenshot",
  },
  {
    id: "graphics-engine",
    name: "3D Graphics Engine",
    type: "Rendering project",
    summary:
      "A C++ OpenGL engine supporting OBJ/FBX loading, GLSL shader pipelines, texture mapping, transforms, and instanced rendering.",
    accent: "graphics",
    image: "assets/project-opengl.webp",
    imageAlt: "OpenGL logo",
  },
];

export const antiCheatResearch = {
  title: "AI Anti-Cheat Research",
  banner: "assets/project-ai-anticheat.webp",
  bannerAlt: "AI Anti-Cheat behavior-based detection research banner",
  lead:
    "I analyze CS2 demos to rank suspicious behavior for human review, with false positives treated as the costliest error.",
  principle:
    "The system does not decide whether a player cheated. It preserves evidence, uncertainty, and model boundaries so a reviewer can inspect the situations that deserve attention.",
  workflow: [
    {
      title: "Parse the demo",
      text: "I extract pseudonymized player ticks, shots, damage, kills, view angles, movement, and round context from offline CS2 demos.",
    },
    {
      title: "Build causal evidence",
      text: "The pipeline constructs player-round, action-window, and temporal features while separating observable knowledge from outcome shortcuts.",
    },
    {
      title: "Score separate channels",
      text: "M2 ranks player-round context, M4 ranks kill windows, and M5 studies 512-tick temporal sequences. Their scores are never averaged blindly.",
    },
    {
      title: "Review with provenance",
      text: "Identifier-safe outputs keep model scores, deterministic evidence rules, technical conditions, and data-quality warnings visibly separate.",
    },
  ],
  metrics: [
    ["795", "source matches audited"],
    ["734,975,247", "raw tick rows audited"],
    ["0.8008", "M2 player-match PR-AUC"],
    ["0.7477", "M5 TCN512 macro PR-AUC"],
  ],
  findings: [
    "M2 v0.2 reached 0.9291 ROC-AUC and 0.8008 PR-AUC in source-match-grouped cross-validation against weak player-match labels.",
    "TCN512 led the M5 temporal comparison in 8 of 10 folds, ahead of GRU512 by 0.0335 PR-AUC in the paired out-of-fold audit.",
    "In one controlled multi-assistance session, M2 placed 13 of 15 target rounds above 0.5 and M4 placed 6 of 15 kill windows above 0.5. None crossed the conservative strict thresholds.",
    "A controlled two-session comparison found shorter median linked reaction latency under assistance, but the sample is descriptive and cannot establish sensitivity or causality.",
  ],
  limitations: [
    "Weak player-match labels do not identify which action or assistance type caused a score.",
    "Current controlled sessions are too limited to estimate sensitivity or a real-world false-positive rate.",
    "Several visibility, hitbox, smoke, and sound measurements still rely on documented proxies.",
    "No current result is deployment-ready or suitable for automatic bans.",
  ],
  next: [
    "Collect event-matched pre, active, and post intervals from additional untouched participants.",
    "Add independent adjudication and calibration on a separate cohort.",
    "Replace visibility proxies with stronger Source 2 geometry and occlusion measurements.",
  ],
};

export const timeline = [
  {
    title: "B.Sc. Information Technology Completed",
    place: "UMFST George Emil Palade",
    date: "July 22, 2026",
    points: [
      "Completed university with Divine Harvest as a game-development focused bachelor's thesis.",
      "Documented the Unity architecture, gameplay systems, boss AI, save security, and narrative systems behind the released build.",
    ],
  },
  {
    title: "Automation Developer Intern",
    place: "Accenture",
    date: "Summer 2025",
    points: [
      "Developed an HVAC environment simulation in WinCC OA for room-level heat flow.",
      "Modelled insulation, open-window factors, gas heating, and A/C modes.",
      "Generated monthly energy expense reports from live process data.",
    ],
  },
  {
    title: "Community Manager",
    place: "Online communities",
    date: "2018-2022",
    points: [
      "Managed servers, moderation flows, and member support.",
      "Organized community events and coordinated team responsibilities.",
      "Handled conflict resolution while keeping spaces welcoming.",
    ],
  },
];

export const skillGroups = [
  {
    name: "Game Development",
    items: ["Unity", "C#", "Gameplay systems", "Boss AI", "Level design", "Input systems", "UI"],
  },
  {
    name: "Engineering",
    items: ["Python", "C", "C++", "Java", "Dart", "SQL", "Git"],
  },
  {
    name: "AI and Security",
    items: ["Neural networks", "Malware analysis", "AES-CBC", "HMAC-SHA256", "Model evaluation"],
  },
  {
    name: "Tools and Platforms",
    items: ["Flutter", "Firebase", "OpenGL", "Docker", "Bash/Linux", "LaTeX", "REST APIs"],
  },
];

export const divineHarvest = {
  id: "divine-harvest",
  theme: "divine-theme",
  title: "Divine Harvest",
  kicker: "Released Metroidvania",
  trailer: "65rzQu2B-PM",
  logo: "assets/project-divine-harvest.webp",
  logoAlt: "Divine Harvest logo",
  actionLabel: "Open itch.io",
  actionUrl: "https://ballaii.itch.io/divine-harvest",
  actionMeta: "Windows download",
  playTitle: "Play Divine Harvest",
  playDescription: "Name your own price on itch.io.",
  lead:
    "Explore a dark pixel-art world, unlock movement abilities, fight hand-built bosses, and uncover two endings in an indie Unity Metroidvania.",
  shortDescription:
    "A released Unity Metroidvania about exploration, ability-gated progression, bosses, and branching endings.",
  about:
    "Divine Harvest is a released Metroidvania built around exploration, ability-gated progression, boss encounters, and branching endings. The project was also my bachelor's thesis, so the game page presents both the playable release and the engineering behind it.",
  meta: [
    ["Status", "Released"],
    ["Release", "Apr 19, 2026"],
    ["Developer", "Ballai Fokt Jeno"],
    ["Platform", "Windows"],
    ["Content", "2+ hours"],
  ],
  tags: ["Metroidvania", "Unity", "Pixel Art", "Boss Fights", "Singleplayer"],
  features: [
    "Explore a connected pixel-art world built around movement upgrades and backtracking.",
    "Fight 15 boss encounters across atmospheric areas and story-driven set pieces.",
    "Follow branching NPC questlines, lore discoveries, and two possible endings.",
    "Play the released Windows build directly from itch.io.",
  ],
  screenshots: [
    {
      src: "assets/divine-harvest-01.webp",
      alt: "Divine Harvest gameplay screenshot with ornate interior and character platforming",
    },
    {
      src: "assets/divine-harvest-02.webp",
      alt: "Divine Harvest screenshot showing character dialogue and glowing effects",
    },
    {
      src: "assets/divine-harvest-03.webp",
      alt: "Divine Harvest cave environment screenshot with purple lighting",
    },
    {
      src: "assets/divine-harvest-04.webp",
      alt: "Divine Harvest dark red atmospheric boss or story scene",
    },
  ],
  technicalIntro:
    "Divine Harvest was also my bachelor's thesis project. The thesis documents the architecture behind a Unity Metroidvania with persistent world state, scene transitions, boss AI, input abstraction, secure saves, and branching narrative.",
  systems: [
    {
      title: "PersistentObjects Architecture",
      text:
        "A DontDestroyOnLoad prefab bootstraps 27 global managers before any scene loads, preserving world, player, map, story, and combat state across 100+ room transitions.",
    },
    {
      title: "Three-Tier Data Model",
      text:
        "Static ScriptableObject definitions, persistent runtime managers, and scene-local components stay separated so gameplay data does not collapse into scene lifecycle problems.",
    },
    {
      title: "Secure Save Pipeline",
      text:
        "The save system uses AES-CBC encryption, HMAC-SHA256 integrity validation, constant-time comparison, three save slots, and readable metadata for the save UI.",
    },
    {
      title: "Boss AI Evolution",
      text:
        "Boss logic evolved from animator-driven coroutines into graph-based Unity Behavior pipelines, with object pooling reducing projectile instantiation overhead.",
    },
    {
      title: "Input Abstraction",
      text:
        "Runtime remapping and a 177-entry keybind icon database support keyboard, PlayStation, and Xbox input aliases without hardcoded UI references.",
    },
    {
      title: "Narrative Systems",
      text:
        "Branching dialogue, lore items, NPC questlines, a recurring hub, and dual endings tie progression systems to the world fiction.",
    },
  ],
  sideFeatures: ["Single-player", "Controller movement support", "Multiple endings", "Secure save system"],
  requirements: ["OS: Windows", "Build: Downloadable itch.io package", "Storage: 395 MB package"],
};

export const divineHarvestLegacy = {
  id: "divine-harvest-legacy",
  theme: "legacy-theme",
  title: "Divine Harvest: Legacy",
  trailer: "7wuYvIgRlzI",
  trailerPoster: "assets/divine-harvest-legacy-trailer.webp",
  logo: "assets/divine-harvest-legacy-cover.webp",
  logoAlt: "Sevris in a hood and mask against the golden skyline of Ephebor",
  actionLabel: "Get the demo on itch.io",
  actionUrl: "https://ballaii.itch.io/divine-harvest-legacy#download",
  actionMeta: "Version 0.1 · ZIP · 421 MB",
  playTitle: "Play the Windows demo",
  playDescription: "Name your own price on itch.io.",
  lead:
    "You fought to free Ephebor from its gods. Now the Covenant offers order at the price of obedience.",
  shortDescription:
    "Return as Commander Sevris in a standalone 2D Metroidvania. You can start here without playing Divine Harvest.",
  about:
    "With Mahena gone, the people of Ephebor are rebuilding. Beneath the western shores, an ancient sovereign has awakened. Follow Sevris from sunlit woods into burial chambers and fortresses, finding shortcuts back to places that once seemed out of reach.",
  originalGame: "divine-harvest",
  meta: [
    ["Status", "In development"],
    ["Developer", "Sablewren Studio"],
    ["Platform", "Windows"],
  ],
  tags: ["Metroidvania", "Dark fantasy", "Single-player"],
  featuresTitle: "Planned for the full game",
  features: [
    "Switch between five weapons, each with its own parry and counterattack.",
    "Combine Flame, Thunder, Frost and Shadow to trigger elemental reactions.",
    "Use new abilities to open hidden routes and equip Bound Masks to change how you explore.",
    "Seek out optional guardians and discover multiple endings.",
  ],
  screenshots: [
    { src: "assets/divine-harvest-legacy-wilderness.webp", alt: "Sevris in the sunlit woods of the Wilderness" },
    { src: "assets/divine-harvest-legacy-colossus.webp", alt: "Sevris facing the Overgrown Colossus on a stone bridge" },
    { src: "assets/divine-harvest-legacy-fortress.webp", alt: "A fiery attack on a rocky path beneath red peaks" },
    { src: "assets/divine-harvest-legacy-chamber.webp", alt: "A beam of light falling on a purple shrine in an underground chamber" },
  ],
  technicalIntro:
    "I first prototyped Legacy as a 3D hack-and-slash game. After wrestling with the camera, I returned to 2D and focused on how each area connects to the next.",
  systems: [
    {
      title: "From models to sprites",
      text: "My original Aseprite file for Sevris reached 871 frames across 90 animation tags. I started rendering animated 3D models into 2D sprite sheets, then used the same process for NPCs and portraits.",
    },
    {
      title: "Building the cover",
      text: "I rendered Sevris in Blender and layered the character over scenery from the game in PhotoCraft.",
    },
    {
      title: "Sound and voice",
      text: "I mixed and mastered sounds from Pixabay for the effects. Timi, Darius and I recorded the voices for the demo.",
    },
  ],
  devlog: "https://ballaii.itch.io/divine-harvest-legacy/devlog/1855606/how-divine-harvest-legacy-was-made",
};

export const countdown = {
  id: "countdown",
  theme: "countdown-theme",
  title: "CountDown",
  kicker: "4 day GMTK project",
  trailer: "HKM7NeKsCu8",
  logo: "assets/countdown-cover.webp",
  logoAlt: "CountDown cover",
  actionLabel: "Play now",
  actionUrl: "https://ballaii.itch.io/countdown",
  actionMeta: "Game jam build",
  playTitle: "CountDown",
  playDescription: "Four-day GMTK 2026 project, playable on itch.io.",
  lead:
    "Start powerful, lose power as the run escalates, and fight to buy back enough time to stay alive.",
  shortDescription:
    "A four-day arena survivor where every run pushes you toward losing power instead of gaining it.",
  about:
    "CountDown was built in four days for GMTK Game Jam 2026. Kills and XP push the run toward level-down events, stripping comfort away while waves and bosses pressure the arena. It remains distinct from the expanded 3D isometric game Second's Thief, which is now in development.",
  meta: [
    ["Status", "4 day project"],
    ["Developer", "Ballai Fokt Jeno"],
    ["Platforms", "Browser, Windows, Linux"],
    ["Origin", "GMTK Game Jam 2026"],
  ],
  tags: ["Arena Shooter", "Bullet Hell", "Roguelike", "Leaderboard", "Pixel Art", "Singleplayer"],
  features: [
    "Start powerful, then lose tiers, tools, and comfort as the run counts down.",
    "Survive waves and bosses in the original 2D jam arena.",
    "Draft builds with contracts, boons, curses, time orbs, and XP refunds.",
    "Set your name, chase the leaderboard, and compete for survival time.",
  ],
  screenshots: [
    { src: "assets/countdown-01.webp", alt: "CountDown gameplay screenshot showing arena action" },
    { src: "assets/countdown-02.webp", alt: "CountDown screenshot with player, enemies, and arena effects" },
    { src: "assets/countdown-03.webp", alt: "CountDown screenshot showing combat and interface" },
    { src: "assets/countdown-04.webp", alt: "CountDown screenshot showing another arena encounter" },
  ],
  technicalIntro:
    "CountDown is designed around a reverse-progression run loop: kills and XP push the player toward level-down events instead of upgrades. The systems that matter most are run state, ability tier stripping, time pickups, refunds, draft choices, leaderboard naming, and wave/boss pacing.",
  systems: [
    {
      title: "Reverse Progression",
      text:
        "The core pressure comes from losing power over time. The player begins strong, so the design challenge is keeping later fights readable when the build is thinner.",
    },
    {
      title: "Run Economy",
      text:
        "Time orbs and XP refunds create short-term decisions: keep fighting, recover a few seconds, or accept a risky contract, boon, or curse.",
    },
    {
      title: "Jam Scope",
      text:
        "The public page positions the game as a GMTK 2026 submission made under jam constraints, so the implementation emphasizes a strong central mechanic over long-form content.",
    },
  ],
  sideFeatures: ["Single-player", "Browser playable", "Leaderboard", "No generative AI used"],
  praise: [
    { author: "Void", text: "Favorite game in the gamejam right now." },
    { author: "BotellaDeRon", text: "Awesome game. Impressed you made this in just 4 days." },
    { author: "Marke'd studio", text: "Very great work, I like your art style." },
    { author: "ScepticDope", text: "Pretty dope!" },
  ],
  sourceUrl: "https://itch.io/jam/gmtk-jam-2026/rate/4816977",
};
