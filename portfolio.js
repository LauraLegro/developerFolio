/* ============================================================
   Laura Legro — Developer Portfolio Configuration
   Based on: github.com/lauralegro
   Template: developerFolio (github.com/saadpasta/developerFolio)
   ============================================================
   HOW TO USE:
   1. Fork developerFolio on GitHub
   2. Replace src/portfolio.js with this file
   3. Fill in any [FILL IN] sections with your own info
   4. Deploy to GitHub Pages or Netlify
   ============================================================ */

import emoji from "react-easy-emoji";

// ─── GREETING ────────────────────────────────────────────────
const greeting = {
  username: "LauraLegro",
  title: "Hi, I'm Laura",
  subTitle: emoji(
    "A passionate Software Developer 🚀 excited to build new things — from web apps to creative coding projects."
  ),
  resumeLink: "", // TODO: Add a link to your resume PDF (e.g. Google Drive or hosted PDF)
  displayGreeting: true,
};

// ─── SOCIAL MEDIA ────────────────────────────────────────────
const socialMediaLinks = {
  github: "https://github.com/LauraLegro",
  // linkedin: "",        // TODO: Add your LinkedIn URL if you have one
  gmail: "",              // TODO: Add your email address
  twitter: "https://twitter.com/allaura81",
  instagram: "https://instagram.com/lauralegro81",
  // gitlab: "",
  // facebook: "",
  display: true,
};

// ─── SKILLS ──────────────────────────────────────────────────
const skillsSection = {
  title: "What I Do",
  subTitle:
    "Frontend-focused developer who loves bringing ideas to life through code.",
  skills: [
    emoji("⚡ Build responsive and interactive web interfaces with HTML, CSS & JavaScript"),
    emoji("⚡ Create API-integrated apps and tools using JavaScript"),
    emoji("⚡ Prototype and ship projects rapidly with CodeSandbox"),
  ],

  softwareSkills: [
    { skillName: "HTML5",       fontAwesomeClassname: "fab fa-html5"       },
    { skillName: "CSS3",        fontAwesomeClassname: "fab fa-css3-alt"    },
    { skillName: "JavaScript",  fontAwesomeClassname: "fab fa-js"          },
    { skillName: "GitHub",      fontAwesomeClassname: "fab fa-github"      },
    { skillName: "npm",         fontAwesomeClassname: "fab fa-npm"         },
    // TODO: Add more skills below as you learn them, e.g.:
    // { skillName: "React",    fontAwesomeClassname: "fab fa-react"       },
    // { skillName: "Node.js",  fontAwesomeClassname: "fab fa-node"        },
  ],
  display: true,
};

// ─── EDUCATION ───────────────────────────────────────────────
const educationInfo = {
  display: true, // Set to false to hide this section
  schools: [
    {
      schoolName: "[FILL IN] — e.g. Skillcrush, freeCodeCamp, Your Bootcamp/University",
      logo: require("./assets/images/placeholder.png"), // Add a school logo image to src/assets/images/
      subHeader: "[FILL IN] — e.g. Certificate in Web Development",
      duration: "[FILL IN] — e.g. 2023 – 2024",
      desc: "[FILL IN] — Describe what you studied.",
      descBullets: [
        "[FILL IN] — e.g. Built full-stack projects",
        "[FILL IN] — e.g. Learned HTML, CSS, JavaScript",
      ],
    },
  ],
};

// ─── WORK EXPERIENCE ─────────────────────────────────────────
const workExperiences = {
  display: true,
  experience: [
    {
      role: "[FILL IN] — e.g. Junior Web Developer / Freelancer",
      company: "[FILL IN] — e.g. Self-employed / Company Name",
      companylogo: require("./assets/images/placeholder.png"),
      date: "[FILL IN] — e.g. Jan 2024 – Present",
      desc: "[FILL IN] — Describe your role and responsibilities.",
      descBullets: [
        "[FILL IN] — e.g. Built and maintained client websites",
        "[FILL IN] — e.g. Developed interactive features using JavaScript",
      ],
    },
  ],
};

