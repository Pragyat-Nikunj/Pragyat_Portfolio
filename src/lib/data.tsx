import { FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiAppwrite, SiCloudinary, SiExpress, SiJupyter, SiMongodb, SiNextdotjs, SiNodedotjs, SiPrisma, SiRazorpay, SiSolidity, SiStripe, SiSupabase, SiTailwindcss, SiTypescript, SiWagmi } from "react-icons/si";

// Custom icons for tools not available in react-icons
export const SiConvex = () => (
  <div style={{ width: "20px", height: "20px"}}>
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="31 31.5 122 125">
    <path d="M108.092 130.021C126.258 128.003 143.385 118.323 152.815 102.167C148.349 142.128 104.653 167.385 68.9858 151.878C65.6992 150.453 62.8702 148.082 60.9288 145.034C52.9134 132.448 50.2786 116.433 54.0644 101.899C64.881 120.567 86.8748 132.01 108.092 130.021Z" fill="#F3B01C" />
    <path d="M53.4012 90.1735C46.0375 107.191 45.7186 127.114 54.7463 143.51C22.9759 119.608 23.3226 68.4578 54.358 44.7949C57.2286 42.6078 60.64 41.3097 64.2178 41.1121C78.9312 40.336 93.8804 46.0225 104.364 56.6193C83.0637 56.831 62.318 70.4756 53.4012 90.1735Z" fill="#8D2676" />
    <path d="M114.637 61.8552C103.89 46.8701 87.0686 36.6684 68.6387 36.358C104.264 20.1876 148.085 46.4045 152.856 85.1654C153.3 88.7635 152.717 92.4322 151.122 95.6775C144.466 109.195 132.124 119.679 117.702 123.559C128.269 103.96 126.965 80.0151 114.637 61.8552Z" fill="#EE342F" />
  </svg>
  </div>
);

export const SiZustand = () => (
  <div>
      <img
        src="https://user-images.githubusercontent.com/958486/218346783-72be5ae3-b953-4dd7-b239-788a882fdad6.svg"
        alt="Example SVG"
        style={{ width: "20px", height: "20px" }}
      />
    </div>
);

export const educationTimeline = [
  {
    title: 'B.Tech in Information Technology',
    description: 'Birsa Institute of Technology, Sindri\nCGPA: 8.5 (Till 1st Semester)',
    date: 'Sept, 2023 – Present',
  },
  {
    title: 'Intermediate (12th Grade)',
    description: 'ST Thomas High School\nCBSE | PCM with Computer Science\nScore: 86.6%',
    date: '2021 – 2023',
  },
  {
    title: 'Matriculation (10th Grade)',
    description: 'KD International School\nCBSE Board\nScore: 77.2%',
    date: '2020 – 2021',
  },
];

