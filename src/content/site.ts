// Wording carried over from the previous portfolio site. Edit copy here.

export const links = {
  github: "https://github.com/Domgartner",
  linkedin: "https://www.linkedin.com/in/dominic-gartner/",
  resume: "/DominicGartner.pdf",
  email: "dominicgartner1@gmail.com",
  phone: "403-472-9927",
  location: "Calgary, Alberta, Canada",
};

export const typedWords = [
  "Developer",
  "Engineer",
  "Designer",
  "Creator",
  "Critical Thinker",
  "Problem Solver",
  "Programmer",
];

export const about = [
  "I'm a Software Engineering graduate from the University of Calgary, currently working as a Software Developer at Lockheed Martin. My work involves developing and improving software systems, with a focus on modular architecture, system integration, and authentication infrastructure. I work primarily with Java, Python, and C++, and enjoy tackling complex engineering problems across the software stack.",
  "Previously, I completed a 16-month internship at Seequent (Bentley Systems), contributing to the development of geoscience and geotechnical software used in the mining and energy industries. I worked on C++ desktop applications, 3D computer graphics, real-time visualization, inter-process communication, and software testing. This experience gave me a strong foundation in building performance-critical software and developing complex engineering applications.",
  "Outside of industry, I served as Software Lead at Schulich UAV, where I led the development of autonomous systems for unmanned aerial vehicles. My work included developing computer vision pipelines for object detection, classification, and localization, as well as integrating autonomous guidance capabilities with flight control systems. I also completed a capstone project focused on autonomous drone-based search and tracking, combining computer vision, real-time video streaming, telemetry, and ground control software."
];

export type Role = {
  dates: string;
  role: string;
  institution: string;
  details: string;
};

export const experience: Role[] = [
  {
    dates: "October 2022 - July 2024",
    role: "Software Team Member",
    institution: "Schulich Unmanned Aerial Vehicles (SUAV)",
    details:
      "Worked on a GCS system using a Python (Flask) backend communicating with an onboard Raspberry pi, connected using a RocketM5.\nDeveloped a manual detection system, allowing a user to easily select a target of interest and send the calculated spatial coordinates to a flight controller.\nWorked on extracting meta data from images and using a geolocation algorithm to determine ML detection locations.",
  },
  {
    dates: "May 2024 - September 2025",
    role: "Software Developer - Intern",
    institution: "Bentley Canada (Seequent)",
    details:
      "C++ Desktop application development. Focused on developing a 3D CAD tool for geotechnical engineers. Focuses on computer graphics (VTK and Qt), inter-process APIs, software testing. Held the role of scrum master. Scheduling, leading and coordinating daily scrum and inter-team scrum review meetings. Scrum and Iteration planning, bug estimations. Participated in build triage. Analysis of DevOps pipeline build failures. Investigation into solutions to fix these failures / timeouts.",
  },
  {
    dates: "July 2024 - July 2025",
    role: "Intelligent Systems Lead",
    institution: "Schulich Unmanned Aerial Vehicles (SUAV)",
    details:
      "Designed an ML architecture for a YOLO algorithm from scratch for the task of detection, classification, and localization of objects. Designed an algorithm to calculate precise longitude and latitude coordinates of detected targets. Led a team of engineers to develop an accurate detection and classification system using tensorflow.",
  },
  {
    dates: "July 2025 - July 2026",
    role: "Software Systems Lead",
    institution: "Schulich Unmanned Aerial Vehicles (SUAV)",
    details:
      "Leading a team of engineers on multiple concurrent projects. Some of these projects include developing and improving the existing computer vision pipeline, developing custom C++ modules for VCSi (a commercial GCS software), and integrating ardupilot controls. Coordinating with other teams to ensure smooth integration of systems. Responsible for code reviews, testing, and documentation.",
  },
];

