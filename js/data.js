/**
 * ====================================================================
 * PORTFOLIO DATA CONFIGURATION
 * Edit this file to easily update your information, skills, projects,
 * timeline, and social links anytime!
 * ====================================================================
 */

const PORTFOLIO_DATA = {
  // Personal Info
  personal: {
    name: "Pranav",
    role: "Junior Web Developer",
    goal: "Full-Stack Web Developer",
    age: 16,
    education: "Plus One / Higher Secondary Student",
    phone: "6235789624",
    email: "pranavps62357@gmail.com",
    githubUsername: "Pranavps2009",
    bio: "I'm a Plus One student and junior web developer passionate about programming, web development, and building creative digital projects. I enjoy experimenting with new technologies and learning by building real-world projects.",
    status: "Available for learning & building projects",
    location: "India"
  },

  // Social & Platform Links
  socials: {
    github: "https://github.com/Pranavps2009",
    email: "mailto:pranavps62357@gmail.com",
    phone: "tel:6235789624",
    instagram: "https://www.instagram.com/_pranavuu__/",
    linkedin: "#"
  },

  // Google Form Integration Configuration
  googleForm: {
    actionUrl: "https://docs.google.com/forms/u/0/d/e/1FAIpQLScYGBxHxPGuV8A0Jjm8I2mqFQxaj526qxlJTesFaxxLlEyCiQ/formResponse",
    entries: {
      name: "entry.523974708",
      email: "entry.2106702789",
      message: "entry.141726077"
    }
  },

  // Hero Section Dynamic Typing Titles
  heroTitles: [
    "Junior Web Developer",
    "Future Full-Stack Developer",
    "Plus One Student & Learner",
    "Creative Problem Solver",
    "Tech Enthusiast"
  ],

  // What I Do (Core Focus Areas)
  whatIDo: [
    {
      id: 1,
      icon: "code",
      title: "Web Development",
      description: "Building responsive, modern websites using HTML, CSS, JavaScript, and modern web best practices."
    },
    {
      id: 2,
      icon: "terminal",
      title: "Programming",
      description: "Writing clean, structured code and understanding algorithms across Python, C, C++, and Java."
    },
    {
      id: 3,
      icon: "layout",
      title: "Front-End Development",
      description: "Crafting visually appealing, interactive, and mobile-friendly front-end web interfaces."
    },
    {
      id: 4,
      icon: "palette",
      title: "UI Development",
      description: "Designing modern user interfaces with soft gradients, clean typography, and subtle glassmorphism."
    },
    {
      id: 5,
      icon: "cpu",
      title: "Problem Solving",
      description: "Practicing algorithmic thinking and solving logical programming challenges across different languages."
    },
    {
      id: 6,
      icon: "sparkles",
      title: "Learning New Tech",
      description: "Continuously exploring new tools, developer frameworks, libraries, and web standards."
    },
    {
      id: 7,
      icon: "folder-git-2",
      title: "Personal Projects",
      description: "Hands-on implementation of ideas into practical software tools, mini-apps, and web utilities."
    }
  ],

  // Skills List with Categories and Status
  skills: [
    {
      name: "Python",
      category: "languages",
      icon: "python",
      level: "Learning & Practicing",
      description: "Scripting, logic building, data handling, and automation projects.",
      color: "#38bdf8"
    },
    {
      name: "C",
      category: "languages",
      icon: "c",
      level: "Foundational & Academic",
      description: "Core programming principles, memory concepts, and structured syntax.",
      color: "#94a3b8"
    },
    {
      name: "C++",
      category: "languages",
      icon: "cpp",
      level: "Practicing",
      description: "Object-oriented programming concepts, problem solving, and standard logic.",
      color: "#60a5fa"
    },
    {
      name: "Java",
      category: "languages",
      icon: "java",
      level: "Learning",
      description: "OOP architecture, classes, methods, and application fundamentals.",
      color: "#fb923c"
    },
    {
      name: "JavaScript",
      category: "web",
      icon: "javascript",
      level: "Actively Building",
      description: "DOM manipulation, asynchronous code, ES6+ features, and interactive UI logic.",
      color: "#facc15"
    },
    {
      name: "HTML5",
      category: "web",
      icon: "html",
      level: "Strong Foundation",
      description: "Semantic web structure, accessibility, modern forms, and layout hierarchy.",
      color: "#f97316"
    },
    {
      name: "CSS3",
      category: "web",
      icon: "css",
      level: "Actively Building",
      description: "Responsive layouts with Flexbox & Grid, CSS variables, transitions, and glassmorphism.",
      color: "#38bdf8"
    },
    {
      name: "Git",
      category: "tools",
      icon: "git",
      level: "Learning & Using",
      description: "Version control, commit history, branching basics, and repository management.",
      color: "#f87171"
    },
    {
      name: "GitHub",
      category: "tools",
      icon: "github",
      level: "Active Usage",
      description: "Project hosting, repository tracking, code sharing, and open-source exploration.",
      color: "#e2e8f0"
    },
    {
      name: "Web Development",
      category: "web",
      icon: "globe",
      level: "Continuous Practice",
      description: "End-to-end site creation, cross-browser compatibility, and mobile responsiveness.",
      color: "#a855f7"
    }
  ],

  // Showcase Projects
  projects: [
    {
      id: "project-1",
      title: "Personal Portfolio Website",
      category: "web",
      categoryLabel: "Web Projects",
      description: "A dark futuristic, fully responsive developer portfolio featuring glassmorphism, dynamic typing, filterable projects, and smooth animations.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      featured: true,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "Featured"
    },
    {
      id: "project-2",
      title: "Interactive Weather Dashboard",
      category: "javascript",
      categoryLabel: "JavaScript Projects",
      description: "A dynamic web application fetching real-time weather metrics, 5-day forecast, temperature toggles, and animated weather icons.",
      tags: ["JavaScript", "Fetch API", "CSS Grid", "Async/Await"],
      featured: true,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "JavaScript"
    },
    {
      id: "project-3",
      title: "Python Task Manager & CLI Tool",
      category: "python",
      categoryLabel: "Python Projects",
      description: "A terminal-based productivity tool to manage daily tasks, prioritize todos, track completion status, and store records in JSON files.",
      tags: ["Python", "CLI", "File I/O", "JSON"],
      featured: true,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "Python"
    },
    {
      id: "project-4",
      title: "Modern Calculator & Unit Converter",
      category: "web",
      categoryLabel: "Web Projects",
      description: "A sleek, neumorphic/glassmorphic web calculator with memory functions, keyboard support, and unit conversion capabilities.",
      tags: ["HTML", "CSS", "JavaScript", "UI Design"],
      featured: false,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "Web App"
    },
    {
      id: "project-5",
      title: "C / C++ Algorithmic Problem Solver",
      category: "programming",
      categoryLabel: "Programming Projects",
      description: "A collection of algorithmic challenges, data structure implementations, sorting algorithms, and mathematical problem-solving programs.",
      tags: ["C", "C++", "Data Structures", "Algorithms"],
      featured: false,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "Programming"
    },
    {
      id: "project-6",
      title: "Student Grade Tracker (Java)",
      category: "programming",
      categoryLabel: "Programming Projects",
      description: "An object-oriented program to record student course scores, calculate grade point averages (GPA), and generate summary performance reports.",
      tags: ["Java", "OOP", "Console App"],
      featured: false,
      githubUrl: "https://github.com/Pranavps2009",
      demoUrl: "#",
      badge: "Java"
    }
  ],

  // Developer Journey Timeline
  journey: [
    {
      step: "01",
      title: "Started Programming",
      status: "Milestone Completed",
      year: "Phase 1",
      description: "Discovered the passion for computing and wrote my very first programs. Built curiosity around how software and web technologies work.",
      skills: ["Logic Building", "Problem Solving"]
    },
    {
      step: "02",
      title: "Learned Programming Languages",
      status: "Milestone Completed",
      year: "Phase 2",
      description: "Explored foundational programming languages including Python, C, C++, and Java to understand core concepts, syntax, and structured coding.",
      skills: ["Python", "C", "C++", "Java"]
    },
    {
      step: "03",
      title: "Started Web Development",
      status: "Milestone Completed",
      year: "Phase 3",
      description: "Dove into web architecture, mastering HTML5 semantics, modern CSS3 styling, responsive layouts, and modern JavaScript interactivity.",
      skills: ["HTML5", "CSS3", "JavaScript", "Git"]
    },
    {
      step: "04",
      title: "Built Projects",
      status: "Active Stage",
      year: "Phase 4",
      description: "Applied theory into practice by developing interactive web apps, practical utilities, and coding challenges while hosting code on GitHub.",
      skills: ["Project Building", "GitHub", "UI Design"]
    },
    {
      step: "05",
      title: "Junior Web Developer",
      status: "Current Role",
      year: "Present",
      description: "Actively writing code, sharpening front-end skills, experimenting with modern developer workflows, and building a strong foundation as a Plus One student.",
      skills: ["Modern Web", "Responsive Design", "Clean Code"]
    },
    {
      step: "06",
      title: "Future Full-Stack Developer",
      status: "Target Goal",
      year: "Future Vision",
      description: "Working consistently toward mastering backend technologies, databases, APIs, and modern frameworks to become a well-rounded Full-Stack Developer.",
      skills: ["Backend Development", "Databases", "APIs", "Full-Stack"]
    }
  ]
};
