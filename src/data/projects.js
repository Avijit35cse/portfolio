import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/project2.png";
import project3 from "../assets/projects/project3.png";
import project4 from "../assets/projects/project4.png";
import project5 from "../assets/projects/project5.jpg";

const projects = [
  {
    id: 1,
    title: "WedPlan — Wedding Planning Platform",
    image: project5,
    category: "Full Stack / Wedding Planning Platform",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Better Auth",
      "Stripe"
    ],
    description:
      "A modern full-stack wedding planning platform that connects customers with wedding service providers. Customers browse services, search by name, category and location, view service details and submit booking requests, while vendors create and manage services, upload images and handle bookings, and admins moderate users, approve services and monitor platform transactions. Includes Stripe-powered Premium subscriptions with webhook-verified payments.",
    live: "https://wedplan-client-avijit.vercel.app",
    github: "https://github.com/Avijit35cse/wedplan-client",
    challenges: [
      "Verifying Stripe Checkout payments through webhooks and activating Premium subscriptions only after the payment event is confirmed",
      "Enforcing role-based access for Customer, Vendor and Admin dashboards using Better Auth sessions with JWT-verified Express APIs",
      "Keeping service approval status, availability and booking requests consistent across three separate dashboards",
      "Handling service image uploads to ImgBB and keeping the responsive dashboards usable with loading, error and empty states"
    ],
    future: [
      "Automated booking reminders and a vendor availability calendar with date conflict detection",
      "Customer reviews, ratings and curated vendor recommendations based on booking history",
      "Vendor analytics covering booking conversion, seasonal demand and revenue insights"
    ],
  },
  {
    id: 2,
    title: "BookNook — Online Library Platform",
    image: project4,
    category: "Full Stack / Online Library Web App",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "Express.js",
      "MongoDB"
    ],
    description:
      "A calm, modern online library where readers can browse the catalogue, add books to their own shelf, and borrow titles for a few days. Features category browsing and search, book detail pages with live availability, a borrow/return workflow with due dates, and secure user authentication.",
    live: "https://booknook-client-new.vercel.app/",
    github: "https://github.com/Avijit35cse/booknook-client",
    challenges: [
      "Keeping available copy counts accurate across borrow and return actions so the catalogue always reflects real availability",
      "Securing the client and Express API with Better Auth and MongoDB sessions, including protected routes for signed-in readers",
      "Designing a warm, editorial-style responsive UI with a carousel hero, book grids, and clear due-date tracking for borrows"
    ],
    future: [
      "Email or in-app reminders before a borrowed book is due back",
      "Reader reviews, ratings, and personalised recommendations based on borrow history",
      "Admin dashboard for managing inventory, categories, and overdue borrows"
    ],
  },
  {
    id: 3,
    title: "Bazar Dor — Daily Market Price Tracker",
    image: project3,
    category: "Consumer Analytics & Web App",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "React"
    ],
    description:
      "A Bengali daily market price tracker and consumer commodity analytics platform. Designed to monitor fluctuating essential grocery and food commodity rates across Dhaka and major divisional markets with transparent historical records and user alerts.",
    live: "https://bazar-dor-b14.vercel.app",
    github: "https://github.com/Avijit35cse/Bazar-Dor",
    challenges: [
      "Architecting clean Next.js server actions and API routes for daily commodity price submissions and verification",
      "Integrating Better Auth for secure user role authentication (Administrators vs. General Consumers)",
      "Designing a clean, bilingual responsive interface with localized numbers, currency formatting, and fast tabular filtering"
    ],
    future: [
      "Interactive historical price trend line charts using Chart.js or Recharts",
      "SMS & WhatsApp notification alerts for sudden essential commodity price changes",
      "Crowdsourced price verification system with localized community trust ratings"
    ],
  },
  {
    id: 4,
    title: "FitLog — Workout Library",
    image: project1,
    category: "Full Stack / Fitness Web App",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "LocalStorage"
    ],
    description:
      "A comprehensive, responsive workout library web application with exercise detail pages, routine builders, and workout planning features. Features personal workout plans, saved routines, completion tracking, multi-criteria sorting, and browser LocalStorage persistence.",
    live: "https://b14-a6-fit-log-opal-xi.vercel.app/",
    github: "https://github.com/Avijit35cse/B14-A6-Fit-Log",
    challenges: [
      "Managing persistent client-side workout tracking states with browser LocalStorage while preventing Next.js Server-Side Rendering (SSR) hydration mismatches",
      "Building accessible workout planning modals, category filters, and exercise completion toggles with DaisyUI and Tailwind CSS",
      "Structuring strong TypeScript interfaces for diverse exercise metadata, muscle groups, and routine schedules"
    ],
    future: [
      "User authentication and personal profile sync using NextAuth / Supabase",
      "Custom user-submitted exercise creation with image upload and video guide embeds",
      "Visual weekly analytics charts tracking completed reps, workout duration, and calorie burn"
    ],
  },
  {
    id: 5,
    title: "Dev-Stack — Developer Technology Explorer",
    image: project2,
    category: "Developer Tools & Showcase",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Vite"
    ],
    description:
      "A developer-focused interactive interface for exploring, categorizing, and organizing modern technology stack choices. Features instant full-text search, multi-category filtering (Frontend, Backend, Database, Cloud), stack builder drawer, and clean responsive card layouts.",
    live: "https://dev-stack-avijit.netlify.app/",
    github: "https://github.com/Avijit35cse/B14-A05-DevStack",
    challenges: [
      "Developing an instant client-side search indexing system with multi-criteria category filtering without UI lag",
      "Ensuring strict TypeScript type safety across dynamically rendered technology cards and custom category chips",
      "Creating a clean, developer-friendly dark and light UI with responsive drawer navigation for smaller mobile screens"
    ],
    future: [
      "One-click export of selected stack configurations to package.json dependencies and README markdown format",
      "Community voting, pros/cons breakdown, and compatibility matrix for technology pairs",
      "Integration with GitHub API to fetch real-time star counts and recent commit activity for each library"
    ],
  },
];

export default projects;
