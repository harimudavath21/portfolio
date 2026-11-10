export const personalDetails = {
  name: "Mudavath Hariprasad",
  headline: "Data Science & Software Engineer",
  tagline: "Building Reliable, Scalable & AI-Driven Applications",
  bio: "Enthusiastic B.Tech graduate in Computer Science and Engineering (Data Science) with a strong foundation in programming, machine learning, data structures, and full-stack software development.",
  aboutStory: `I am a Computer Science & Engineering (Data Science) undergraduate at Global Institute of Engineering & Technology (2022-2026). My technical expertise spans machine learning algorithms, deep learning models, generative AI integrations, and Flask web applications backed by MySQL databases. 

With a strong analytical mindset and problem-solving drive, I craft user-focused solutions ranging from computer vision emotion detection with Explainable AI (SHAP/LIME) to real-time predictive analytics models.`,
  email: "hariprasad4876@gmail.com",
  phone: "+91 6300497963",
  location: "Hyderabad, India",
  cgpa: "7.41",
  degree: "B.Tech CSE (Data Science)",
  institution: "Global Institute of Engineering and Technology",
  years: "2022 - 2026",
  socialLinks: {
    github: "https://github.com/harimudavath21",
    linkedin: "https://linkedin.com/in/mudavath-hariprasad-a25a67428",
    leetcode: "https://leetcode.com/u/harimudavath21/",
    hackerrank: "https://www.hackerrank.com/profile/harimudavath576",
    email: "mailto:hariprasad4876@gmail.com",
  },
  stats: [
    { label: "B.Tech Specialization", value: "Data Science" },
    { label: "CGPA", value: "7.41" },
    { label: "Projects Completed", value: "5+" },
    { label: "Certifications", value: "Infosys Certified" },
  ],
};

export const skillsData = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Python", level: 90, icon: "Code2" },
      { name: "JavaScript", level: 80, icon: "FileCode" },
      { name: "SQL", level: 85, icon: "Database" },
      { name: "HTML5 / CSS3", level: 88, icon: "Layout" },
    ],
  },
  {
    category: "AI & Data Science",
    skills: [
      { name: "TensorFlow", level: 85, icon: "Cpu" },
      { name: "OpenCV", level: 82, icon: "Eye" },
      { name: "Scikit-Learn", level: 88, icon: "Brain" },
      { name: "Pandas & NumPy", level: 90, icon: "Table" },
      { name: "Explainable AI (SHAP/LIME)", level: 80, icon: "Sparkles" },
      { name: "Gen AI & Prompt Eng.", level: 85, icon: "Wand2" },
    ],
  },
  {
    category: "Web & Databases",
    skills: [
      { name: "Streamlit", level: 88, icon: "Layout" },
      { name: "Flask", level: 85, icon: "Server" },
      { name: "MySQL", level: 85, icon: "Database" },
      { name: "REST APIs", level: 80, icon: "Globe" },
    ],
  },
  {
    category: "Tools & Frameworks",
    skills: [
      { name: "Git & GitHub", level: 88, icon: "GitBranch" },
      { name: "VS Code", level: 92, icon: "Terminal" },
      { name: "Jupyter Notebook", level: 90, icon: "BookOpen" },
      { name: "Matplotlib & Seaborn", level: 85, icon: "BarChart3" },
    ],
  },
];

export const projectsData = [
  {
    id: "serenity-sync",
    title: "Hybrid Serenity Sync",
    subtitle: "AI-Based Emotion Detection & Personalized Wellness System",
    description:
      "An AI-powered facial emotion detection system using TensorFlow and OpenCV to identify human emotions with Explainable AI transparency (SHAP/LIME) and Generative AI wellness recommendations.",
    longDescription:
      "Hybrid Serenity Sync bridges computer vision and mental wellness. By detecting real-time human emotions from facial expressions using trained convolutional neural networks, the system leverages Explainable AI (SHAP and LIME) to explain emotion classification decisions. It further integrates Generative AI to deliver personalized, uplifting wellness recommendations inside a responsive Flask web application.",
    tags: ["Python", "TensorFlow", "OpenCV", "Flask", "MySQL", "SHAP", "Gen AI"],
    featured: true,
    github: "https://github.com/harimudavath21/hybrid-serenity-sync",
    demo: "#",
    bullets: [
      "Developed an AI-powered facial emotion detection system using TensorFlow & OpenCV.",
      "Cleaned, annotated, and preprocessed facial image datasets for model training.",
      "Integrated Generative AI to generate contextual personalized wellness recommendations.",
      "Implemented Explainable AI (SHAP and LIME) to ensure high model transparency and auditability.",
      "Built a full-stack web application with Flask backend, custom HTML/CSS/JS interface, and MySQL storage.",
    ],
    image: "/images/serenity-sync.jpg",
  },
  {
    id: "aims",
    title: "Academic Integrity Management System (AIMS)",
    subtitle: "Streamlit & MySQL Integrity Case Workflow Platform (2026)",
    description:
      "An academic integrity management application developed with Streamlit and MySQL to manage misconduct cases, similarity flags, reviewer assignments, and due-process workflows.",
    longDescription:
      "Academic Integrity Management System (AIMS) is a comprehensive web application designed to streamline academic misconduct investigations and case oversight. Built with a responsive Streamlit interface and structured MySQL database, it enables institutions to manage similarity flags, maintain transparent review workflows, assign reviewers, track appeal outcomes, and ensure fair due-process procedures.",
    tags: ["Python", "Streamlit", "MySQL", "Workflow Management", "Database Design"],
    featured: true,
    github: "https://github.com/harimudavath21/academic-integrity-management-system",
    demo: "#",
    bullets: [
      "Developed an academic integrity management application using Streamlit for the frontend and MySQL for database management.",
      "Designed a workflow to manage academic integrity cases, similarity flags, and supporting evidence.",
      "Structured case management activities covering reviewer assignments, case timelines, and appeal outcomes.",
      "Focused on maintaining transparent case workflows and supporting fair review and due-process procedures.",
      "Organized application data around learners, assessments, submissions, similarity reports, and integrity rules.",
    ],
    image: "/images/aims.jpg",
  },
];

export const educationData = [
  {
    degree: "Bachelor of Technology - CSE (Data Science)",
    institution: "Global Institute of Engineering and Technology",
    period: "2022 - 2026",
    grade: "CGPA: 7.41",
    description:
      "Core coursework in Data Structures & Algorithms, Machine Learning, Deep Learning, Database Management Systems (DBMS), Operating Systems, and Web Technologies.",
  },
];

export const certificationsData = [
  {
    title: "Introduction to Python",
    issuer: "Infosys Springboard",
    year: "2024",
    skills: ["Python Fundamentals", "Data Structures", "OOPs Concepts"],
  },
  {
    title: "Data Science Certification",
    issuer: "Infosys Springboard",
    year: "2024",
    skills: ["Data Analysis", "Predictive Modeling", "Scikit-Learn"],
  },
];

export const softSkillsData = [
  { name: "Attention to Detail", icon: "CheckCircle2" },
  { name: "Problem Solving", icon: "Lightbulb" },
  { name: "Team Collaboration", icon: "Users" },
  { name: "Communication", icon: "MessageSquare" },
];
