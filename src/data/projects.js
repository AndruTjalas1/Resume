const projects = [
  {
    id: 1,
    title: "Auto-Mute",
    description:
      "A Windows automation tool that automatically mutes/unmutes system audio based on a customizable schedule. Features include GUI configuration, system tray icon, global hotkey support, persistent watchdog monitoring, and automatic restart on system wake.",
    technologies: ["Python", "Windows Audio Control", "PowerShell", "System Automation"],
    link: "https://github.com/AndruTjalas1/Auto-Mute",
    slug: "auto-mute",
    image: "/images/Auto-Mute/automute1.png",
    imageAlt: "Auto-Mute schedule configuration window",
    caseStudy: {
      eyebrow: "Windows desktop automation",
      intro:
        "Auto-Mute is a Python-based Windows utility that enforces quiet hours automatically. It combines a simple weekly schedule editor, Windows audio control, system tray status, global hotkeys, and a watchdog process that keeps the service running reliably.",
      sections: [
        {
          id: "scheduling",
          title: "Flexible weekly scheduling",
          content:
            "The schedule editor lets a user configure different start and end times for every day of the week. It supports overnight ranges such as 22:00 to 07:00, applies the selected schedule through a JSON configuration, and includes actions for saving, applying the settings to all days, and restoring defaults.",
        },
        {
          id: "controls",
          title: "Foreground and background controls",
          content:
            "Auto-Mute runs in the background while remaining easy to control. Ctrl+Shift+M toggles scheduled muting on or off anywhere in Windows, desktop notifications report state changes, and the tray menu provides status, pause, resume, and exit actions.",
        },
        {
          id: "reliability",
          title: "Persistent and recovery-focused operation",
          content:
            "A Windows scheduled-task setup and watchdog layer launch the utility at login and monitor the Python process. The watchdog can restart Auto-Mute after a crash or after the computer wakes from sleep, while activity logging helps diagnose startup and recovery behavior.",
        },
      ],
    },
    images: [
      {
        sectionId: "scheduling",
        src: "/images/Auto-Mute/automute1.png",
        title: "Configure a quiet schedule",
        alt: "Auto-Mute schedule configuration window for setting start and end times",
        description:
          "The configuration interface shows separate weekday, weekend, and overnight ranges in a clear table. Users can save the schedule or apply one set of times to every day.",
      },
      {
        sectionId: "controls",
        src: "/images/Auto-Mute/automute2.png",
        title: "Enabled system tray state",
        alt: "Green Auto-Mute system tray icon",
        description:
          "The green tray indicator shows that scheduled automatic muting is enabled. The tray application can also surface status and controls without keeping a regular window open.",
      },
      {
        sectionId: "controls",
        src: "/images/Auto-Mute/automute3.png",
        title: "Paused system tray state",
        alt: "Red Auto-Mute system tray icon",
        description:
          "The red tray indicator shows that scheduled muting is paused. This provides a quick visual distinction and lets a user temporarily disable enforcement while retaining normal system audio control.",
      },
    ],
    featured: true,
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built with React and JavaScript to showcase my projects, experience, and technical skills. It includes project filtering, detailed case studies, and a resume download, and is published with GitHub Pages.",
    technologies: ["React", "JavaScript", "CSS3", "GitHub Pages", "React Router"],
    link: "https://andrutjalas1.github.io/Resume/",
    github: "https://github.com/AndruTjalas1/Resume",
    slug: "personal-portfolio",
    image: "/images/Personal Portfolio Website/homepage.png",
    imageAlt: "Homepage of the personal portfolio website",
    caseStudy: {
      eyebrow: "Personal project · React portfolio",
      intro:
        "I built this portfolio to bring my software projects, experience, and technical background together in one place. The site uses reusable React components and data-driven project pages so visitors can browse an overview or dig into the work behind an individual project.",
      sections: [
        {
          id: "home",
          title: "A focused introduction",
          content:
            "The homepage introduces my software engineering background and gives visitors direct paths to my work, background, and resume. A featured-project carousel highlights selected work, while summary cards link to relevant sections elsewhere on the site.",
        },
        {
          id: "projects",
          title: "Projects that are easy to explore",
          content:
            "Project information lives in a shared data file and drives both the project cards and individual case-study pages. Visitors can filter the list by technology, open a project for its longer description and screenshots, or follow its available project and source-code links.",
        },
        {
          id: "about",
          title: "A fuller view of my background",
          content:
            "The About page organizes my education, technical skills, professional experience, awards, and interests into sections. This complements the project-focused pages with more context about what I have studied and the teams and work I have contributed to.",
        },
        {
          id: "implementation",
          title: "Implementation and publishing",
          content:
            "The site is built with React and JavaScript, styled with responsive CSS, and uses React Router for navigation. Hash-based routes support publishing the app as a static GitHub Pages site. The project detail layout also reuses the same case-study structure for each project, keeping screenshots, descriptions, and technology tags together in the project data.",
        },
      ],
    },
    images: [
      {
        sectionId: "home",
        src: "/images/Personal Portfolio Website/homepage.png",
        title: "Homepage and featured work",
        alt: "Personal portfolio homepage with introduction and featured projects",
        description:
          "The homepage introduces the portfolio and highlights selected projects, with clear links to explore the rest of the site.",
      },
      {
        sectionId: "projects",
        src: "/images/Personal Portfolio Website/Projects.png",
        title: "Project catalog",
        alt: "Portfolio projects page showing project cards and technology tags",
        description:
          "Project cards summarize each project and its technologies, with filtering and links to longer case studies.",
      },
      {
        sectionId: "about",
        src: "/images/Personal Portfolio Website/About.png",
        title: "Experience and skills",
        alt: "Portfolio About page with education, skills, and experience sections",
        description:
          "The About page brings together education, technical skills, work experience, and other background information.",
      },
    ],
    featured: true,
  },
  {
    id: 3,
    title: "Shakespeare Genetic Algorithm",
    description:
      "A genetic algorithm implementation that evolves random text to match Shakespeare quotes. Demonstrates evolutionary computation principles with population-based search and fitness evaluation.",
    technologies: ["Genetic Algorithm", "Python", "Evolutionary Computation"],
    link: "https://github.com/AndruTjalas1/Shakespeare-Genetic-Algorithm",
    featured: false,
  },
  {
    id: 4,
    title: "Deep Learning Models and Apps",
    description:
      "A cloud-hosted platform of AI applications featuring RNN, CNN, GAN, and ANN models trained with Python, TensorFlow, and PyTorch. Built with React, FastAPI, and Streamlit, packaged with Docker, and deployed on Vercel and Render.",
    technologies: [
      "Deep Learning",
      "TensorFlow",
      "PyTorch",
      "React",
      "FastAPI",
      "Docker",
      "Vercel",
      "Render",
    ],
    link: "https://deep-learning-projects-green.vercel.app",
    github: "https://github.com/AndruTjalas1/Deep-Learning-Projects",
    featured: false,
  },
  {
    id: 5,
    title: "C-Minus Compiler",
    description:
      "A compiler implementation for the C-Minus language, a subset of C. Features lexical analysis, syntax parsing, semantic analysis, and code generation with complete compiler toolchain functionality.",
    technologies: ["C", "Compiler Design", "Lexical Analysis", "Parser"],
    link: "https://github.com/AndruTjalas1/C-Minus-Compiler",
    featured: false,
  },
  {
    id: 6,
    title: "Polygon",
    description:
      "Collaborating with a team to design a top-down rogue-like game with diverse upgrades, branching options, and strategic lockouts. Built with TypeScript, Phaser, and React, with Python and MongoDB handling game data and server logic.",
    technologies: ["TypeScript", "Phaser", "React", "Python", "MongoDB", "Game Development"],
    link: "https://polygonsurvival.vercel.app",
    github: "https://github.com/nolanrd04/Polygon",
    featured: false,
  },
  {
    id: 7,
    title: "Kafka Weather Tracker",
    description:
      "A real-time data streaming pipeline that uses Apache Kafka to ingest live weather data and process it through producer/consumer services. Containerized with Docker Compose, including Kafka, Zookeeper, and a Kafka UI dashboard for monitoring topics and message flow.",
    technologies: ["Apache Kafka", "Python", "Docker", "Data Streaming"],
    link: "https://github.com/AndruTjalas1/Kafka-weather-tracker",
    featured: false,
  },
  {
    id: 8,
    title: "Ansible LAMP Stack Provisioner",
    description:
      "Automated infrastructure provisioning tool that deploys a full LAMP (Linux, Apache, MySQL, PHP) stack to any Debian/Ubuntu host with a single command. Built with modular Ansible roles, Jinja2 templates, and Ansible Vault for secure credential management.",
    technologies: ["Ansible", "Linux", "Apache", "MySQL", "DevOps"],
    link: "https://github.com/Andrutjalas1/ansible-lamp-provisioner",
    featured: false,
  },
  {
    id: 9,
    title: "CityServe Device Sanitization Compliance System",
    description:
      "1st Place - GCU Cloudathon. A guided digital workflow that walks workers through NIST SP 800-88 compliant device wiping and auto-generates audit-ready compliance certificates. Built for CityServe Arizona during the GCU + AWS Cloud-a-thon hackathon with a FastAPI backend and React/TypeScript frontend.",
    technologies: ["React", "TypeScript", "FastAPI", "Python", "JWT Auth"],
    link: "https://github.com/AndruTjalas1/cloudathon",
    slug: "cityserve",
    image: "/images/cityserve/dashboard.jpg",
    imageAlt: "CityServe device compliance dashboard",
    caseStudy: {
      eyebrow: "1st Place · GCU + AWS Cloud-a-thon",
      intro:
        "CityServe is a device-sanitization compliance system designed for CityServe Arizona. It helps staff prepare donated computers for their next use by guiding the sanitization process and keeping a searchable record of what was done.",
      sections: [
        {
          id: "challenge",
          title: "The challenge",
          content:
            "A donated computer can only be safely reused or redistributed after its storage has been handled appropriately. That means staff need to identify the drive, choose a suitable sanitization procedure, complete the steps correctly, and retain evidence of the result. Without a consistent workflow, the process is difficult to repeat and the record of each device can be hard to verify later. CityServe brings those needs into one place: it gives workers a guided path through the task while giving coordinators a clearer way to review devices and their compliance records.",
        },
        {
          id: "workflow",
          title: "A guided sanitization workflow",
          content:
            "The workflow starts with the worker recording device information and identifying its storage media. That identification matters because the method and instructions depend on the kind of drive being sanitized. CityServe then presents a step-by-step procedure based on the device details, tracks progress as the worker completes it, and collects the information needed to document the outcome. The intended result is a more repeatable process and a compliance certificate that connects the sanitization record to the device, rather than relying on memory or disconnected paperwork.",
        },
        {
          id: "oversight",
          title: "Search, administration, and insights",
          content:
            "Sanitization is only one part of the operational picture: staff also need to find a device again, check its status, and understand progress across the organization. The prototype includes searchable device records, an administrative analytics view, and an Insights page for asking natural-language questions about device data. Together, these views are intended to help a worker return to an individual device's history and help administrators spot patterns or follow up on records that need attention.",
        },
        {
          id: "architecture",
          title: "Architecture and implementation",
          content:
            "The application interface uses React and TypeScript, with a FastAPI and Python backend and JWT-based authentication. The small-scale architecture document describes a prototype centered on an EC2 application server, with AWS storage, database, and document-processing services supporting it. The same project materials also outline a separate production direction with multiple Availability Zones, load balancing, autoscaling, and asynchronous messaging. These are two different stages of the design—not a claim that the proposed production architecture was already deployed. The prototype document also records areas for future hardening, including availability and certificate signing.",
        },
      ],
      demoVideo: {
        embedUrl:
          "https://www.youtube-nocookie.com/embed/Fr5nHxunxcw?autoplay=1&mute=1&loop=1&playlist=Fr5nHxunxcw",
      },
    },
    images: [
      {
        sectionId: "challenge",
        src: "/images/cityserve/dashboard.jpg",
        title: "A quick view of device operations",
        alt: "CityServe device compliance dashboard showing summary metrics and recent activity",
        description:
          "The dashboard brings device and sanitization activity into one view. Staff can quickly scan the current workload and recent records before opening a specific device or workflow.",
      },
      {
        sectionId: "oversight",
        src: "/images/cityserve/ai-insights.jpg",
        title: "Ask questions about device records",
        alt: "CityServe AI Insights page for asking natural-language questions about device data",
        description:
          "The Insights page provides a natural-language entry point for exploring device data. It is intended to help administrators query records without manually assembling filters for every question.",
      },
      {
        sectionId: "oversight",
        src: "/images/cityserve/device-search.jpg",
        title: "Find a device and its record",
        alt: "CityServe device search page with filters and matching device records",
        description:
          "Search and filters help staff locate devices in the system and review their recorded status. This makes it easier to return to a device's sanitization history and associated information.",
      },
      {
        sectionId: "oversight",
        src: "/images/cityserve/admin-analytics.jpg",
        title: "Monitor organization-wide progress",
        alt: "CityServe admin analytics dashboard showing device and compliance statistics",
        description:
          "The administrative analytics view summarizes device and compliance information so coordinators can monitor activity across the organization instead of checking records one at a time.",
      },
      {
        sectionId: "workflow",
        src: "/images/cityserve/identify-drive.jpg",
        title: "Identify the drive before sanitizing",
        alt: "CityServe guided workflow for identifying a device's storage drive",
        description:
          "This workflow guides a worker through identifying the installed storage drive. Knowing the drive type is an important preparation step because the sanitization procedure depends on the media being handled.",
      },
      {
        sectionId: "workflow",
        src: "/images/cityserve/wipe-procedure.jpg",
        title: "Follow a guided sanitization procedure",
        alt: "CityServe step-by-step NIST SP 800-88 drive sanitization procedure",
        description:
          "The procedure screen presents the assigned sanitization steps and tracks progress as the worker completes them. The workflow is designed to make the process easier to follow and to capture information for the resulting compliance record.",
      },
      {
        sectionId: "architecture",
        src: "/images/cityserve/aws-architecture.jpg",
        title: "Documented prototype architecture",
        alt: "AWS architecture diagram for the documented CityServe prototype",
        description:
          "The prototype diagram documents the small-scale design, including a CloudFront-served frontend, an EC2 application server, DynamoDB, Lambda-based document processing, and S3 storage. It represents the architecture documented for the prototype, not a claim that every component is currently deployed.",
      },
      {
        sectionId: "architecture",
        src: "/images/cityserve/aws-ha-architecture.jpg",
        title: "Proposed high-availability architecture",
        alt: "AWS diagram of the proposed CityServe high-availability architecture with load balancing and asynchronous processing",
        description:
          "This second diagram presents a proposed production direction: multi-Availability Zone application capacity behind a load balancer, with asynchronous messaging and supporting AWS services. It is a forward-looking design, distinct from the documented prototype.",
      },
    ],
    featured: true,
  },
  {
    id: 10,
    title: "MBG Stat Tracking Website",
    description:
      "A board game play tracking website that lets players log games and view stats over time, backed by Firestore for real-time data storage. Built as a full-stack app with a Node.js backend and React frontend.",
    technologies: ["React", "Node.js", "Firestore", "JavaScript"],
    link: "https://mbg-stat-tracking-f595f637c692.herokuapp.com",
    featured: false,
  },
  {
    id: 12,
    title: "Holiday RPG Boss Battle",
    description:
      "A Christmas present that became a project: a turn-based boss battle I built for my family to play together on the TV, using their phones as controllers. This public version swaps the personal moves, references, and images for generic ones.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "PeerJS", "WebRTC", "Vitest", "GitHub Pages"],
    link: "https://andrutjalas1.github.io/Christmas-Game-Public/",
    github: "https://github.com/AndruTjalas1/Christmas-Game-Public",
    slug: "holiday-boss-battle",
    image: "/images/Christmas-Game/Lobby.png",
    imageAlt: "Holiday RPG Boss Battle lobby with a QR code, room code, and four hero slots",
    caseStudy: {
      eyebrow: "Personal project · Browser game",
      snowfall: true,
      intro:
        "I made this game as a Christmas present for my family: a boss battle where they could play as a team, with personalized moves, inside references, and images made just for them. Everyone gathers around the TV, picks a hero on their phone, and takes on the boss together.",
      sections: [
        {
          id: "story",
          title: "A present you can play",
          content:
            "The fun of the original was seeing ourselves in it. The moves and references meant something to the people playing, so the game had to be easy enough for everyone to join in, whatever their comfort with games or technology. The version shown here is the same game with a few improvements and generic heroes, because my family's details belong with my family and not on the internet.",
        },
        {
          id: "lobby",
          title: "Made for the living room",
          content:
            "I designed it to be played on a TV, whether cast from another device, connected over HDMI, or opened directly from the web deployment. Players join by scanning a QR code. In case that fails, they can open the address and type the four-letter room code by hand. Anyone without a phone connected can still be played from the host screen, so a network hiccup does not have to end the game.",
        },
        {
          id: "controller",
          title: "Why phones?",
          content:
            "Everyone in my family already knows how to use a phone. Each person could tap their own choices and feel in control of their hero, and it made my life a little easier too. A player sees large move buttons only on their turn, along with their health and stamina, and picks a target when a move is meant for a teammate.",
        },
        {
          id: "battle",
          title: "Teaming up against the boss",
          content:
            "Each hero has four moves, from quick attacks to heals and finishing blows, and the stronger ones cost stamina. That gives players a reason to think about when to hit hard and when to help a teammate. After the living heroes act, the boss strikes back with its own comedic attacks until one side falls.",
        },
        {
          id: "architecture",
          title: "How it works",
          content:
            "The game is a static React and TypeScript app built with Vite and published on GitHub Pages, with no custom backend. The host screen is in charge of the battle, and phones send their move choices to it over PeerJS/WebRTC. I kept the game content, battle rules, interface, and networking separate, with Vitest tests for the rules and room helpers. The build also targets older browsers, since TV browsers can lag behind, and built-in synthesized sounds cover any missing audio files.",
        },
      ],
    },
    images: [
      {
        sectionId: "lobby",
        src: "/images/Christmas-Game/Lobby.png",
        title: "Host lobby",
        alt: "Host lobby showing a QR code, room code, four hero slots, and start buttons",
        description:
          "Players scan the code or enter it by hand. Each hero slot shows that it will play from the TV until a phone claims it.",
      },
      {
        sectionId: "controller",
        src: "/images/Christmas-Game/SelectCharacterPhoneView.png",
        title: "Choose a hero",
        alt: "Phone screen with four heroes available to join",
        description: "A connected phone shows the room code and the four heroes.",
        portrait: true,
      },
      {
        sectionId: "controller",
        src: "/images/Christmas-Game/WatingToStartPhoneView.png",
        title: "Ready and waiting",
        alt: "Phone screen showing Hero 1 waiting for the battle to start",
        description: "The chosen hero stays on screen until the host starts the battle.",
        portrait: true,
      },
      {
        sectionId: "controller",
        src: "/images/Christmas-Game/BattlePhoneView.png",
        title: "Your turn",
        alt: "Phone screen with four move buttons for Hero 1",
        description: "Each move button shows what it does and what it costs in stamina.",
        portrait: true,
      },
      {
        sectionId: "battle",
        src: "/images/Christmas-Game/BattleScreen.png",
        title: "The battle screen",
        alt: "Battle screen with the boss, dialogue, four heroes, and move choices",
        description:
          "The boss, story text, party status, and current turn share one screen, with move buttons for heroes played on the host.",
      },
      {
        sectionId: "battle",
        src: "/images/Christmas-Game/BattlePlayerConnected.png",
        title: "Waiting on a phone player",
        alt: "Battle screen waiting for Hero 1's phone, with an option to play on the TV instead",
        description:
          "A phone badge marks a connected hero, and the host can take over that turn if needed.",
      },
      {
        sectionId: "battle",
        src: "/images/Christmas-Game/VictoryScreen.png",
        title: "Victory!",
        alt: "Victory screen with a loot list, Play Again button, and falling holiday icons",
        description:
          "Winning brings up falling holiday icons, a list of dropped loot, the round count, and how many heroes are still standing.",
      },
    ],
    featured: false,
  },
  {
    id: 11,
    title: "More Projects Coming Soon",
    description:
      "Check back soon for more projects! I'm constantly working on new ideas and side projects.",
    technologies: ["TBD"],
    link: "#",
    featured: false,
  },
];

export default projects;
