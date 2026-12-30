import type { Description } from "./descriptions/types";
import AutomatedTargetLock from "./descriptions/automated-target-lock";
import RedTeamHacks from "./descriptions/redteam-hacks";
import StarFinder from "./descriptions/starfinder";
import RollingStones from "./descriptions/rolling-stones";
import ModelViewer from "./descriptions/3d-model-viewer";
import Communicate from "./descriptions/communicate";
import AirlineApplication from "./descriptions/airline-application";
import AnimalShelter from "./descriptions/animal-shelter";
// import ObituarySite from "./descriptions/obituary-site";
// import MuseumDatabase from "./descriptions/museum-database";
import NotesApp from "./descriptions/notes-app";
// import WordleClone from "./descriptions/wordle-clone";
// import DataStructures from "./descriptions/data-structures";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Shown large at the top. For a project with a video, it is the video's poster. */
  cover?: boolean;
  /** Title of the section or part that this picture illustrates. */
  beside?: string;
};

export type Project = {
  slug: string;
  name: string;
  date: string;
  tags: string[];
  technologies: string[];
  dependencies: string[];
  repo?: string;
  live?: string;
  video?: string;
  /** For a video filmed upright, such as a YouTube Short. */
  tallVideo?: boolean;
  /** Colours of the opened project: its background, and the accent for headings and buttons. */
  theme: { deep: string; accent: string };
  images: ProjectImage[];
  description: Description;
};

