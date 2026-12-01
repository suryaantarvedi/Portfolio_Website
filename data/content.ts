/**
 * Site content: all text, links, projects, experience and skills shown on the portfolio.
 * Rich text in paragraphs: [u]underline[/u]  [a]accent colour[/a]  [b]bold[/b]
 * Images go in public/images and are referenced like "/images/name.png".
 */

export const content = {
  // ──────────────────────────────────────────────────────────────────────────
  // 1. BROWSER TAB / SEO / SHARING PREVIEW
  // ──────────────────────────────────────────────────────────────────────────
  meta: {
    title: "Surya | GenAI Engineer", // ✏️ text shown on the browser tab
    description: "Portfolio of Surya Antarvedipalem, a GenAI engineer building RAG systems, data pipelines and ML projects with Python, SQL and Azure.", // ✏️ Google description
    keywords: ["Surya Antarvedipalem", "GenAI Engineer", "RAG", "LangChain", "Python", "SQL", "Azure"], // ✏️
    authorName: "Surya Antarvedipalem", // ✏️
    siteUrl: "https://portfolio-pv69.vercel.app/", // ✏️ your final website address (used for link previews)
    siteName: "Surya Antarvedipalem", // ✏️ name in link previews
    shareTitle: "Surya Antarvedipalem // GenAI Engineer", // ✏️ title in link previews (WhatsApp, LinkedIn…)
    shareDescription: "Portfolio of Surya Antarvedipalem: GenAI, data and ML projects.", // ✏️
    shareImage: "/surya_photo.jpeg", // ✏️ image used in link previews
    locale: "en_IN", // ✏️ e.g. en_IN, en_US
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 2. YOU  (header + hero section at the top)
  // ──────────────────────────────────────────────────────────────────────────
  brandLabel: "SURYA", // ✏️ small logo text in the top-left corner

  name: "Surya", // ✏️ full name (used in the terminal 'whoami' and resume download name)
  nameHandle: "SURYA_ANTARVEDIPALEM //", // ✏️ small line above the big heading (UPPERCASE_WITH_UNDERSCORES looks best)

  // The big heading is built from 3 parts:   BEFORE  ACCENT(orange, own line)  AFTER
  headline: {
    before: "", // ✏️
    accent: "Gen AI", // ✏️ shown in orange on its own line
    after: "ENGINEER", // ✏️
  },

  heroText:
    "Building AI-powered applications using Python, Machine Learning and Generative AI. Exploring LLMs, RAG architectures, vector databases to develop practical AI solutions.", // ✏️

  // Terminal 'whoami' command prints these lines
  whoami: [
    "Your Name", // ✏️
    "Your Role", // ✏️
    "Your Degree @ Your College", // ✏️
    "Your City, Your Country", // ✏️
  ],

  location: "HITEC City, Hyderabad", // ✏️ shown in the contact section
  email: "suryaantarvedi@gmail.com", // ✏️ used for the email button, footer link and terminal 'contact'

  resume: {
    file: "/Surya_AI_Engineer.pdf", // ✏️ put your PDF in the public/ folder, then write its name here
    downloadName: "Surya_AI_Enginner", // ✏️ file name the visitor gets when downloading
  },

  heroImage: "/images/hero-portrait.jpg", // only used for the link-preview image now (the hero shows the profile panel instead of a photo)
  heroImageAlt: "Professional Portrait",
  heroImageWindowTitle: "PROFILE.JSON", // ✏️ the fake 'window title bar' text above the profile panel

  // The profile panel shown on the right side of the hero (replaces the photo).
  // Each line is  key + value.  A value in [ "a", "b" ] shows as small tags.
  // highlight: true shows the value in orange.
  heroProfile: {
    entries: [
      { key: "designation", value: "Fresher", highlight: true }, // ✏️ e.g. Fresher / 1 Year Experience
      { key: "role", value: "GenAI Enginner" }, // ✏️
      { key: "internship", value: "ChatGPT & Generative AI Intern" }, // ✏️
      { key: "company", value: "BlackBuck Engineers" }, // ✏️
      { key: "duration", value: "6 Months" }, // ✏️
      { key: "built", value: "Multimodal RAG System" }, // ✏️
      { key: "skills", value: ["Python", "Langchain", "FastAPI", "Agentic RAG"] }, // ✏️
      { key: "status", value: "Open to work", highlight: true }, // ✏️
    ] as { key: string; value: string | string[]; highlight?: boolean }[],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 3. SOCIAL LINKS  (icons in the hero + buttons in the footer)
  //    id must stay the same. Change only url. "" hides it.
  //    github, linkedin, x, kaggle, huggingface show icons in the hero.
  //    discord only appears in the footer.
  // ──────────────────────────────────────────────────────────────────────────
  socials: [
    { id: "github", label: "GITHUB", url: "https://github.com/suryaantarvedi" }, // ✏️
    { id: "linkedin", label: "LINKEDIN", url: "https://www.linkedin.com/in/surya-antarvedipalem-75a075286" }, // ✏️
    { id: "x", label: "TWITTER", url: "" }, // ✏️
    { id: "kaggle", label: "KAGGLE", url: "" }, // ✏️
    { id: "huggingface", label: "HUGGINGFACE", url: "" }, // ✏️
    { id: "discord", label: "DISCORD", url: "" }, // ✏️
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 4. STATS BAR  (the row of numbers under the hero)
  //    The last two boxes (SESSION_UPTIME and PAGE_VIEWS) are automatic.
  // ──────────────────────────────────────────────────────────────────────────
  stats: [
    { value: "01", label: "GenAI Internship" }, // ✏️
    { value: "05+", label: "Projects" }, // ✏️
    // { value: "00", label: "YOUR STAT THREE" }, // ✏️
  ],

  // Keep this identifier stable so visits share one counter across deployments.
  pageViewCounter: {
    host: "suryaantarvedi-portfolio",
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 5. ABOUT ME  (SEC_01)
  // ──────────────────────────────────────────────────────────────────────────
  about: {
    sectionLabel: "[ SEC_01 // USER_PROFILE_LOGS ]",   // [u]this one[/u]  [a]this one[/a]
    heading: { before: "$ WHO", accent: "AM I" },
    paragraphs: [
      "I'm a [u]Information Technology[/u] graduate from SRKR Engineering College, with a strong interest in building intelligent applications using Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG).", // ✏️
      "I have completed a [a]Generative AI Internship[/a], gaining hands-on experience with Python, LangChain, LangGraph, FastAPI, LLMs, and RAG. I have built AI-powered projects, including an Agentic RAG IT Support Chatbot and Multimodal RAG Chatbot.", // ✏️
    ],
    quote: "\"I enjoy exploring emerging AI technologies, building practical GenAI solutions, experimenting with intelligent agent workflows, and turning innovative ideas into functional applications\"", // ✏️ italic text with a left border
    cards: [
      { title: "01 // Generative AI", text: "Building AI-powered applications using LLMs, RAG architectures, LangChain, and LangGraph. Exploring prompt engineering, vector databases, semantic search, and intelligent AI agents." }, // ✏️
      { title: "02 // AI & Machine Learning", text: "Exploring machine learning algorithms, deep learning concepts, model development, predictive analytics, and integrating AI solutions to solve real-world problems." }, // ✏️
      { title: "03 // Data Analytics", text: "Working with Python, SQL, Excel, and Power BI to perform data cleaning, exploratory data analysis, statistical analysis, and interactive dashboard development." }, // ✏️
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 6. PROJECTS  (SEC_02)
  //    The first 3 projects are always visible.
  //    Any projects after the 3rd are hidden behind the [+] EXPAND_ARCHIVE button.
  //    Card titles are generated automatically: PROJECT_ALPHA, BETA, GAMMA…
  // ──────────────────────────────────────────────────────────────────────────
  projects: [
    {
      shortName: "MULTIMODAL_RAG", // ✏️ UPPERCASE short name (also used in the terminal 'projects' command)
      category: "Your Category", // ✏️ short description used in the terminal 'projects' command
      tags: "#GenAI #RAG #LangChain #Pinecone", // ✏️
      title: "Multimodal RAG Chatbot", // ✏️
      description: "Built a multimodal RAG chatbot that processes PDF and DOCX documents, including text, tables, images, charts, and diagrams. Integrated vision LLMs and vector search to provide context-aware answers with source references.", // ✏️
      image: "/images/Gemini_Generated_Image_hybg8nhybg8nhybg.png", // ✏️
      imageAlt: "Project screenshot",
      githubUrl: "https://github.com/suryaantarvedi/AI-PROJECTS/tree/main/Multimodal_Chatbot", // ✏️ "" hides the button
      liveUrl: "", // ✏️ "" hides the button
      liveLabel: "LIVE_VIEW", // ✏️ button text (e.g. DOWNLOAD APK)
      underConstruction: false, // set to true to show the '[ SYS_LOCK: UNDER_CONSTRUCTION ]' cover
    },
    {
      shortName: "AGENTIC_RAG",
      category: "Your Category",
      tags: "#LangGraph #LangChain #AI_Agents #FastAPI",
      title: "Agentic RAG IT Support Chatbot",
      description: "Developed an Agentic RAG chatbot that helps employees resolve IT support issues using an enterprise knowledge base. Implemented document retrieval, relevance grading, query rewriting, and web search fallback to generate reliable responses.",
      image: "/images/Gemini_Generated_Image_pkeuwpkeuwpkeuwp.png",
      imageAlt: "Project screenshot",
      githubUrl: "https://github.com/suryaantarvedi/AI-PROJECTS/tree/main/Agentic%20RAG%20intelligence%20system",
      liveUrl: "",
      liveLabel: "LIVE_VIEW",
      underConstruction: false,
    },
    {
      shortName: "RESUME_ANALYZER",
      category: "Your Category",
      tags: "##Python #RAG #ChromaDB #LLMs",
      title: "RAG-Based Resume Analyzer",
      description: "Built a RAG-based application that accepts resumes and job descriptions, retrieves relevant context using semantic search, and uses an LLM to answer questions about ATS scores, missing skills, and improvement suggestions.",
      image: "/images/Gemini_Generated_Image_uf4zg8uf4zg8uf4z.png",
      imageAlt: "Project screenshot",
      githubUrl: "https://github.com/suryaantarvedi/AI-PROJECTS/tree/main/AI_Powered_Resume_Analyzer_using_RAG",
      liveUrl: "",
      liveLabel: "LIVE_VIEW",
      underConstruction: false,
    },
    // ↓ These two appear only after clicking [+] EXPAND_ARCHIVE
    {
      shortName: "CUSTOMER_ANALYTICS",
      category: "Your Category",
      tags: "#Python #SQL #PostgreSQL #PowerBI",
      title: "Customer Shopping Behaviour Analysis",
      description: "Analyzed 3,900+ customer transactions to uncover purchasing patterns, customer preferences, and subscription behaviour. Developed an interactive Power BI dashboard to visualize sales trends and support data-driven business decisions.",
      image: "/images/Gemini_Generated_Image_mkkc1tmkkc1tmkkc.png",
      imageAlt: "Project screenshot",
      githubUrl: "https://github.com/suryaantarvedi/End-to-End-Data-Analytics-Project/tree/main/Customer%20Behavior%20Analytics",
      liveUrl: "",
      liveLabel: "LIVE_VIEW",
      underConstruction: false,
    },
    {
      shortName: "MEDICORE_ANALYSI",
      category: "Your Category",
      tags: "#Python #Pandas #Statistics #DataAnalytics",
      title: "Medico Hospital Data Analysis",
      description: "Analyzed hospital data using Python and statistical techniques to identify trends and patterns in hospital performance. Applied hypothesis testing, ANOVA, and other statistical methods to derive meaningful insights.",
      image: "/images/Gemini_Generated_Image_6mxkaa6mxkaa6mxk.png",
      imageAlt: "Project screenshot",
      githubUrl: "https://github.com/suryaantarvedi/End-to-End-Data-Analytics-Project/tree/main/Medicore%20Hospital%20Analysis",
      liveUrl: "",
      liveLabel: "LIVE_VIEW",
      underConstruction: false,
    },
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 7. EXPERIENCE / EDUCATION TIMELINE  (SEC_03)
  //    color: the dot + label colour. The original uses these three:
  //           "#00f2fe" (cyan)   "#fa541c" (orange)   "#9b51e0" (purple)
  //    You can add more entries; reuse the colours in any order.
  // ──────────────────────────────────────────────────────────────────────────
  experience: [
    {
      type: "TECHNICAL UPSKILLING", // ✏️ small label: WORK / LEADERSHIP / EDUCATION / CERTIFICATION …
      color: "#00f2fe",
      title: "GENERATIVE AI & AI ENGINEERING", // ✏️
      period: "DEC 2025 - PRESENT // HYDERABAD", // ✏️
      organization: "COMPANY NAME", // ✏️
      bullets: [
        "Strengthened technical knowledge in Python, Machine Learning, Deep Learning, and Generative AI.", // ✏️
        "Gained practical knowledge of LLMs, Prompt Engineering, RAG, LangChain, LangGraph, and vector databases.",
        "Built hands-on projects involving Agentic RAG, AI chatbots, and LLM-powered applications.",
        "Practiced integrating LLM APIs and developing AI applications using Python and FastAPI.",
      ],
      tags: ["Python", "Generative AI", "LLMs", "RAG", "LangChain", "LangGraph", "FAISS", "FastAPI"], // ✏️
    },
    {
      type: "WORK",
      color: "#fa541c",
      title: "GENERATIVE AI INTERN",
      period: "JAN 2025 - APR 2025 // HYDERABAD",
      organization: "BlackBuck Engineers",
      bullets: [
        "Gained hands-on experience in Generative AI, Large Language Models (LLMs), and Retrieval-Augmented Generation (RAG).",
        "Worked with Python, LangChain, LangGraph, and vector databases to develop AI-powered applications.",
        "Explored prompt engineering, semantic search, and AI agent workflows through practical projects.",
      ],
      tags: ["Python", "LangChain", "LangGraph", "RAG", "LLMs"],
    },
    {
      type: "EDUCATION",
      color: "#9b51e0",
      title: "B.TECH IN INFORMATION TECHNOLOGY",
      period: "2021 - 2025 // BHIMAVARAM",
      organization: "SRKR ENGINEERING COLLEGE",
      bullets: [
        "Developed problem-solving, analytical thinking, and communication skills through academic activities and projects.",
        "Gained knowledge of programming, database management, and software development.",
        "Improved teamwork, collaboration, and presentation skills through group projects and technical activities.",
      ],
      tags: ["Communication", "Teamwork", "Problem-Solving", "Analytical Thinking"],
    },
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 8. SCROLLING BANNER between sections (the text is repeated automatically)
  // ──────────────────────────────────────────────────────────────────────────
  marquee: [
    "AGENTIC AI",
    "LANGCHAIN",
    "PYTHON",
    "MACHINE LEARNING",
    "GENERATIVE AI",
    "LANGGRAPH",
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 9. SKILLS + INTERACTIVE TERMINAL  (SEC_04)
  //    level: "ADVANCED" | "PROFICIENT" | "INTERMEDIATE" | "FAMILIAR"  (or any word up to 12 letters)
  //    bars:  a number from 1 to 20 (how many blocks are filled)
  // ──────────────────────────────────────────────────────────────────────────
  skills: [
    { level: "ADVANCED", bars: 18, label: "YOUR MAIN SKILL (TOOL, TOOL)" }, // ✏️
    { level: "PROFICIENT", bars: 16, label: "YOUR SECOND SKILL (TOOL, TOOL)" },
    { level: "INTERMEDIATE", bars: 12, label: "YOUR THIRD SKILL (TOOL, TOOL)" },
    { level: "INTERMEDIATE", bars: 10, label: "YOUR FOURTH SKILL (TOOL, TOOL)" },
    { level: "FAMILIAR", bars: 4, label: "SOMETHING YOU ARE LEARNING" },
  ],

  // Extra commands visitors can type in the terminal (shown in 'help' automatically).
  // Add, edit or delete as you like. 'command' must be lowercase.
  customCommands: [
    {
      command: "fetch hardware",
      description: "Read deployment node metrics.",
      output: [
        "> Querying physical telemetry points...",
        "  [NODE_01] Your laptop or server // STATUS: ACTIVE", // ✏️
      ],
    },
    {
      command: "fetch hobbies",
      description: "Read personal interests.",
      output: [
        "> Opening real-world telemetry channels...",
        "  [HOBBY_01] Write something about your hobbies here.", // ✏️
      ],
    },
  ],

  // ──────────────────────────────────────────────────────────────────────────
  // 10. CONTACT  (SEC_05)
  // ──────────────────────────────────────────────────────────────────────────
  contact: {
    heading: { before: "INITIATE", accent: "PING" },
    intro: "Have a project in mind or an opportunity to discuss? Send me a message.",
    status: "Looking for opportunities in field of AI ENGINNER.", // ✏️ text inside the orange 'STATUS: OPEN' box
    // Optional: create a form at https://formspree.io and add its ID for direct submission.
    // If left empty, the form opens a prefilled email draft using the address above.
    formspreeId: "", // ✏️
  },

  // ──────────────────────────────────────────────────────────────────────────
  // 11. FOOTER
  // ──────────────────────────────────────────────────────────────────────────
  
footer: {
  // ASCII banner
banner: String.raw`
                     █████████  █████  █████ ███████████   █████ █████   █████████  
                    ███░░░░░███░░███  ░░███ ░░███░░░░░███ ░░███ ░░███   ███░░░░░███ 
                   ░███    ░░░  ░███   ░███  ░███    ░███  ░░███ ███   ░███    ░███ 
                   ░░█████████  ░███   ░███  ░██████████    ░░█████    ░███████████ 
                    ░░░░░░░░███ ░███   ░███  ░███░░░░░███    ░░███     ░███░░░░░███ 
                    ███    ░███ ░███   ░███  ░███    ░███     ░███     ░███    ░███ 
                   ░░█████████  ░░████████   █████   █████    █████    █████   █████
                    ░░░░░░░░░    ░░░░░░░░   ░░░░░   ░░░░░    ░░░░░    ░░░░░   ░░░░░ 
`,
  shutdownLabel: "[SYSTEM_SHUTDOWN // 2026]",
  endTitle: "END_OF_PAGE",
  tagline: "AI ENGINEER | GENERATIVE AI DEVELOPER",
  badgeLeft: "A PORTFOLIO PROJECT",
  badgeRight: "BUILT BY SURYA ANTARVEDI",
},

}

export type Content = typeof content