export const projects = [
  {
    name: "DocuSphere",
    image: "/projects/docusphere.PNG",
    description: "Docusphere is a real-time collaborative document editor that lets multiple users write and edit together seamlessly.",
    github: "https://github.com/Pragyat-Nikunj/DocuSphere",
    live: "https://docu-sphere-one.vercel.app/",
    tech: [<SiNextdotjs />, <SiTypescript />, <SiTailwindcss />, <SiConvex />, <SiZustand />],
  },
  {
    name: "CodeAtlas",
    image: "/projects/codeatlas.PNG",
    description: "An AI-powered developer tool that transforms GitHub repositories into interactive knowledge maps, enabling faster understanding of complex and unfamiliar codebases.",
    github: "https://github.com/Pragyat-Nikunj/CodeAtlas",
    live: "https://code-atlas-frontend.vercel.app/",
    tech: [<SiNextdotjs />, <SiTypescript />, <SiSupabase />, <SiTailwindcss />],
  },
  {
    name: "LMS - Backend",
    image: "/projects/LMS.PNG",
    description: "A modular and secure LMS backend built with Node.js, Express, and MongoDB, supporting authentication, course management, progress tracking, and Stripe/Razorpay payments.",
    github: "https://github.com/Pragyat-Nikunj/Learning-Management-System-backend",
    live: null,
    tech: [<SiNodedotjs />, <SiExpress />, <SiMongodb />, <SiStripe />, <SiRazorpay />],
  },
  {
    name: "VoteLab",
    image: "/projects/votelab.PNG",
    description: "A decentralized voting platform built with Next.js, Solidity, and Wagmi, enabling secure, transparent, and tamper-proof voting through smart contracts.",
    github: "https://github.com/Pragyat-Nikunj/Voting-Dapp",
    live: "https://voting-dapp-iota-sandy.vercel.app/",
    tech: [<SiNextdotjs />, <SiSolidity />, <SiWagmi />],
  },
  {
    name: "AskForge",
    image: "/projects/askforge.PNG",
    description: "A modern full‑stack Q&A platform built with Next.js, TypeScript, Appwrite & Tailwind CSS. Features user auth, rich‑text editing, voting, comments and reputation.",
    github: "https://github.com/Pragyat-Nikunj/AskForge",
    live: "https://ask-forge.vercel.app/",
    tech: [<SiNextdotjs />, <SiTypescript />, <SiAppwrite />, <SiTailwindcss />],
  },
  {
    name: "Framely",
    image: "/projects/framely.PNG",
    description: "A full‑stack platform to upload, transform & share videos/images using Next.js, Cloudinary & Tailwind CSS.",
    github: "https://github.com/Pragyat-Nikunj/Framely",
    live: "https://framely-three.vercel.app/sign-in",
    tech: [<SiNextdotjs />, <SiTypescript />, <SiTailwindcss />, <SiCloudinary />, <SiPrisma />],
  },
  {
    name: "VidTube",
    image: "/projects/vidtube.PNG",
    description: "Production‑ready RESTful API for a video‑sharing platform (like YouTube) using Node.js, Express & MongoDB with full auth & dashboard.",
    github: "https://github.com/Pragyat-Nikunj/VidTube",
    live: null,
    tech: [<IoLogoJavascript />, <SiExpress />, <SiMongodb />, <FaNodeJs />],
  },
  {
    name: "Flight Price Prediction",
    image: "/projects/flight_price_pred.PNG",
    description: "ML‑powered tool predicting flight fares based on airline, departure time, stops & more (Jupyter Notebook).",
    github: "https://github.com/Pragyat-Nikunj/Flight_Price_Prediction",
    live: "https://flight-price-prediction-rrm3.onrender.com/predictdata",
    tech: [<SiJupyter />, <FaPython />],
  },
  {
    name: "FullStack Authentication System",
    image: "/projects/fullstack_auth.PNG",
    description: "Authentication system with Next.js, Node.js & MongoDB. Includes email verification, JWT, password reset & protected routes.",
    github: "https://github.com/Pragyat-Nikunj/FullStack-Authentication-System",
    live: "https://full-stack-authentication-system-liard.vercel.app/",
    tech: [<SiNextdotjs />, <SiTypescript />, <FaNodeJs />, <SiMongodb />],
  },
  {
    name: "Password Generator",
    image: "/projects/password_gen.PNG",
    description: "A simple, secure password generator with options for length, symbols, and case, built with React.",
    github: "https://github.com/Pragyat-Nikunj/Password-Generator",
    live: "https://password-generator-eta-hazel-43.vercel.app/",
    tech: [<IoLogoJavascript />, <FaReact />, <SiTailwindcss />],
  },
  {
    name: "Currency Converter",
    image: "/projects/currency_conv.PNG",
    description: "Real‑time currency converter app using React and a third‑party exchange‑rate API.",
    github: "https://github.com/Pragyat-Nikunj/Currency-Converter",
    live: "https://currency-converter-nine-gilt.vercel.app/",
    tech: [<IoLogoJavascript />, <FaReact />, <SiTailwindcss />],
  },
];






