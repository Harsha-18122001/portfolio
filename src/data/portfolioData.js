export const portfolioData = {
  profile: {
    name: "MIRA / DEV",
    title: "GAME DEVELOPER / SYSTEMS THINKER",
    heroHeadlinePrefix: "I build worlds ",
    heroHeadlineItalic: "that teach players ",
    heroHeadlineSuffix: "how to feel.",
    bio: "Gameplay programmer and technical designer turning curious mechanics into worlds worth getting lost in.",
    location: "Based in Helsinki",
    availability: "Available for 2025",
    currentFocus: "Currently making small worlds with big feelings.",
    portfolioCode: "PORTFOLIO / 2025 - 01",
  },
  
  projects: [
    {
      id: "mosslight",
      number: "001",
      fieldNote: "FIELD NOTE / 01",
      category: "NARRATIVE EXPLORATION / PC",
      title: "Mosslight",
      description: "A quiet forest game about repairing a lighthouse with a creature that only appears when you stop looking for it.",
      image: "./images/mosslight.jpg",
      role: "Gameplay programmer + systems designer",
      tools: ["Unity", "C#", "Yarn Spinner", "FMOD"],
      metric: "↳ 42% less onboarding confusion in playtests",
      isPlayable: true,
      caseStudy: {
        subtitle: "Designing presence through gaze mechanics and silent guidance.",
        overview: "Mosslight began with a question: Can we create a companion mechanic where looking away builds trust instead of breaking contact? The game places the player in an overgrown coastal beacon surrounded by forgotten machinery.",
        challenge: "Traditional tutorials break immersion when introducing complex gaze-based mechanics. Players naturally default to looking directly at points of interest, missing subtle environmental cues.",
        solution: "We engineered a dynamic field-of-view perception shader linked to Yarn Spinner dialogue scripts and FMOD spatial audio. When players look away from the creature, spatial audio cues gently shift to signal progress.",
        architecture: [
          "Custom Raycast-based Line of Sight & Peripheral Vision Engine",
          "FMOD Dynamic Audio Occlusion & Spatial Panning",
          "Yarn Spinner State Machine integration for non-linear storytelling",
          "Custom Shader Graph fog-of-war effect driven by player gaze angle"
        ],
        results: [
          "Reduced onboarding text popups by 100%",
          "Achieved 42% reduction in player confusion during lighthouse puzzle phase",
          "Featured at Nordic Game Discovery Contest 2024"
        ]
      }
    },
    {
      id: "neon-courier",
      number: "002",
      fieldNote: "FIELD NOTE / 02",
      category: "PLAYABLE PROTOTYPE / WEBGL",
      title: "Neon Courier",
      description: "A one-button delivery run where route planning happens in the half-second before the city moves.",
      image: "./images/neon_courier.jpg",
      role: "Solo developer",
      tools: ["Godot", "GDScript", "Aseprite", "WebAudio"],
      metric: "↳ Vertical slice built in 10 days, tested by 34 players",
      isPlayable: true,
      caseStudy: {
        subtitle: "Minimalist inputs meeting high-velocity route optimization.",
        overview: "Neon Courier investigates how much skill depth can be squeezed out of a single binary button input. Set in a shifting cyberpunk skyline, players hop between magnetic transit lanes at breakneck speed.",
        challenge: "Single-button games often collapse into simple timing tests. The challenge was introducing tactical depth and micro-decisions without adding extra control bindings.",
        solution: "By tying jump trajectory prediction to a half-second lane scan phase, players select risk/reward routes based on short hold vs quick tap durations.",
        architecture: [
          "Godot 2D Physics Vector Steering Engine",
          "Procedural track generator with variable difficulty curves",
          "WebAudio API synth synthesizer with low-latency browser audio",
          "Aseprite sprite sheet animation pipeline with custom particle emitters"
        ],
        results: [
          "Shipped playable WebGL demo in 10 days",
          "34 playtesters recorded an average session length of 18.4 minutes",
          "91% replayability rate recorded in playtest feedback surveys"
        ]
      }
    },
    {
      id: "tiny-gods",
      number: "003",
      fieldNote: "FIELD NOTE / 03",
      category: "CO-OP SYSTEMS STUDY",
      title: "Tiny Gods",
      description: "A multiplayer toybox about four small deities trying not to break the same village.",
      image: "./images/tiny_gods.jpg",
      role: "Technical designer",
      tools: ["Unreal Engine", "Blueprints", "Perforce"],
      metric: "↳ Reusable ability framework supporting 12 abilities",
      isPlayable: true,
      caseStudy: {
        subtitle: "Emergent physics and elemental combination frameworks in local co-op.",
        overview: "Tiny Gods explores emergent gameplay mechanics where players control tiny elemental deities whose passive powers constantly collide with one another and the environment.",
        challenge: "Preventing chaotic physics interactions from turning into game-breaking glitches or frustating player death loops.",
        solution: "Designed a modular Gameplay Ability System (GAS) architecture with strict interaction priority queues. Elemental effects (Wind + Fire = Firestorm, Water + Earth = Mud) resolve deterministically.",
        architecture: [
          "Unreal Engine Modular Gameplay Ability System (GAS)",
          "Event-driven physics reaction solver for concurrent deity actions",
          "Perforce automated build verification and unit test suite",
          "Custom spectator and telemetry recording tool for playtest analysis"
        ],
        results: [
          "Architected 12 unique elemental abilities with zero state sync conflicts",
          "Supported 4-player simultaneous local couch co-op at locked 60 FPS",
          "Created modular toolkit reused in 2 subsequent internal prototypes"
        ]
      }
    }
  ],

  contextNotes: [
    {
      id: "01",
      title: "Shipped 3 prototypes from brief to playtest"
    },
    {
      id: "02",
      title: "Built reusable gameplay systems for fast iteration"
    },
    {
      id: "03",
      title: "Led weekly playtest reviews across disciplines"
    }
  ],

  toolkit: [
    {
      id: "01",
      category: "Gameplay",
      skills: ["Player feel", "Combat & abilities", "Level scripting", "Cameras & input"]
    },
    {
      id: "02",
      category: "Engineering",
      skills: ["C# / GDScript", "Reusable systems", "Debugging & profiling", "WebGL builds"]
    },
    {
      id: "03",
      category: "Production",
      skills: ["Rapid prototyping", "Playtest facilitation", "Cross-discipline docs", "Perforce / Git"]
    }
  ],

  processSteps: [
    {
      step: "01",
      title: "Brief",
      description: "Find the feeling worth building."
    },
    {
      step: "02",
      title: "Prototype",
      description: "Make the risky bit playable."
    },
    {
      step: "03",
      title: "Playtest",
      description: "Watch what players actually do."
    },
    {
      step: "04",
      title: "Polish",
      description: "Keep the signal. Lose the noise."
    },
    {
      step: "05",
      title: "Ship",
      description: "Document it. Share it. Repeat."
    }
  ],

  contact: {
    email: "hello@miradev.games",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    headlinePrefix: "Have a ",
    headlineEmphasis: "world",
    bio: "I'm always up for talking mechanics, strange little prototypes, and the hard problem hiding inside a good idea."
  }
};
