const projects = [
  {
    id: 1,
    title: "Auto-Mute",
    description:
      "A Windows automation tool that automatically mutes/unmutes system audio based on a customizable schedule. Features include GUI configuration, system tray icon, global hotkey support, persistent watchdog monitoring, and automatic restart on system wake.",
    technologies: ["Python", "Windows Audio Control", "System Automation"],
    link: "https://github.com/AndruTjalas1/Auto-Mute",
    featured: true,
  },
  {
    id: 2,
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built with React and TypeScript that showcases my projects and skills with smooth navigation and a modern interface. Published with GitHub Pages and Git for automatic updates when changes are pushed.",
    technologies: ["React", "TypeScript", "CSS3", "GitHub Pages", "React Router"],
    link: "https://github.com/AndruTjalas1/Resume",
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
    featured: true,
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
    featured: true,
  },
  {
    id: 7,
    title: "Kafka Weather Tracker",
    description:
      "A real-time data streaming pipeline that uses Apache Kafka to ingest live weather data and process it through producer/consumer services. Containerized with Docker Compose, including Kafka, Zookeeper, and a Kafka UI dashboard for monitoring topics and message flow.",
    technologies: ["Apache Kafka", "Python", "Docker", "Data Streaming"],
    link: "https://github.com/AndruTjalas1/Kafka-weather-tracker",
    featured: true,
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
    link: "https://github.com/joshnelson00/cloudathon",
    slug: "cityserve",
    image: "/images/cityserve/dashboard.jpg",
    imageAlt: "CityServe device compliance dashboard",
    caseStudy: {
      eyebrow: "1st Place · GCU + AWS Cloud-a-thon",
      intro:
        "CityServe helps staff securely sanitize donated devices and produce a record of how each device was handled. The project combines a guided worker workflow with tools for searching devices and tracking organization-wide compliance.",
      sections: [
        {
          title: "The challenge",
          content:
            "Device sanitization has to follow the right procedure for the drive type, while leaving a clear audit trail. The application is designed to make that process easier for workers to follow and easier for administrators to monitor.",
        },
        {
          title: "A guided sanitization workflow",
          content:
            "Workers enter device information, identify the installed drive, and follow a step-by-step wipe procedure. The interface displays progress and collects drive details before the system generates an audit-ready compliance certificate.",
        },
        {
          title: "Search, administration, and insights",
          content:
            "The application also includes searchable device records, an administrative overview of device status and compliance, and a natural-language insights interface for asking questions about device data.",
        },
        {
          title: "Architecture and implementation",
          content:
            "The frontend is built with React and TypeScript, with a FastAPI and Python backend and JWT authentication. Project materials include two AWS architecture views: one illustrates an EC2-based application with S3, DynamoDB, and document queries; the other depicts a multi-availability-zone design with load balancing, auto scaling, and asynchronous pub-sub processing. These diagrams show the project's documented designs, not a definitive inventory of deployed services.",
        },
      ],
    },
    images: [
      { src: "/images/cityserve/dashboard.jpg", alt: "CityServe device compliance dashboard" },
      { src: "/images/cityserve/ai-insights.jpg", alt: "AI Insights natural-language device query page" },
      { src: "/images/cityserve/device-search.jpg", alt: "Device search and filter page" },
      { src: "/images/cityserve/admin-analytics.jpg", alt: "Admin analytics overview with compliance statistics" },
      { src: "/images/cityserve/identify-drive.jpg", alt: "Guided workflow for identifying a device drive" },
      { src: "/images/cityserve/wipe-procedure.jpg", alt: "Step-by-step NIST 800-88 drive sanitization procedure" },
      { src: "/images/cityserve/aws-architecture.jpg", alt: "AWS architecture diagram for the CityServe application" },
      { src: "/images/cityserve/aws-ha-architecture.jpg", alt: "AWS high-availability architecture and pub-sub design" },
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
