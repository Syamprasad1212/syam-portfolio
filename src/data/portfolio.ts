export interface LinkField {
  url: string | null;
  label: string;
  isPlaceholder: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  explanation: string;
  projectOrUsage: string;
  engineeringArea: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  skills: SkillItem[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  status: "Completed" | "In Progress";
  shortDescription: string;
  stack: string[];
  highlights: string[];
  github: LinkField;
  liveDemo: LinkField;
  caseStudy: {
    problemStatement: string;
    objective: string;
    architecture: ArchitectureNode[];
    workflow: string[];
    technicalDecisions: string[];
    challenges: string[];
    results: string[];
    screenshotStatus: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  url: string;
  score?: string;
  category: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  category: "Competition" | "Hackathon" | "Problem Solving" | "Experience";
  metric?: string;
  description: string;
}

export const portfolioData = {
  profile: {
    name: "Syam Prasad",
    monogram: "SP",
    roleLine: "Software Engineer | Full Stack Developer | AI Enthusiast",
    headline: "Turning ideas into working products.",
    supportingDescription:
      "I build software, explore AI, and turn ideas into practical projects.",
    quote: {
      text: "If you don't take risks, you can't create a future.",
      attribution: "Monkey D. Luffy",
    },
    rotatingFocus: [
      "Software Engineering",
      "Backend Development",
      "Artificial Intelligence",
      "Full Stack Development",
    ],
    education: {
      degree: "B.Tech Computer Science and Engineering",
      college: "Vishnu Institute of Technology, Bhimavaram",
      graduationYear: "2028",
    },
    statusIndicator: {
      label: "B.Tech CSE '28 · Vishnu Institute of Technology",
      active: true,
    },
    links: {
      github: {
        url: "https://github.com/Syamprasad1212",
        label: "github.com/Syamprasad1212",
        isPlaceholder: false,
      } satisfies LinkField,
      linkedin: {
        url: "https://www.linkedin.com/in/syam-vadarevula-2a959a303/",
        label: "LinkedIn Profile",
        isPlaceholder: false,
      } satisfies LinkField,
      email: {
        url: "mailto:syamofficial1212@gmail.com",
        label: "syamofficial1212@gmail.com",
        isPlaceholder: false,
      } satisfies LinkField,
      resume: {
        url: "https://drive.google.com/file/d/1QKDNR45X7lQ9Ei5ft1rklkKMz2x1u5XZ/view?usp=sharing",
        label: "View Resume",
        isPlaceholder: false,
      } satisfies LinkField,
      leetcode: {
        url: "https://leetcode.com/u/Coder_Syam/",
        label: "leetcode.com/u/Coder_Syam",
        isPlaceholder: false,
      } satisfies LinkField,
      geeksforgeeks: {
        url: "https://www.geeksforgeeks.org/profile/syamprasad11/",
        label: "geeksforgeeks.org/profile/syamprasad11",
        isPlaceholder: false,
      } satisfies LinkField,
    },
  },

  navigation: [
    { id: "about", label: "About", href: "/#about" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "projects", label: "Projects", href: "/#projects" },
    { id: "experience", label: "Experience", href: "/#experience" },
    { id: "achievements", label: "Achievements", href: "/#achievements" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ],

  about: {
    heading: "Engineering with clarity and intent.",
    points: [
      {
        title: "CS Foundation",
        detail:
          "Pursuing B.Tech in Computer Science and Engineering at Vishnu Institute of Technology, Bhimavaram (Class of 2028).",
      },
      {
        title: "Algorithmic Rigor",
        detail:
          "Focused on clean data structures, time/space complexity analysis, and structured problem solving in Java.",
      },
      {
        title: "AI & Backend Systems",
        detail:
          "Focused on backend engineering, SQL/PostgreSQL data modeling, Scikit-learn ML pipelines, and exploring RAG systems and MCP fundamentals.",
      },
      {
        title: "Practical Execution",
        detail:
          "From winning Spark Tank 4.0 to shipping full-stack workflows and ML interfaces, I prioritize working, testable software over theory alone.",
      },
    ],
  },

  skillCategories: [
    {
      id: "languages",
      title: "Programming Languages",
      shortLabel: "01 / Languages",
      description: "Core languages used for systems logic, data processing, and algorithmic problem solving.",
      skills: [
        {
          id: "python",
          name: "Python",
          explanation:
            "Primary language for machine learning pipelines, data analysis, backend scripting, and Streamlit interfaces.",
          projectOrUsage: "CinePredict, Movie Ratings Analyzer, Fraud Detection, Manogya Internship",
          engineeringArea: "AI/ML & Backend Development",
        },
        {
          id: "java",
          name: "Java",
          explanation:
            "Primary language for Data Structures and Algorithms, object-oriented design, and core software engineering.",
          projectOrUsage: "300+ DSA problems on LeetCode & GeeksforGeeks",
          engineeringArea: "Data Structures & Algorithms",
        },
        {
          id: "cpp",
          name: "C++",
          explanation:
            "Systems-oriented programming language used for foundational CS concepts and structured problem solving.",
          projectOrUsage: "Academic coursework & core programming",
          engineeringArea: "Core Programming",
        },
        {
          id: "javascript",
          name: "JavaScript",
          explanation:
            "Core web language for building interactive client-side logic and full-stack web interfaces.",
          projectOrUsage: "Web development & full-stack applications",
          engineeringArea: "Web & Full Stack Development",
        },
      ],
    },
    {
      id: "backend-db",
      title: "Web, Backend and Database",
      shortLabel: "02 / Web & Backend",
      description: "Web fundamentals, relational data modeling, backend workflows, and full-stack architecture.",
      skills: [
        {
          id: "html-css-js",
          name: "HTML, CSS & JavaScript",
          explanation:
            "Foundational web technologies for semantic markup, responsive styling, and interactive browser behavior.",
          projectOrUsage: "Full-stack web interfaces & frontend engineering",
          engineeringArea: "Web Technologies",
        },
        {
          id: "sql-postgres",
          name: "SQL & PostgreSQL",
          explanation:
            "Relational schema design, structured querying, and persistent data management for full-stack applications.",
          projectOrUsage: "WasteWise & Backend Engineering",
          engineeringArea: "Database & Data Modeling",
        },
        {
          id: "supabase",
          name: "Supabase",
          explanation:
            "Backend-as-a-service powered by PostgreSQL used for authentication, data persistence, and multi-role workflows.",
          projectOrUsage: "WasteWise (Citizen, Admin, and Worker workflows)",
          engineeringArea: "Full Stack & Backend Services",
        },
        {
          id: "fullstack-backend",
          name: "Full Stack & Backend Fundamentals",
          explanation:
            "Designing end-to-end request flows, role-based application logic, and maintainable server-side structure.",
          projectOrUsage: "Manogya Software Solutions Internship & WasteWise",
          engineeringArea: "Full Stack Engineering",
        },
      ],
    },
    {
      id: "ai-ml",
      title: "AI and Machine Learning",
      shortLabel: "03 / AI & ML",
      description: "Data analysis, supervised learning, model evaluation, and modern AI system fundamentals.",
      skills: [
        {
          id: "numpy-pandas",
          name: "NumPy & Pandas",
          explanation:
            "Vectorized numerical computation, tabular data cleaning, exploratory data analysis, and feature engineering.",
          projectOrUsage: "CinePredict, Movie Ratings Analyzer, Fraud Detection (6.36M rows)",
          engineeringArea: "Data Engineering & EDA",
        },
        {
          id: "scikit-learn",
          name: "Scikit-learn",
          explanation:
            "Model training, regression and classification workflows, and quantitative evaluation using MAE and RMSE.",
          projectOrUsage: "CinePredict (Linear Regression) & Spam Email Detection",
          engineeringArea: "Machine Learning",
        },
        {
          id: "rag-mcp",
          name: "RAG Systems & MCP Fundamentals",
          explanation:
            "Foundational understanding of Retrieval-Augmented Generation pipelines and Model Context Protocol concepts.",
          projectOrUsage: "Ongoing AI engineering exploration",
          engineeringArea: "Generative & Agentic AI",
        },
      ],
    },
    {
      id: "tools",
      title: "Development Tools",
      shortLabel: "04 / Tools",
      description: "Version control, interactive ML interfaces, and collaborative engineering workflows.",
      skills: [
        {
          id: "git-github",
          name: "Git & GitHub",
          explanation:
            "Branch-based version control, commit history hygiene, and collaborative repository management.",
          projectOrUsage: "All academic, internship, and personal projects",
          engineeringArea: "Version Control & Collaboration",
        },
        {
          id: "streamlit",
          name: "Streamlit",
          explanation:
            "Rapid interactive web interfaces for machine learning inference and exploratory data visualizations.",
          projectOrUsage: "CinePredict & Movie Ratings Analyzer",
          engineeringArea: "ML Product Prototyping",
        },
      ],
    },
  ] satisfies SkillCategory[],

  projects: [
    {
      slug: "cinepredict",
      title: "CinePredict",
      category: "Machine Learning",
      status: "Completed",
      shortDescription:
        "Movie rating prediction system built with Python, Pandas, NumPy, and Scikit-learn, served through an interactive Streamlit app.",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
      highlights: ["MAE ≈ 0.686", "RMSE ≈ 0.897", "Linear Regression"],
      github: {
        url: null,
        label: "GitHub Repository (Placeholder)",
        isPlaceholder: true,
      },
      liveDemo: {
        url: null,
        label: "Live Demo (Placeholder)",
        isPlaceholder: true,
      },
      caseStudy: {
        problemStatement:
          "Predicting movie ratings accurately from structured metadata and historical patterns requires systematic feature preparation and objective model comparison.",
        objective:
          "Build an end-to-end regression pipeline that evaluates candidate models quantitatively and exposes predictions through an accessible interactive interface.",
        architecture: [
          { id: "ingest", label: "Dataset Ingestion", detail: "Raw movie metadata loaded via Pandas" },
          { id: "prep", label: "Feature Processing", detail: "Cleaning & numeric transforms with NumPy" },
          { id: "eval", label: "Model Evaluation", detail: "Compared multiple regression models" },
          { id: "serve", label: "Streamlit UI", detail: "Interactive prediction interface" },
        ],
        workflow: [
          "Cleaned and preprocessed movie dataset features using Pandas and NumPy.",
          "Trained and compared multiple regression models on consistent train/test splits.",
          "Selected Linear Regression based on balanced generalization error.",
          "Integrated the trained model into an interactive Streamlit web application.",
        ],
        technicalDecisions: [
          "Selected Linear Regression after evaluating multiple models, prioritizing interpretability and lower error metrics.",
          "Used Streamlit to keep the prediction interface lightweight and focused on Python ML workflows.",
        ],
        challenges: [
          "Handling noisy or incomplete movie metadata features without distorting rating distributions.",
          "Balancing model complexity against generalization error on test data.",
        ],
        results: [
          "Best model achieved Mean Absolute Error (MAE) of approximately 0.686.",
          "Achieved Root Mean Squared Error (RMSE) of approximately 0.897.",
          "Delivered a working interactive Streamlit application for rating prediction.",
        ],
        screenshotStatus:
          "Visual preview placeholder — supply CinePredict Streamlit screenshots to display them here.",
      },
    },
    {
      slug: "movie-ratings-analyzer",
      title: "Movie Ratings Analyzer",
      category: "Data Analysis & Visualization",
      status: "Completed",
      shortDescription:
        "Interactive MovieLens dataset analysis tool featuring genre breakdowns, rating distributions, and similarity calculations.",
      stack: ["Python", "NumPy", "Pandas", "Streamlit"],
      highlights: ["MovieLens Dataset", "Similarity Calculations", "Interactive Visualizations"],
      github: {
        url: null,
        label: "GitHub Repository (Placeholder)",
        isPlaceholder: true,
      },
      liveDemo: {
        url: null,
        label: "Live Demo (Placeholder)",
        isPlaceholder: true,
      },
      caseStudy: {
        problemStatement:
          "Raw rating datasets like MovieLens contain dense user-item interactions that are difficult to interpret without structured aggregation and similarity metrics.",
        objective:
          "Create an interactive analytical workspace for exploring genre trends, rating patterns, and item similarity.",
        architecture: [
          { id: "load", label: "MovieLens Data", detail: "Ratings & genre tables" },
          { id: "agg", label: "Pandas Aggregation", detail: "Genre & rating distributions" },
          { id: "sim", label: "Similarity Engine", detail: "NumPy vector similarity calculations" },
          { id: "viz", label: "Streamlit Dashboard", detail: "Interactive charts & filters" },
        ],
        workflow: [
          "Loaded and joined MovieLens ratings and movie metadata tables using Pandas.",
          "Computed genre-level statistics and rating distribution metrics.",
          "Implemented similarity calculations using NumPy and Pandas operations.",
          "Built an interactive Streamlit interface for dynamic exploration and visualization.",
        ],
        technicalDecisions: [
          "Used vectorized NumPy and Pandas operations for responsive similarity and aggregation queries.",
          "Organized analysis views by genre, rating volume, and similarity for clear exploration.",
        ],
        challenges: [
          "Preventing low-sample movies from skewing top-rated or similarity outputs.",
          "Keeping multi-dimensional dataset exploration intuitive inside a single interface.",
        ],
        results: [
          "Implemented genre analysis, rating analysis, similarity calculations, and visualizations.",
          "Delivered a responsive Streamlit interface for exploring MovieLens patterns.",
        ],
        screenshotStatus:
          "Visual preview placeholder — supply Movie Ratings Analyzer screenshots to display them here.",
      },
    },
    {
      slug: "wastewise",
      title: "WasteWise",
      category: "Full Stack Application",
      status: "Completed",
      shortDescription:
        "Waste management and complaint reporting platform with dedicated citizen, admin, and worker workflows powered by Supabase.",
      stack: ["Supabase", "PostgreSQL", "Full Stack", "Role-Based Workflows"],
      highlights: ["Citizen / Admin / Worker", "Supabase Backend", "Deployed & Tested"],
      github: {
        url: null,
        label: "GitHub Repository (Placeholder)",
        isPlaceholder: true,
      },
      liveDemo: {
        url: null,
        label: "Live Demo (Placeholder)",
        isPlaceholder: true,
      },
      caseStudy: {
        problemStatement:
          "Civic waste complaint reporting often breaks down when citizens, administrators, and field workers lack a unified status-tracking workflow.",
        objective:
          "Build and deploy a structured waste management platform supporting distinct citizen reporting, admin triage, and worker resolution flows.",
        architecture: [
          { id: "citizen", label: "Citizen Portal", detail: "Submit & track waste complaints" },
          { id: "supabase", label: "Supabase Core", detail: "Auth, PostgreSQL & state updates" },
          { id: "admin", label: "Admin Console", detail: "Review & assign complaints" },
          { id: "worker", label: "Worker View", detail: "Field execution & status closure" },
        ],
        workflow: [
          "Citizens submit waste complaints through a structured reporting workflow.",
          "Admins review incoming reports and coordinate task assignment.",
          "Workers track assigned complaints and update resolution status.",
          "All state transitions persist in Supabase with end-to-end testing.",
        ],
        technicalDecisions: [
          "Adopted Supabase to unify database persistence and multi-role workflow state.",
          "Separated user journeys cleanly into Citizen, Admin, and Worker responsibilities.",
        ],
        challenges: [
          "Coordinating consistent complaint status transitions across three distinct user roles.",
          "Verifying end-to-end workflow behavior prior to deployment.",
        ],
        results: [
          "Successfully implemented Citizen, Admin, and Worker workflows.",
          "Deployed and tested the full application using Supabase.",
        ],
        screenshotStatus:
          "Visual preview placeholder — supply WasteWise UI screenshots to display them here.",
      },
    },
    {
      slug: "connect-mesh",
      title: "Connect-Mesh",
      category: "Android · BLE Mesh Networking",
      status: "Completed",
      shortDescription:
        "Decentralized offline Android mesh messaging app built with Kotlin, Jetpack Compose, Bluetooth Low Energy, Room DB, and Noise XX end-to-end encryption.",
      stack: ["Kotlin", "Jetpack Compose", "Bluetooth LE", "Room DB", "Noise Protocol", "BouncyCastle"],
      highlights: ["Multi-Hop BLE Mesh", "Noise XX E2E Crypto", "Offline Messaging"],
      github: {
        url: "https://github.com/Syamprasad1212/connect-mesh",
        label: "github.com/Syamprasad1212/connect-mesh",
        isPlaceholder: false,
      },
      liveDemo: {
        url: null,
        label: "Android APK / Source on GitHub",
        isPlaceholder: true,
      },
      caseStudy: {
        problemStatement:
          "Conventional messaging relies on cellular or internet infrastructure, leaving users disconnected during outages, remote travel, or local congestion.",
        objective:
          "Build an offline-first peer-to-peer Android mesh messaging system over Bluetooth Low Energy with end-to-end encryption and multi-hop routing.",
        architecture: [
          { id: "ui", label: "Compose UI", detail: "Chats, Peers, Topology & Diagnostics" },
          { id: "service", label: "Foreground Service", detail: "Manages BLE lifecycle & repository" },
          { id: "router", label: "Mesh Router & Crypto", detail: "RouteTable, LRU dedup & Noise XX" },
          { id: "ble", label: "BLE Transport", detail: "GATT server, scanner & operation queue" },
        ],
        workflow: [
          "Discovers nearby peers via BLE background advertising and scanning.",
          "Establishes GATT connections with sequential operation queueing and MTU negotiation.",
          "Performs Noise_XX_25519_ChaChaPoly_SHA256 handshakes using X25519 identity keypairs.",
          "Routes packets with TTL validation, LRU deduplication, and randomized flood jitter.",
        ],
        technicalDecisions: [
          "Implemented a sequential BleOperationQueue with 5s timeouts and auto-retry to prevent concurrent Android GATT failures.",
          "Used Noise XX with BouncyCastle X25519 + ChaChaPoly and Room DB persistence for reliable offline outbox delivery.",
        ],
        challenges: [
          "Preventing broadcast loops across multi-hop BLE peers using an LRU packet-ID deduplication cache.",
          "Coordinating BLE connection state transitions reliably across Android background/foreground boundaries.",
        ],
        results: [
          "Delivered modular Compose UI screens for chats, peer discovery, mesh topology, and diagnostics.",
          "Implemented binary packet encoding (40-byte header + Poly1305 MAC tag) and signed delivery ACKs.",
        ],
        screenshotStatus:
          "Android architecture and protocol documentation are available in the GitHub repository.",
      },
    },
    {
      slug: "fraud-detection-ml",
      title: "Fraud Detection Using Machine Learning",
      category: "Machine Learning · Large-Scale EDA",
      status: "In Progress",
      shortDescription:
        "Financial transaction fraud detection across ~6.36 million records, currently spanning exploratory data analysis and feature engineering.",
      stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "EDA"],
      highlights: ["~6.36M Transactions", "EDA & Feature Engineering", "Modeling In Progress"],
      github: {
        url: null,
        label: "GitHub Repository (Placeholder)",
        isPlaceholder: true,
      },
      liveDemo: {
        url: null,
        label: "Live Demo (Not Available — In Progress)",
        isPlaceholder: true,
      },
      caseStudy: {
        problemStatement:
          "Detecting fraudulent financial transactions across millions of records involves severe class imbalance and subtle behavioral patterns.",
        objective:
          "Analyze a ~6.36 million transaction dataset, engineer discriminative features, and build a reliable fraud classification pipeline.",
        architecture: [
          { id: "data", label: "6.36M Records", detail: "Financial transaction dataset" },
          { id: "eda", label: "Exploratory Analysis", detail: "Distribution & anomaly inspection" },
          { id: "fe", label: "Feature Engineering", detail: "Domain-driven signal extraction" },
          { id: "ml", label: "ML Modeling (WIP)", detail: "Classification & evaluation in progress" },
        ],
        workflow: [
          "Ingested and profiled the ~6.36 million transaction dataset.",
          "Performed exploratory data analysis to understand transaction types and imbalance.",
          "Engineered candidate features for downstream fraud classification.",
          "Model training and evaluation are currently in progress.",
        ],
        technicalDecisions: [
          "Prioritized thorough EDA and memory-conscious Pandas/NumPy processing before model selection due to the 6.36M row scale.",
        ],
        challenges: [
          "Processing and analyzing ~6.36 million rows efficiently.",
          "Designing features that capture fraudulent behavior under heavy class imbalance.",
        ],
        results: [
          "Completed initial exploratory data analysis and feature engineering on ~6.36M transactions.",
          "Machine learning modeling and final evaluation are actively in progress.",
        ],
        screenshotStatus:
          "Project in progress — EDA plots and model benchmarks will be added upon completion.",
      },
    },
  ] satisfies ProjectItem[],

  experience: [
    {
      id: "manogya",
      company: "Manogya Software Solutions",
      role: "Python Developer / Python Full Stack Developer",
      duration: "December 2024 – May 2025",
      summary:
        "Completed a 6-month software development internship focused on Python development, full-stack engineering fundamentals, and applied machine learning.",
      highlights: [
        "Built a Spam Email Detection machine learning project as part of the internship experience.",
        "Applied Python data processing and Scikit-learn classification workflows to real-world text/email data.",
        "Contributed to Python and full-stack development tasks in an industry engineering environment.",
      ],
      technologies: ["Python", "Scikit-learn", "Full Stack Development", "Machine Learning"],
    },
  ] satisfies ExperienceItem[],

  achievements: [
    {
      id: "flipkart-grid",
      title: "Flipkart GRID 7.0 National Semi-Finalist",
      context: "National Engineering Competition",
      category: "Competition",
      description:
        "Advanced to the National Semi-Finals in Flipkart's flagship engineering and problem-solving challenge.",
    },
    {
      id: "spark-tank",
      title: "Spark Tank 4.0 Hackathon – 4th Place Winner",
      context: "Vishnu Institute of Technology (VITB)",
      category: "Hackathon",
      description:
        "Secured 4th place among 80+ participating teams at the Spark Tank 4.0 Hackathon hosted by Vishnu Institute of Technology.",
    },
  ] satisfies AchievementItem[],

  certifications: [
    {
      id: "cert-flipkart-grid",
      title: "Flipkart GRID 7.0 – National Semi-Finalist",
      url: "https://drive.google.com/file/d/1_FakHiH0w1YWSgkf8afnOos_yIdIzBkU/view?usp=sharing",
      category: "National Competition",
    },
    {
      id: "cert-nptel-privacy",
      title: "NPTEL – Privacy and Security in Online Social Media",
      url: "https://drive.google.com/file/d/1dDlthMX5JlypkeqbLBYZp5OnmZl3iHLh/view?usp=sharing",
      score: "79 / 100",
      category: "Academic Coursework",
    },
    {
      id: "cert-enterprise-ai",
      title: "Enterprise AI Engineering – RAG, Vector Search & MCP",
      url: "https://drive.google.com/file/d/1-wJVZxoxaTuTPgWXl9yvIhTj1OHzPhX7/view?usp=sharing",
      category: "Generative & Agentic AI",
    },
    {
      id: "cert-mern-internship",
      title: "MERN Full Stack Development With Project – Virtual Internship",
      url: "https://drive.google.com/file/d/1aXyVyNtK2En-HRqm5pgidLLVXYBUeQO2/view?usp=sharing",
      category: "Full Stack Development",
    },
  ] satisfies CertificationItem[],

  dsa: {
    primaryLanguage: "Java",
    leetcode: {
      username: "Coder_Syam",
      url: "https://leetcode.com/u/Coder_Syam/",
      totalSolved: 302,
      difficulty: { easy: 155, medium: 136, hard: 11 },
      contestRating: 1316,
      contestsAttended: 16,
      activeDays: 265,
      maxStreak: 117,
      submissionsLastYear: 618,
      rank: "529,096",
      badges: ["200 Days Badge 2026", "100 Days Badge 2026", "50 Days Badge 2026", "50 Days Badge 2025"],
      languages: [
        { name: "Java", count: 250 },
        { name: "C++", count: 85 },
        { name: "Python", count: 36 },
        { name: "MySQL", count: 9 },
      ],
    },
    geeksforgeeks: {
      username: "syamprasad11",
      url: "https://www.geeksforgeeks.org/profile/syamprasad11/",
      totalSolved: 239,
      codingScore: 707,
      instituteRank: 93,
      difficulty: { basic: 42, easy: 86, medium: 100, hard: 11 },
      longestStreak: "6 Days",
      potdsSolved: 18,
      submissions2026: 264,
    },
  },
};
