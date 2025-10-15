// Personal Info
export const personalInfo = {
  name: "Sangeetha Prabha I",
  title: "Web Developer",
  tagline: "Designing Seamless & Responsive Digital Experiences",
  bio: "Motivated Frontend Developer with skills in HTML5, CSS3, JavaScript, React, and responsive design. Experienced in building user-friendly web interfaces through projects and internships, with additional knowledge of data analysis tools (Excel, SQL, Python).",
  email: "sangeethaprabha2026@gmail.com",
  phone: "9500051529",
  location: "Thoothukudi",
  resumeUrl: "/resume.pdf",
  social: {
    linkedin: "http://www.linkedin.com/in/sangeetha-prabha-b31ab2353",
    github: "https://github.com/Sangeethaprabha2005"
  }
};

// Skills
export const skills = {
  frontend: [
    { name: "HTML5", level: 70 },
    { name: "CSS3", level: 65 },
    { name: "JavaScript", level: 60 },
    { name: "React.js", level: 80 },
    { name: "Responsive Design", level: 85 }
  ],
  programming: [
    { name: "Python", level: 90 },
    { name: "SQL", level: 70 },
    { name: "Data Analysis", level: 70 },
    { name: "MS Excel", level: 80 }
  ],
  softSkills: [
    { name: "Problem-solving", level: 80 },
    { name: "Team Collaboration", level: 80 },
    { name: "Adaptability", level: 80 },
    { name: "Communication", level: 85 }
  ]
};

// Projects
export const projects = [
  {
    id: 1,
    title: "Stack Overflow Clone",
    description: "Developed a responsive Q&A web platform with authentication and user interaction features.",
    techStack: ["React", "Node.js", "CSS3", "MongoDB"],
    category: ["Web Dev"],
    githubUrl: "https://github.com/Sangeethaprabha2005",
    liveUrl: null,
    image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: true
  },
  {
    id: 2,
    title: "Diet Maintenance Site",
    description: "Built a web app to track and manage personalized diet plans.",
    techStack: ["React", "CSS3", "Node.js", "MongoDB"],
    category: ["Web Dev"],
    githubUrl: "https://github.com/Sangeethaprabha2005",
    liveUrl: null,
    image: "https://images.pexels.com/photos/1332189/pexels-photo-1332189.jpeg?auto=compress&cs=tinysrgb&w=800",
    featured: false
  }
];

// Experiences
export const experiences = [
  {
    id: 1,
    title: "Web Development Intern",
    company: "Null Class",
    duration: "Jun 2025 – Jul 2025",
    description: "Worked on front-end and back-end using React and Node.js. Collaborated in building scalable web solutions.",
    responsibilities: [
      "Developed responsive front-end components with React",
      "Integrated back-end APIs using Node.js",
      "Worked in a collaborative environment to build scalable solutions"
    ],
    techStack: ["React", "Node.js", "JavaScript", "MongoDB"],
    achievements: ["Contributed to building scalable web applications"]
  },
  {
    id: 2,
    title: "Artificial Intelligence & Generative AI Intern",
    company: "YBI Foundation",
    duration: "Jun 2025 – Jul 2025",
    description: "Hands-on learning of AI, ML, and Generative AI concepts with projects.",
    responsibilities: [
      "Explored generative AI concepts",
      "Worked on AI/ML mini projects",
      "Applied machine learning algorithms in practice"
    ],
    techStack: ["Python", "AI/ML", "Generative AI"],
    achievements: ["Gained practical exposure to generative AI tools"]
  },
  {
    id: 3,
    title: "Python Intern",
    company: "Upskill Campus",
    duration: "Jan 2025 – Feb 2025",
    description: "Gained exposure to Python programming and real-world applications.",
    responsibilities: [
      "Practiced Python programming concepts",
      "Built small projects for real-world applications"
    ],
    techStack: ["Python"],
    achievements: ["Completed a structured internship in Python programming"]
  }
];

// ✅ Achievement Type
export interface Achievement {
  id: string;
  image: string;
  title: string;
  organization: string;
  description: string;
  date: string;
}

// Achievements
export const achievements: Achievement[] = [
  {
    id: "1",
    image: "/images/IBM.jpg",
    title: "Generative AI in Action",
    organization: "IBM",
    description: "Applied technical knowledge of Generative AI, prompt engineering, and Python libraries, with hands-on practice in workplace skills and career pathways.",
    date: "Aug 2025"
  },
  {
    id: "2",
    image: "/images/internship.jpg",
    title: "Web Development Internship",
    organization: "Null Class",
    description: "Worked on full-stack web development projects using React and Node.js.",
    date: "Jun – Jul 2025"
  },
  {
    id: "3",
    image: "/images/workshop.jpeg",
    title: "Al for Students: Build Your Own Generative Al Model",
    organization: "NxtWave",
    description: "The workshop is designedto equip students with skills essential in the Al era.",
    date: "May 2024"
  },
  {
    id: "4",
    image: "/images/MongoDB.jpg",
    title: "MongoDB Basics for Students",
    organization: "MongoDB University",
    description: "Introductory course covering fundamental concepts of MongoDB, the popular NoSQL database.",
    date: "Aug 2025"
  },
{
    id: "4",
    image: "/images/intern2.png",
    title: "Artificial intelligence and Generative AI internship",
    organization: "YBI foundation",
    description: "Hands-on learning of AI, ML, and Generative AI concepts with projects.",
    date: "June 2025"
  }
];

// Blogs
export const blogPosts = []; // no blog posts yet

// Education
export const education = [
  {
    id: 1,
    degree: "Bachelor of Engineering in Computer Science",
    institution: "Grace College of Engineering",
    duration: "2022 - 2026",
    gpa: null
  }
  ,
  {
    id: 2,
    degree: "Higher Secondary",
    institution: "Sri Ambal Vidhyala CBSE School",
    duration: "Completed in 2022",
    gpa: null
  }
];
