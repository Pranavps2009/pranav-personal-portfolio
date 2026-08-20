# 🚀 Pranav's Personal Portfolio Website

A modern, high-performance, responsive personal portfolio website built for **Pranav** — a 16-year-old Plus One student and junior web developer aspiring to become a Full-Stack Web Developer.

---

## ✨ Features & Highlights

- **Aesthetic Dark Futuristic Design**: Deep obsidian backdrop, neon cyan & violet glowing accents, and frosted glassmorphism.
- **Dynamic Particle Canvas**: Interactive ambient particle background with smooth physics and cursor reactivity.
- **Hero Section**:
  - Live typewriter effect cycling through roles and skills.
  - Interactive developer code terminal (`pranav.config.ts`) with syntax highlighting.
  - Action buttons (`View Projects`, `GitHub`, `Contact Me`).
- **About Me**:
  - Confident, professional storytelling emphasizing your 16-year-old Plus One student journey and passion for software & web engineering.
  - Quick-glance key highlight cards.
- **What I Do**: 7 cards showcasing your practice areas (Web Development, Programming, Front-End, UI Development, Problem Solving, Learning New Tech, Personal Projects).
- **Interactive Skills Section**:
  - Skill cards for **Python, C, C++, Java, JavaScript, HTML, CSS, Git, GitHub, and Web Development**.
  - Interactive filtering by category (*All, Programming Languages, Web Development, Tools*).
- **Featured Projects Showcase**:
  - Filterable by technology (*All, Web Projects, JavaScript, Python, Programming*).
  - Clean project cards with badges, technology tags, GitHub repo links, and Live Demo buttons.
- **Developer Journey Roadmap**:
  - Interactive milestone timeline (*Started Programming → Learned Programming Languages → Started Web Development → Built Projects → Junior Web Developer → Future Full-Stack Developer*).
- **GitHub Activity Section**:
  - Simulated annual contribution heatmap grid with commit level intensities.
  - Placeholder configuration notice and CTA buttons.
- **Contact Section & Form**:
  - Contact links with your phone number (`6235789624`) and customizable placeholder links.
  - Interactive contact form with input validation and animated toast notification.
- **100% Responsive & Accessible**: Optimized for mobile phones, tablets, laptops, and ultra-wide desktop monitors.

---

## 📁 Project Structure

```text
pranav_portfolio/
├── index.html          # Semantic HTML5 layout and structure
├── css/
│   ├── style.css       # Core styles, variables, typography, layouts & glassmorphism
│   └── animations.css  # Keyframes, scroll reveals, pulse glow & hover effects
├── js/
│   ├── data.js         # ⭐ EASY EDIT: All personal info, skills, projects & links
│   └── main.js         # Particle canvas, typing effect, filters, form handling & animations
└── README.md           # Documentation & editing guide
```

---

## 🛠️ How to Update Your Information

You can customize almost everything directly in **`js/data.js`** without touching complex HTML!

### 1. Update Social Media & Contact Links
Open `js/data.js` and edit the `socials` object:
```javascript
socials: {
  github: "https://github.com/your-username",
  email: "mailto:your-email@example.com",
  phone: "tel:6235789624",
  linkedin: "https://linkedin.com/in/your-profile",
  instagram: "https://instagram.com/your-handle"
}
```

### 2. Add or Edit Projects
In `js/data.js`, add or edit entries inside the `projects` array:
```javascript
{
  id: "project-1",
  title: "Your Project Name",
  category: "web", // Options: 'web', 'javascript', 'python', 'programming'
  categoryLabel: "Web Projects",
  description: "Short description of what your project does.",
  tags: ["HTML5", "CSS3", "JavaScript"],
  featured: true,
  githubUrl: "https://github.com/your-username/repo-name",
  demoUrl: "https://your-live-demo.com", // Or '#' if in progress
  badge: "Featured"
}
```

### 3. Add or Edit Skills
In `js/data.js`, update the `skills` array:
```javascript
{
  name: "React",
  category: "web", // Options: 'languages', 'web', 'tools'
  icon: "globe",
  level: "Learning",
  description: "Building component-based user interfaces.",
  color: "#61dafb"
}
```

---

## 🌐 How to Launch Locally

Simply double-click **`index.html`** in your file manager to open it in any web browser (Chrome, Edge, Firefox, Safari).

Alternatively, if you use VS Code / Antigravity with the **Live Server** extension, right click `index.html` and choose **"Open with Live Server"**.

---

## 🚀 Free Deployment Options

When you are ready to publish your website live on the internet:

1. **GitHub Pages (Recommended & 100% Free)**:
   - Create a repository on GitHub named `portfolio` or `<your-username>.github.io`.
   - Push your code to the repository.
   - Go to **Settings > Pages > Branch: main / root > Save**.
   - Your website is live in seconds!

2. **Vercel / Netlify**:
   - Drag and drop your folder into [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) for instant global deployment with custom domain support.