export const projects: Project[] = [
  {
    slug: "automated-target-lock",
    name: "Automated Target Lock (ATL) Drone",
    theme: { deep: "#3f1430", accent: "#ff9f8a" },
    date: "Sept. 2025 - Mar. 2026",
    tags: ["Capstone project", "Computer Vision", "Web"],
    technologies: [
      "Python",
      "Next.js",
      "ArduPilot",
      "TypeScript",
      "FastAPI",
      "OpenCV",
      "DynamoDB",
      "SITL",
    ],
    dependencies: [
      "YOLO",
      "MAVLink",
      "MapboxGL",
      "WebRTC",
      "GStreamer",
      "Material UI",
    ],
    repo: "https://github.com/Domgartner/Vision-Guided-UAV-for-Dynamic-Object-Tracking",
    video: "https://www.youtube.com/embed/Ajn6Fx0ZqqU",
    images: [
      {
        src: "/projects/automated-target-lock/drone.webp",
        cover: true,
        alt: "The drone we built, with its camera underneath",
        width: 1215,
        height: 683,
      },
      {
        src: "/projects/automated-target-lock/lock.webp",
        beside: "Locking Onto a Target",
        alt: "A locked target, highlighted in yellow in a test video",
        width: 900,
        height: 600,
      },
      {
        src: "/projects/automated-target-lock/gcs.webp",
        beside: "The Ground Control Station",
        alt: "The control station tracking a car in a test video, with sample flight data",
        width: 1900,
        height: 1188,
      },
      {
        src: "/projects/automated-target-lock/drone-table.webp",
        beside: "The Drone",
        alt: "The drone with its radio controller",
        width: 1215,
        height: 940,
      },
      {
        src: "/projects/automated-target-lock/poster.webp",
        beside: "Results",
        alt: "Our capstone poster",
        width: 1206,
        height: 902,
      },
      {
        src: "/projects/automated-target-lock/booth.webp",
        beside: "My Part",
        alt: "Our capstone display, with the control station running",
        width: 1800,
        height: 1350,
      },
    ],
    description: AutomatedTargetLock,
  },
  // The code link is the Calgary round. The repository for the finals is private.
  {
    slug: "redteam-hacks",
    name: "RedTeam Hacks",
    theme: { deep: "#4a1420", accent: "#ffb38a" },
    date: "Mar. 2026 - Nov. 2026",
    tags: ["AI", "Web", "Computer Vision"],
    technologies: [
      "Python",
      "Next.js",
      "ArduPilot",
      "TypeScript",
      "FastAPI",
      "Rasa",
      "OpenCV",
      "Gazebo",
      "SITL",
    ],
    dependencies: [
      "pymavlink",
      "Whisper",
      "Mapbox GL",
      "SpeechRecognition",
      "pyttsx3",
      "NumPy",
    ],
    repo: "https://github.com/Domgartner/Project-Pluto",
    video: "https://www.youtube.com/embed/JMAWMnpiyGg",
    images: [],
    description: RedTeamHacks,
  },
  // The repository is private, so there is no code link.
  {
    slug: "starfinder",
    name: "StarFinder",
    theme: { deep: "#17293b", accent: "#ff9a76" },
    date: "Dec. 2026",
    tags: ["Mobile", "Computer Vision"],
    technologies: ["React Native", "TypeScript", "Expo", "Swift", "Rust"],
    dependencies: ["tetra3rs", "astronomy-engine", "satellite.js"],
    video: "https://www.youtube.com/embed/5UH-JyboTZ0",
    tallVideo: true,
    images: [
      {
        src: "/projects/starfinder/app.webp",
        cover: true,
        alt: "Three screens of the app: tonight, the live camera and red mode",
        width: 1600,
        height: 900,
      },
      {
        src: "/projects/starfinder/names.webp",
        beside: "Which Star Is That?",
        alt: "Names over a simulated sky, and the page for Betelgeuse",
        width: 1400,
        height: 1300,
      },
      {
        src: "/projects/starfinder/photo.webp",
        beside: "Reading Your Own Photos",
        alt: "Saved pictures, and names on the photo “The Milky Way from Maine” by Melbornico, CC BY 4.0",
        width: 1400,
        height: 1300,
      },
      {
        src: "/projects/starfinder/collection.webp",
        beside: "Collecting All 88 Constellations",
        alt: "A collection and a comparison with a friend, with sample data",
        width: 1400,
        height: 1300,
      },
      {
        src: "/projects/starfinder/tonight.webp",
        beside: "Planning the Night",
        alt: "The sky tonight and its quality score, with sample data",
        width: 1400,
        height: 1300,
      },
    ],
    description: StarFinder,
  },
  {
    slug: "rolling-stones",
    name: "Rolling Stones",
    theme: { deep: "#143c40", accent: "#f5c78e" },
    date: "May. 2025",
    tags: ["Web"],
    technologies: ["React", "Three.js", "Python"],
    dependencies: [],
    video: "https://www.youtube.com/embed/k6D0lnPeZYs",
    images: [
      {
        src: "/projects/rolling-stones/rslogo.webp",
        cover: true,
        alt: "Rolling Stones, a slope stability game: title screen",
        width: 1500,
        height: 974,
      },
      {
        src: "/projects/rolling-stones/rsgame.webp",
        beside: "Core Features:",
        alt: "A slope in the 3D game",
        width: 1500,
        height: 974,
      },
      {
        src: "/projects/rolling-stones/rstech.webp",
        beside: "Framework and Libraries:",
        alt: "Slide explaining the technology",
        width: 1500,
        height: 974,
      },
      {
        src: "/projects/rolling-stones/rsvision.webp",
        beside: "Functionality",
        alt: "Slide explaining the vision",
        width: 1500,
        height: 974,
      },
      {
        src: "/projects/rolling-stones/rsbusiness.webp",
        beside: "Usage",
        alt: "Slide explaining the business case",
        width: 1500,
        height: 974,
      },
    ],
    description: RollingStones,
  },
  {
    slug: "3d-model-viewer",
    name: "3D Model Viewer",
    theme: { deep: "#1c3358", accent: "#8fc4ff" },
    date: "Apr. 2025",
    tags: ["Graphics", "GUI"],
    technologies: ["C++", "OpenGL", "CMake"],
    dependencies: ["GLFW", "Assimp", "GLM", "Dear ImGui"],
    repo: "https://github.com/Domgartner/3D-Model-Viewer",
    images: [
      {
        src: "/projects/3d-model-viewer/plane.webp",
        cover: true,
        alt: "A plane in the viewer, with its rotation, light and wireframe controls",
        width: 1800,
        height: 776,
      },
    ],
    description: ModelViewer,
  },
  {
    slug: "communicate",
    name: "CommUNIcate",
    theme: { deep: "#202a72", accent: "#a9bcff" },
    date: "Apr. 2024",
    tags: ["Cloud", "IaC", "Web"],
    technologies: [
      "Next.js",
      "Google Firebase",
      "Tailwind CSS",
      "AWS",
      "Terraform",
    ],
    dependencies: [],
    video: "https://www.youtube.com/embed/11j8VmGNUJI",
    images: [
      {
        src: "/projects/communicate/events.webp",
        cover: true,
        alt: "Upcoming events feed",
        width: 1500,
        height: 802,
      },
      {
        src: "/projects/communicate/diagram1.webp",
        beside: "Backend: Python and AWS",
        alt: "Diagram of the AWS architecture",
        width: 1500,
        height: 1192,
      },
      {
        src: "/projects/communicate/diagram2.webp",
        beside: "API Gateway for Routing",
        alt: "Sequence diagram of profile requests",
        width: 1500,
        height: 1286,
      },
      {
        src: "/projects/communicate/friends.webp",
        beside: "Key Features",
        alt: "Friends page",
        width: 1500,
        height: 833,
      },
      {
        src: "/projects/communicate/schedule.webp",
        beside: "Key Features",
        alt: "Course calendar",
        width: 1500,
        height: 827,
      },
    ],
    description: Communicate,
  },
  {
    slug: "airline-application",
    name: "Airline Application",
    theme: { deep: "#0e3a63", accent: "#ffb39c" },
    date: "Dec. 2023",
    tags: ["Database", "GUI"],
    technologies: ["Java", "SQL"],
    dependencies: [
      "java.sql",
      "java.util",
      "java.awt",
      "java.io",
      "javax.swing",
    ],
    repo: "https://github.com/Domgartner/AirlineApplication",
    video: "https://www.youtube.com/embed/byRK0fX2Bac",
    images: [
      {
        src: "/projects/airline-application/admin.webp",
        cover: true,
        alt: "Admin dashboard of the airline application",
        width: 1492,
        height: 882,
      },
      {
        src: "/projects/airline-application/uml.webp",
        beside: "UML and Design:",
        alt: "UML class diagram",
        width: 1022,
        height: 920,
      },
      {
        src: "/projects/airline-application/code.webp",
        beside: "Design Patterns:",
        alt: "Java code for browsing flights",
        width: 1500,
        height: 995,
      },
      {
        src: "/projects/airline-application/database.webp",
        beside: "Database Management:",
        alt: "SQL script that creates the flight tables",
        width: 1500,
        height: 816,
      },
      {
        src: "/projects/airline-application/gui.webp",
        beside: "Graphical User Interface (GUI):",
        alt: "Java code for the guest screen",
        width: 1500,
        height: 1100,
      },
      {
        src: "/projects/airline-application/running.webp",
        beside: "User Roles:",
        alt: "Customer screen listing available flights",
        width: 1500,
        height: 973,
      },
      {
        src: "/projects/airline-application/signup.webp",
        beside: "Email Notification System:",
        alt: "Sign up form",
        width: 1062,
        height: 802,
      },
    ],
    description: AirlineApplication,
  },
  {
    slug: "animal-shelter",
    name: "Animal Shelter Scheduler",
    theme: { deep: "#521f1b", accent: "#ffbd85" },
    date: "Apr. 2023",
    tags: ["Database", "GUI"],
    technologies: ["Java", "SQL"],
    dependencies: ["mysql-connector-java", "java.sql"],
    repo: "https://github.com/Domgartner/AnimalShelterScheduler",
    video: "https://www.youtube.com/embed/DkKywwAUwP4",
    images: [
      {
        src: "/projects/animal-shelter/ex-schedule.webp",
        cover: true,
        alt: "A generated daily schedule",
        width: 1500,
        height: 1036,
      },
      {
        src: "/projects/animal-shelter/380-code-snippet.webp",
        beside: "Schedule Creation:",
        alt: "Java code that builds the feeding tasks",
        width: 1500,
        height: 1185,
      },
      {
        src: "/projects/animal-shelter/380-uml.webp",
        beside: "Design and Architecture",
        alt: "UML class diagram",
        width: 1380,
        height: 1500,
      },
    ],
    description: AnimalShelter,
  },
  // Hidden for now.
  // {
  //   slug: "obituary-site",
  //   name: "Obituary Site",
  //   theme: { deep: "#3a2442", accent: "#ffdc92" },
  //   date: "Dec. 2022",
  //   tags: ["Cloud", "IaC", "Web"],
  //   technologies: [
  //     "React",
  //     "Python",
  //     "Terraform",
  //     "AWS",
  //     "Cloudinary",
  //     "ChatGPT API",
  //   ],
  //   dependencies: [],
  //   repo: "https://github.com/Domgartner/last-show-safe",
  //   images: [
  //     {
  //       src: "/projects/obituary-site/obituary-outline.webp",
  //       beside: "AWS Services Used:",
  //       alt: "Diagram of the AWS services behind the site",
  //       width: 1500,
  //       height: 1314,
  //     },
  //     {
  //       src: "/projects/obituary-site/obituary-backend.webp",
  //       beside: "Backend: Python and AWS Infrastructure Managed with Terraform",
  //       alt: "Python code for the backend",
  //       width: 1470,
  //       height: 1286,
  //     },
  //     {
  //       src: "/projects/obituary-site/obituary-ex.webp",
  //       beside: "Core Functionality:",
  //       alt: "An example obituary",
  //       width: 1500,
  //       height: 1146,
  //     },
  //     {
  //       src: "/projects/obituary-site/populated-obituary.webp",
  //       cover: true,
  //       alt: "A page of several obituaries",
  //       width: 1500,
  //       height: 1182,
  //     },
  //   ],
  //   description: ObituarySite,
  // },
  // Hidden for now.
  // {
  //   slug: "museum-database",
  //   name: "Museum Database",
  //   theme: { deep: "#47193f", accent: "#f6cbb0" },
  //   date: "Dec. 2022",
  //   tags: ["Database"],
  //   technologies: ["Python", "SQL"],
  //   dependencies: ["mysql.connector", "tabulate"],
  //   repo: "https://github.com/Domgartner/Museum-Database-ENSF300",
  //   video: "https://www.youtube.com/embed/fe2ocVFF82o",
  //   images: [
  //     {
  //       src: "/projects/museum-database/museum-db-design.webp",
  //       beside: "Database Design",
  //       alt: "Entity-relationship diagram of the museum database",
  //       width: 1500,
  //       height: 901,
  //     },
  //     {
  //       src: "/projects/museum-database/museum-database.webp",
  //       cover: true,
  //       alt: "SQL script that fills the museum database",
  //       width: 1500,
  //       height: 928,
  //     },
  //     {
  //       src: "/projects/museum-database/python-mdb.webp",
  //       beside: "Application Functionality",
  //       alt: "Python code for the museum application",
  //       width: 1500,
  //       height: 1053,
  //     },
  //   ],
  //   description: MuseumDatabase,
  // },
  {
    slug: "notes-app",
    name: "Notes App",
    theme: { deep: "#4d300f", accent: "#ffdf6b" },
    date: "Oct. 2022",
    tags: ["Cloud", "IaC", "Web"],
    technologies: ["React", "Python", "Terraform", "AWS"],
    dependencies: [],
    repo: "https://github.com/Domgartner/lotion",
    live: "https://lotion3014341930154504.netlify.app/",
    images: [
      {
        src: "/projects/notes-app/lotion.webp",
        cover: true,
        alt: "The notes app with an empty note list",
        width: 1500,
        height: 838,
      },
    ],
    description: NotesApp,
  },
  // Hidden for now.
  // {
  //   slug: "wordle-clone",
  //   name: "Wordle Clone",
  //   theme: { deep: "#13432e", accent: "#9fe983" },
  //   date: "Sept. 2022",
  //   tags: ["Web"],
  //   technologies: ["JavaScript", "HTML", "CSS"],
  //   dependencies: [],
  //   repo: "https://github.com/Domgartner/Wordle-clone",
  //   live: "https://domgartner-wordle.netlify.app/",
  //   images: [
  //     {
  //       src: "/projects/wordle-clone/wordle-ss.webp",
  //       cover: true,
  //       alt: "A Wordle game in progress",
  //       width: 1500,
  //       height: 978,
  //     },
  //   ],
  //   description: WordleClone,
  // },
  // Hidden for now.
  // {
  //   slug: "data-structures",
  //   name: "DSA",
  //   theme: { deep: "#2f1f70", accent: "#cfb0ff" },
  //   date: "Apr. 2022",
  //   tags: [],
  //   technologies: ["Java"],
  //   dependencies: [],
  //   repo: "https://github.com/Domgartner/ENSF338-FInalProject",
  //   images: [
  //     {
  //       src: "/projects/data-structures/cdll-ss.webp",
  //       beside: "Implemented Data Structures:",
  //       alt: "Java code for the circular doubly linked list",
  //       width: 1406,
  //       height: 1332,
  //     },
  //     {
  //       src: "/projects/data-structures/sll-ss.webp",
  //       beside: "Implemented Data Structures:",
  //       alt: "Java code for the singly linked list",
  //       width: 1456,
  //       height: 1446,
  //     },
  //     {
  //       src: "/projects/data-structures/queue-ss.webp",
  //       beside: "Functionality",
  //       alt: "Java test cases for the queue",
  //       width: 1500,
  //       height: 1369,
  //     },
  //   ],
  //   description: DataStructures,
  // },
];

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
