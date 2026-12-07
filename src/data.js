export const profile = {
  name: "Nikhil Sharma",
  email: "nikhilsharma29102002@gmail.com",
  phone: "+91-9816824804",
  location: "Sector 15, Panchkula, India",
  linkedin: "https://www.linkedin.com/in/nikhil-sharma-34wdkdf/",
  github: "https://github.com/NikhilSharma75",
  summary:
    "Full Stack Developer with 1+ years of experience building scalable, AI-powered web applications using the MERN stack, Next.js and TypeScript. I architect end-to-end production platforms, integrate multiple AI providers, and keep the architecture clean and centred on the user.",
};

export const education = {
  school: "Chandigarh College of Engineering and Technology (Panjab University)",
  place: "Chandigarh, India",
  degree: "B.E. in Electronics & Communication Engineering",
  cgpa: "7.12",
  years: "2020 – 2024",
};

export const skills = [
  { group: "Languages", hue: "blue", items: ["JavaScript (ES6+)", "TypeScript", "SQL", "HTML5", "CSS3"] },
  { group: "Frameworks & libraries", hue: "cyan", items: ["React", "Next.js", "Node.js", "Express", "Socket.io", "Tailwind CSS", "DaisyUI"] },
  { group: "Databases", hue: "mint", items: ["MongoDB", "postgresql"] },
  { group: "Tools & services", hue: "gold", items: ["Git", "GitHub", "Vercel", "Render", "JWT", "Stripe", "REST APIs", "ShipEngine"] },
];

export const experience = [
  {
    company: "Baseline IT Development",
    place: "Mohali, India",
    role: "Full Stack Developer",
    period: "June 2025 – Present",
    points: [
      "Architected a full-stack bill savings platform with role-based admin and client dashboards to track cost reductions, automate expiration alerts, and streamline vendor renegotiations.",
      "Engineered VetDesk, a hospital management system processing real-time call analytics, patient queries, and appointments from an AI voice agent, alongside a super-admin portal with automated email workflows and Calendly integration.",
      "Developed a custom Node.js carrier integration for ShipGlobal using ShipStation and ShipEngine Connect, enabling multi-carrier rate calculation and label generation.",
      "Delivered maintainable, type-safe production features across the stack using Next.js, TypeScript, and Express.",
    ],
  },
];

export const projects = [
  {
    id: "resumen", hue: "blue",
    name: "ResumeN",
    kind: "AI career management platform",
    blurb: "An AI-powered resume builder with job search, ATS scoring, and subscriptions.",
    stack: ["Next.js", "Node.js", "Express", "MongoDB", "Gemini", "OpenRouter", "Stripe", "Browserless"],
    points: [
      "JWT authentication, bcrypt encryption, and MVC architecture.",
      "Gemini AI and OpenRouter AI handle resume scoring, ATS keyword matching, bullet improvement, cover letter generation, and interview preparation.",
      "Browserless for PDF exports, Stripe subscriptions, and the JSearch API with an integrated job tracker.",
      "Dynamic MongoDB schemas support multiple education, experience, skills, and custom sections per user.",
    ],
    live: "https://resume-builder-ai-zeta-beryl.vercel.app/",
    code: "https://github.com/NikhilSharma75/Resume-Builder-AI",
  },
 {
    id: "calorieforge", hue: "mint",
    name: "CalorieForge",
    kind: "AI fitness tracker",
    blurb: "Meal and workout tracking with AI-generated personalized fitness plans.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Gemini", "Groq", "OpenRouter", "Chart.js"],
    points: [
      "JWT authentication and RESTful APIs.",
      "Multi-provider AI fallback across Gemini, Groq, and OpenRouter builds diet and workout plans from each user's health profile.",
      "Food logging with AI nutritional analysis, workout tracking, weight monitoring, and Chart.js visualizations.",
      "MongoDB schemas for user profiles, logs, and saved AI plans, with BMR/TDEE-based calorie calculations.",
    ],
    live: "https://calorie-forge-ai-powered.vercel.app",
    code: "https://github.com/NikhilSharma75/CalorieForge-AI-Powered-",
  },
  
  {
    id: "course",
    hue: "gold",
    name: "Course App",
    kind: "Course application",
    blurb: "A course application that is live on the web. Open it to explore.",
    stack: [],
    points: [
      "Hosted live on Vercel.",
    ],
    live: "https://courseapp-khaki.vercel.app/",
    code: "https://github.com/NikhilSharma75/Course-App",
  },
{
    id: "chatterbox", hue: "cyan",
    name: "ChatterBox",
    kind: "Real-time chat application",
    blurb: "A real-time messaging platform with secure authentication and a responsive UI.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io", "Tailwind CSS", "DaisyUI"],
    points: [
      "Socket.io delivers messages instantly in both directions, with no page reloads.",
      "JWT authentication for secure access control and session management.",
      "A responsive, cross-device UI built with Tailwind CSS and DaisyUI.",
    ],
    live: "https://real-time-chat-app-5yys.onrender.com/login",
    code: "https://github.com/NikhilSharma75/mern-real-time-chat-app",
  },
 
];

export const roles = [
  "AI-powered web apps",
  "real-time products",
  "type-safe APIs",
  "admin dashboards",
];

export const stats = [
  { value: 1, suffix: "+", label: "years in production", hue: "blue" },
  { value: 4, suffix: "", label: "projects to explore", hue: "cyan" },
  { value: 3, suffix: "", label: "AI providers integrated", hue: "gold" },
];