/** From the résumé. This role was not on the previous site. */
export const resumeRole: Role = {
  dates: "Sept 2023 – Mar 2024",
  role: "Front-End Developer (Part-time)",
  institution: "Dealfinder",
  details:
    "Worked as lead front-end developer creating the company’s web platform.\nTechnologies: Next.js, TypeScript, Google Firebase",
};

/** The description is from the résumé. */
export const lockheedMartinRole: Role = {
  dates: "May 2026 - Present",
  role: "Software Development Analyst Associate",
  institution: "Lockheed Martin",
  details:
    "Designed and integrated a Red Hat Identity Management (IdM) server to centralize operator authentication, role-based access control, and permissions management. Refactored systems to improve modularity and extensibility, facilitating integration and reuse across programs. Redesigned systems to use SPI-based initialization, enabling new sensors and effectors to be integrated without additional configuration.",
};

export const education = {
  institution: "University of Calgary",
  degree: "BS in Software Engineering",
  dates: "September 2021 - May 2026",
  achievements: [
    "GPA: 3.87/4.0",
    "Dean's List x4",
    "Louise McKinney Scholarship x2",
  ],
};

export const certifications = [

];

export type Skill = {
  name: string;
  description: string;
  category: "languages" | "technologies" | "other";
};

export const skills: Skill[] = [
  {
    name: "C / C++",
    description:
      "Experienced in C/C++ and OOP principles. Experience in graphics, desktop application, and API development",
    category: "languages",
  },
  {
    name: "Python",
    description:
      "Experienced in using Python for data analysis, machine learning, and backend development.",
    category: "languages",
  },
  {
    name: "Java",
    description:
      "Skilled in building robust and scalable applications using Java.",
    category: "languages",
  },
  {
    name: "Bash",
    description:
      "Skilled in writing Bash scripts for automation and system administration tasks.",
    category: "languages",
  },
  {
    name: "SQL",
    description:
      "Experience in database architecture and writing queries for data manipulation and retrieval.",
    category: "languages",
  },
  {
    name: "JavaScript",
    description:
      "Experienced in JavaScript for web applications and game development.",
    category: "languages",
  },
  {
    name: "React",
    description:
      "Experienced in building modern web applications using React and Next.js.",
    category: "technologies",
  },
  {
    name: "Docker",
    description: "Experienced in containerizing applications using Docker.",
    category: "technologies",
  },
  {
    name: "Kubernetes",
    description:
      "Experienced in managing containerized applications using Kubernetes.",
    category: "technologies",
  },
  {
    name: "Git",
    description: "Experienced in version control using Git.",
    category: "technologies",
  },
  {
    name: "Ardupilot",
    description: "Experienced with the Ardupilot drone flight controller software for autonomous drone navigation.",
    category: "technologies",
  },
  {
    name: "Terraform",
    description:
      "Experienced in infrastructure as code (IaC) using Terraform for provisioning and managing cloud resources.",
    category: "languages",
  },
  {
    name: "AWS",
    description:
      "Experienced in deploying and managing applications on AWS. Including EC2, S3, Lambda, API Gateway, Polly, Parameter Store, DynamoDB.",
    category: "technologies",
  },
  {
    name: "Computer Vision",
    description:
      "Interested (with some experience) in computer vision, image processing, and machine learning.",
    category: "other",
  },
  {
    name: "Software Architecture and Design",
    description:
      "Strong fundamentals in software architecture and design principles.",
    category: "other",
  },
  {
    name: "Computer Graphics",
    description:
      "Basic undertanding of computer graphics and OpenGL. Experience working with VTK, Qt, and three.js.",
    category: "other",
  },
  {
    name: "Software Testing",
    description:
      "Experience in software testing, including unit testing, integration testing, regression testing, and end-to-end testing.",
    category: "other",
  },
];

