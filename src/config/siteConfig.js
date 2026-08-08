// Site Central Configuration File
// Centralized store for all personal profile info, education, skills, certifications, and real links.

export const siteConfig = {
  profile: {
    name: "Kadiyam Varshitha",
    firstName: "Varshitha",
    lastName: "Kadiyam",
    location: "Hyderabad, India",
    education: {
      degree: "B.Tech — Computer Science and Engineering (Data Science)",
      university: "Anurag University",
      graduation: "2027",
    },
    roles: [
      "AI/ML & Software Developer",
      "Data Science Student",
      "Full-stack Developer"
    ],
    rolePositioning: "AI/ML & Software Developer | Data Science Student",
    aboutBio: "I am a Computer Science and Engineering (Data Science) student at Anurag University, passionate about Artificial Intelligence, Machine Learning, LLM applications, and software development. I enjoy building practical applications that combine intelligent models with user-friendly interfaces and scalable backend systems.\n\nMy experience includes Python, Java, SQL, Machine Learning, FastAPI, React, Docker, and database technologies. I am particularly interested in AI evaluation, LLM applications, prompt engineering, and data-driven problem solving.",
  },
  
  // Real active profile links
  links: {
    email: "varshitha.kadiyam@example.com", // Keeping a standard template email
    github: "https://github.com/Varshithakadiyam",
    linkedin: "https://www.linkedin.com/in/varshitha-kadiyam-0245a0314",
    leetcode: "https://leetcode.com/u/varshitha_kadiyam/",
    resumeUrl: "https://drive.google.com/file/d/19bfUFYx57HujaVOF9L9orTr96mDqWwW6/view?usp=sharing",
  },

  // Project information mapping real links
  projects: [
    {
      id: "customer-retention-intelligence",
      name: "Customer Retention Intelligence System",
      date: "May 2026",
      isFeatured: true,
      isInProgress: false,
      technologies: [
        "Python",
        "Scikit-learn",
        "K-Means",
        "Random Forest",
        "XGBoost",
        "Llama 3.3 70B",
        "Groq",
        "FastAPI",
        "React",
        "MongoDB Atlas"
      ],
      description: "Machine Learning-powered customer retention system for mall environments that analyzes customer behaviour to identify disengaged and at-risk customers.",
      features: [
        "Customer behaviour analysis",
        "K-Means behavioural segmentation",
        "Random Forest classification",
        "XGBoost classification",
        "At-risk customer identification",
        "Llama 3.3 70B via Groq",
        "Personalized retention strategies",
        "FastAPI backend",
        "React frontend",
        "MongoDB Atlas integration"
      ],
      architecture: [
        { step: "React Frontend", desc: "User dashboard and interactive retention strategy explorer" },
        { step: "FastAPI Backend", desc: "RESTful API orchestrating analytics and ML service communications" },
        { step: "ML Models", desc: "Ensemble engine parsing buyer attributes and temporal patterns" },
        { step: "K-Means + Random Forest + XGBoost", desc: "K-Means cluster profiling coupled with classifier voting for churn risks" },
        { step: "At-Risk Customer Identification", desc: "Categorization of clients based on low frequency and drop-off score triggers" },
        { step: "Llama 3.3 70B via Groq", desc: "High-throughput LLM prompt processing for hyper-personalized agent strategies" },
        { step: "Personalized Retention Strategy", desc: "Customized promotional campaigns and automated engagement incentives" }
      ],
      screenshots: {
        main: "/projects/customer-retention/main.png",
        ui: "/projects/customer-retention/ui.png",
        architecture: "/projects/customer-retention/architecture.png",
        results: "/projects/customer-retention/results.png",
        additional: []
      },
      githubUrl: "https://github.com/Varshithakadiyam/mall_customer_churn_analysis",
      liveDemoUrl: "https://customeriq-mdbl.onrender.com/"
    },
    {
      id: "lendwise-ai",
      name: "LendWise AI — Loan Risk Assessment & Decision Support Platform",
      date: "July 2026",
      isFeatured: false,
      isInProgress: false,
      technologies: [
        "React",
        "FastAPI",
        "Python",
        "Machine Learning",
        "SHAP",
        "Plotly",
        "Docker",
        "REST APIs"
      ],
      description: "AI-powered loan risk assessment and decision-support platform that predicts loan risk and provides explainable insights for lending decisions.",
      features: [
        "Loan risk prediction",
        "Accuracy, Precision, Recall and F1-score evaluation metrics",
        "Confusion Matrix interactive viewer",
        "SHAP explainability plots and interpretations",
        "Feature importance ranking dashboard",
        "What-If analysis sandbox to tweak metrics",
        "Plotly visualizations for risk variance",
        "Automated PDF report generation",
        "FastAPI robust backend",
        "React user-friendly frontend",
        "Docker multi-container deployment"
      ],
      screenshots: {
        main: "/projects/lendwise/main.png",
        ui: "/projects/lendwise/ui.png",
        architecture: "/projects/lendwise/architecture.png",
        results: "/projects/lendwise/results.png",
        additional: []
      },
      githubUrl: "https://github.com/Varshithakadiyam/LendWise-AI.git",
      liveDemoUrl: ""
    },
    {
      id: "student-management-system",
      name: "Student Management System",
      date: "2024",
      isFeatured: false,
      isInProgress: false,
      technologies: [
        "Java",
        "Spring Boot",
        "React",
        "PostgreSQL",
        "REST APIs",
        "Spring Data JPA"
      ],
      description: "Full-stack student management application supporting CRUD operations through a React frontend and Spring Boot REST APIs.",
      features: [
        "Create, Read, Update and Delete operations for student data",
        "Robust REST APIs for administrative processes",
        "Spring Data JPA database abstraction",
        "PostgreSQL enterprise relational database",
        "React administrative client frontend",
        "Postman API testing collections included"
      ],
      screenshots: {
        main: "/projects/student-management/main.png",
        ui: "/projects/student-management/ui.png",
        architecture: "/projects/student-management/architecture.png",
        results: "/projects/student-management/results.png",
        additional: []
      },
      githubUrl: "https://github.com/Varshithakadiyam/student-management-system",
      liveDemoUrl: ""
    },
    {
      id: "flight-delay-prediction",
      name: "Flight Delay Prediction",
      date: "2025",
      isFeatured: false,
      isInProgress: false,
      technologies: [
        "Python",
        "Machine Learning",
        "Scikit-learn",
        "Pandas",
        "Streamlit"
      ],
      description: "Machine learning application that predicts flight delays from historical flight data with an interactive Streamlit interface.",
      features: [
        "Historical aviation data preprocessing and engineering",
        "Random Forest and Gradient Boosting regression models",
        "Delay probability estimation",
        "Interactive parameter adjustment sliders",
        "Streamlit lightweight responsive dashboard"
      ],
      screenshots: {
        main: "/projects/flight-delay/main.png",
        ui: "/projects/flight-delay/ui.png",
        architecture: "/projects/flight-delay/architecture.png",
        results: "/projects/flight-delay/results.png",
        additional: []
      },
      githubUrl: "https://github.com/Varshithakadiyam/flight_delay_prediction",
      liveDemoUrl: "https://flight-delay-predictionvar.streamlit.app/"
    },
    {
      id: "rainfall-prediction",
      name: "Rainfall Prediction",
      date: "2026",
      isFeatured: false,
      isInProgress: true,
      technologies: [
        "Python",
        "TensorFlow",
        "Keras",
        "LSTM",
        "Machine Learning"
      ],
      description: "Time-series rainfall forecasting system using an LSTM neural network.",
      features: [
        "Time-series weather data preprocessing and scaling",
        "Long Short-Term Memory (LSTM) recurrent neural network architecture",
        "Multi-step ahead rainfall prediction forecasting",
        "Precipitation trend visualizers"
      ],
      screenshots: {
        main: "/projects/rainfall/main.png",
        ui: "/projects/rainfall/ui.png",
        architecture: "/projects/rainfall/architecture.png",
        results: "/projects/rainfall/results.png",
        additional: []
      },
      githubUrl: "",
      liveDemoUrl: ""
    }
  ],

  skills: [
    {
      category: "Programming",
      items: ["Python", "Java", "C", "SQL", "R", "JavaScript"]
    },
    {
      category: "AI / Machine Learning",
      items: ["Scikit-learn", "TensorFlow", "Keras", "Pandas", "NumPy", "XGBoost", "K-Means", "SHAP", "LLMs"]
    },
    {
      category: "Backend",
      items: ["FastAPI", "Spring Boot", "REST APIs"]
    },
    {
      category: "Frontend",
      items: ["React", "HTML", "CSS", "Vite", "Streamlit"]
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MongoDB", "MySQL"]
    },
    {
      category: "Developer Tools",
      items: ["Git", "GitHub", "Docker", "VS Code", "Postman", "Terminal / CLI"]
    }
  ],

  certifications: [
    {
      name: "Introduction to Machine Learning",
      provider: "NPTEL",
      year: "2025"
    },
    {
      name: "MongoDB Certification",
      provider: "ICT Academy",
      year: "2025"
    },
    {
      name: "Python & Data Structures",
      provider: "Infosys Springboard",
      year: "2024"
    },
    {
      name: "Cybersecurity & Networking",
      provider: "Cisco Networking Academy",
      year: "2024"
    }
  ],

  achievements: [
    {
      title: "200+ LeetCode Problems Solved",
      description: "Consistent problem solving in Data Structures and Algorithms."
    },
    {
      title: "Full-Stack AI/ML Deployments",
      description: "Built and deployed multiple AI/ML models combined with React and FastAPI backends."
    },
    {
      title: "Hackathon Competitor",
      description: "Active participant in Devpost Hackathons, building collaborative solutions."
    }
  ]
};