// ─── OPEN SOURCE / GITHUB ────────────────────────────────────
// This section is automatically powered by your GitHub API token.
// Set REACT_APP_GITHUB_TOKEN in your .env file.
const openSource = {
  showGithubProfile: "true",
  display: true,
};

// ─── BIG PROJECTS ────────────────────────────────────────────
// These are your pinned/featured projects from GitHub.
const bigProjects = {
  title: "Projects",
  subtitle: "Some of the things I've built",
  projects: [
    {
      image: require("./assets/images/placeholder.png"), // Add a screenshot to src/assets/images/
      projectName: "Sharon's Pet Rescue",
      projectDesc:
        "A web app for a pet rescue organization, built with CodeSandbox.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/Sharons-pet-rescue",
        },
      ],
    },
    {
      image: require("./assets/images/placeholder.png"),
      projectName: "Color Scheme Generator",
      projectDesc:
        "An interactive tool that generates color schemes, built with HTML.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/color-scheme-generator",
        },
      ],
    },
    {
      image: require("./assets/images/placeholder.png"),
      projectName: "Guess the Word",
      projectDesc:
        "A fun word-guessing game built with CSS and JavaScript.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/guess-the-word-main",
        },
      ],
    },
    {
      image: require("./assets/images/placeholder.png"),
      projectName: "Ryan's Roses",
      projectDesc:
        "A creative web project built with CodeSandbox and HTML.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/Ryans-Roses",
        },
      ],
    },
    {
      image: require("./assets/images/placeholder.png"),
      projectName: "Image Generator",
      projectDesc:
        "An app that uses an image API to generate and display images dynamically.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/image-generator",
        },
      ],
    },
    {
      image: require("./assets/images/placeholder.png"),
      projectName: "GitHub Repo Gallery",
      projectDesc:
        "A gallery app that fetches and displays GitHub repositories using the GitHub API.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/LauraLegro/github-repo-gallery-main",
        },
      ],
    },
  ],
  display: true,
};

// ─── ACHIEVEMENTS ────────────────────────────────────────────
const achievementSection = {
  title: emoji("Achievements 🏆"),
  subtitle: "Milestones and recognitions",
  achievementsCards: [
    {
      title: "Pull Shark",
      subtitle:
        "Earned GitHub's Pull Shark achievement by opening pull requests that get merged.",
      image: "https://github.githubassets.com/assets/pull-shark-default-498c279a747d.png",
      imageAlt: "Pull Shark Achievement",
      footerLink: [],
    },
    {
      title: "YOLO",
      subtitle:
        "Earned GitHub's YOLO achievement by merging a pull request without a review.",
      image: "https://github.githubassets.com/assets/yolo-default-be0bbff04951.png",
      imageAlt: "YOLO Achievement",
      footerLink: [],
    },
  ],
  display: true,
};

// ─── BLOG ────────────────────────────────────────────────────
const blogSection = {
  title: "Blog",
  subtitle: "[OPTIONAL] Share your thoughts and learnings.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false, // Set to true and fill in blogs if you have any
};

// ─── TALKS ───────────────────────────────────────────────────
const talkSection = {
  title: "Talks",
  subtitle: emoji("[OPTIONAL] Talks or presentations you've given 😅"),
  talks: [],
  display: false,
};

// ─── PODCAST ─────────────────────────────────────────────────
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "[OPTIONAL] Add any podcasts you've been on.",
  podcast: [],
  display: false,
};

// ─── CONTACT ─────────────────────────────────────────────────
const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Want to collaborate or just say hi? My inbox is open!",
  number: "",         // TODO: Add your phone number (optional)
  email_address: "",  // TODO: Add your email address
};

// ─── TWITTER ─────────────────────────────────────────────────
const twitterDetails = {
  userName: "allaura81",
  display: true,
};

// ─── SPLASH SCREEN ───────────────────────────────────────────
const splashScreen = {
  enabled: true,
  animation: require("./assets/lottie/splashAnimation"),
};

// ─── ILLUSTRATION ────────────────────────────────────────────
const illustration = {
  animated: true,
};

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
};
