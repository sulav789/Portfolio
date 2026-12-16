export interface ProjectConfig {
  slug: string;
  repoName: string;
  title: string;
  tags: string[];
  description: string;
  githubUrl: string;
  previewUrl?: string;
  featured?: boolean;
  image: string;
  showcaseVideo?: string;
}

export const siteConfig = {
  name: "Sulav Thakur",
  firstName: "SULAV",
  lastName: "THAKUR",
  title: "Developer & Creative Technologist",
  location: "Kathmandu, Nepal",
  education: "Grade 12 Science student",
  introduction:
    "I'm a self-taught developer who enjoys building software, experimenting with technology and turning ideas into real products.",
  about:
    "I started learning programming independently and gradually began building my own applications and digital products. I enjoy experimenting with different technologies, solving problems and bringing ideas to life.",
  avatar: {
    // Your real photo lives at public/assets/profile/avatar.png
    src: "/assets/profile/avatar.png",
    alt: "Sulav Thakur portrait",
    isPlaceholder: false,
  },
  githubUsername: "sulav789",
  socials: {
    github: "https://github.com/sulav789",
    githubRepos: "https://github.com/sulav789?tab=repositories",
    instagram: "https://www.instagram.com/5u14v/",
    whatsapp: "https://wa.me/9779809359788",
    x: "https://x.com/sulavt47_",
    email: "sulavthakur83@gmail.com",
  },
  seo: {
    title: "Sulav Thakur — Developer & Creative Technologist",
    description:
      "Personal portfolio of Sulav Thakur, a self-taught Developer & Creative Technologist in Kathmandu, Nepal building desktop, mobile, and web software.",
    keywords: [
      "Sulav Thakur",
      "Developer",
      "Creative Technologist",
      "Kathmandu",
      "Nepal",
      "Portfolio",
      "React",
      "TypeScript",
      "Electron",
      "Kotlin",
      "Python",
    ],
  },
  projects: [
    {
      slug: "restaurant-pos",
      repoName: "Restaurant-POS-and-Management-System",
      title: "Restaurant POS",
      tags: ["Electron", "React", "TypeScript", "Vite", "SQLite", "Node.js"],
      description:
        "Offline-first desktop Restaurant Point of Sale and Management System with local SQLite persistence, table management, split billing, and thermal receipt printing.",
      githubUrl: "https://github.com/sulav789/Restaurant-POS-and-Management-System",
      featured: true,
      image: "/projects/restaurant-pos/thumbnail.png",
      showcaseVideo: "/projects/restaurant-pos/placeholder.mp4",
    },
    {
      slug: "vestra",
      repoName: "VESTRA-Your-Wardrobe.-Your-World-Prototype-",
      title: "VESTRA",
      tags: ["Kotlin", "Android Studio", "SQLite"],
      description:
        "Offline native Android digital wardrobe and 2D virtual dressing studio built with Kotlin, Jetpack Compose, Material 3, and Room.",
      githubUrl:
        "https://github.com/sulav789/VESTRA-Your-Wardrobe.-Your-World-Prototype-",
      image: "/projects/vestra/placeholder.svg",
    },
    {
      slug: "smart-hair-app",
      repoName: "Smart-Hair-App",
      title: "Smart Hair App",
      tags: ["Python", "Flask", "OpenCV", "SQLite"],
      description:
        "Local-first Flask and OpenCV webcam screening application estimating hair boundaries with traditional computer vision and SQLite storage.",
      githubUrl: "https://github.com/sulav789/Smart-Hair-App",
      image: "/projects/smart-hair-app/placeholder.svg",
    },
    {
      slug: "examgen",
      repoName: "ExamGen",
      title: "ExamGen",
      tags: ["HTML", "CSS", "JavaScript", "Local Storage"],
      description:
        "NEBPrep exam preparation web platform for Grade 11 and 12 Science students in Nepal with past NEB questions, streaks, and bookmarks.",
      githubUrl: "https://github.com/sulav789/ExamGen",
      previewUrl: "https://nebprep.vercel.app/",
      image: "/projects/examgen/thumbnail.png",
      showcaseVideo: "/projects/examgen/placeholder.mp4",
    },
    {
      slug: "restopos-web",
      repoName: "restoposweb",
      title: "RestoPOS Web",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      description:
        "Official product and documentation website for the offline-first Restaurant POS & Management System desktop application.",
      githubUrl: "https://github.com/sulav789/restoposweb",
      previewUrl: "https://restoposweb.vercel.app/",
      image: "/projects/restopos-web/placeholder.svg",
    },
  ] satisfies ProjectConfig[],
} as const;