/** Dominic's signature, drawn as one line. Its length is about 1583.4. */
export const signaturePath =
  "M4.99237 92.9274C-0.203332 93.5768 6.12281 96.5244 8.58946 96.5244C23.4414 96.5244 26.5749 69.6978 26.5749 59.1546C26.5749 53.5757 21.1556 39.0625 21.1793 39.3706C21.6379 45.3331 25.3985 51.5772 26.9746 57.3561C29.9205 68.1577 31.9706 78.9116 31.9706 90.1296C31.9706 94.3775 35.2657 102.809 33.6692 95.6252C32.1588 88.8283 31.481 82.0145 30.5717 74.9419C29.4914 66.5399 20.3733 39.3021 31.1712 34.6744C40.1912 30.8087 48.5743 37.1448 52.7538 44.7663C64.3883 65.9821 52.637 84.727 39.9641 101.021C35.6417 106.578 38.254 103.339 40.9633 100.122C47.6179 92.2193 50.6551 82.5074 61.5467 77.8395C62.9395 77.2426 74.9359 76.994 74.9359 75.8412C74.9359 73.219 65.4673 75.7793 64.3444 76.3408C58.758 79.134 53.5531 79.0991 53.5531 86.6324C53.5531 94.0742 53.9782 104.378 64.7441 100.122C73.1276 96.8071 75.3477 87.8132 73.7368 79.9378C71.9636 71.2689 70.4174 67.5492 71.6385 78.539C73.4054 94.4408 90.394 133.587 74.2364 142.287C61.4265 149.185 55.9083 132.132 57.5499 123.103C58.5926 117.368 61.5604 103.311 67.1422 100.122C74.0465 96.1762 80.5957 94.9055 83.7288 86.1328C85.3698 81.538 84.7115 76.231 86.3267 71.7445C87.8324 67.5619 95.9555 70.1709 99.2162 69.4463C101.001 69.0498 94.3613 69.4258 91.3226 70.9451C82.889 75.1619 77.7374 88.5663 82.5297 97.124C92.9839 115.792 101.369 76.3057 98.9165 68.9467C97.6108 65.0297 96.7183 77.008 96.7183 81.1369C96.7183 84.8002 97.7666 103.261 103.912 102.919C108.667 102.655 112.36 84.3411 112.805 80.3375C113.311 75.785 109.308 62.4677 109.308 67.0483C109.308 74.4527 126.885 64.7968 125.095 62.7517C123.273 60.6692 120.07 74.306 119.999 74.9419C119.466 79.7456 114.428 94.7259 124.096 94.7259C140.261 94.7259 132.689 36.0668 132.689 28.1797C132.689 26.3309 134.127 12.3358 134.488 19.1869C135.135 31.4917 134.13 43.7419 135.387 56.0571C136.487 66.8382 133.946 79.9313 137.985 90.0297C139.903 94.8254 137.561 79.6241 138.485 74.5422C138.944 72.0173 143.286 53.3651 149.775 59.8541C156.199 66.2774 154.272 95.8163 154.272 86.7324C154.272 81.1692 163.027 43.0872 164.963 62.452C165.576 68.5824 164.951 95.9431 175.954 79.4382C177.288 77.4379 196.666 54.3465 181.25 55.1579C163.208 56.1074 179.067 98.7559 188.844 82.1361C191.854 77.0181 195.417 70.7507 195.638 64.5503C195.692 63.0441 193.752 48.7192 192.141 54.3585C188.863 65.8322 216.738 43.0438 209.127 48.9629C202.034 54.4799 198.679 66.4058 199.335 74.9419C200.081 84.6312 206.213 92.6351 213.624 82.1361C218.346 75.4462 224.215 67.9769 224.215 59.3545C224.215 51.5727 222.617 43.7431 222.617 35.8734C222.617 33.1417 222.919 28.4406 222.617 33.5753C222.351 38.0927 207.651 41.1527 205.131 41.7687C177.161 48.6057 151.58 47.9637 123.097 47.9637C116.808 47.9637 97.86 50.733 110.407 42.3682C134.821 26.092 164.393 19.6507 188.444 3";
