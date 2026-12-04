import React from "react";

// ===== Header / Navbar =====
function Header() {
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-30 border-b">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div>
          <a href="#about" className="font-bold text-lg">
            Caro Musangi Kitonga
          </a>
          <div className="text-xs text-gray-500">
            Backend & Full-Stack Developer
          </div>
        </div>

        <nav className="flex flex-wrap justify-end gap-4 text-xs md:text-sm font-medium">
          <a href="#about" className="hover:text-teal-700">About</a>
          <a href="#skills" className="hover:text-teal-700">Skills</a>
          <a href="#projects" className="hover:text-teal-700">Projects</a>
          <a href="#certifications" className="hover:text-teal-700">Certifications</a>
          <a href="#experience" className="hover:text-teal-700">Experience</a>
          <a href="#contact" className="hover:text-teal-700">Contact</a>
        </nav>
      </div>
    </header>
  );
}

// ===== Hero / About =====
function Hero() {
  return (
    <section id="about" className="px-6 pt-16 pb-20 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <img
          src="/profile.jpeg"
          alt="Caro Kitonga"
          className="w-40 h-40 rounded-full object-cover mx-auto md:mx-0 border-4 border-teal-700 shadow-lg"
        />

        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Hello, I’m <span className="text-teal-700">Caro Kitonga.</span>
          </h1>

          <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl">
            Full-Stack Developer based in Nairobi with a strong foundation
            in Mathematics and Computer Science from Jomo Kenyatta University
            of Agriculture and Technology. I specialize in building scalable
            web applications and intelligent systems, with experience
            integrating machine learning components into real-world software
            solutions such as fraud detection and authentication systems.
            I focus on designing efficient, reliable, and data-driven
            applications that solve practical problems.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="px-5 py-2 rounded-lg bg-teal-700 text-white font-medium hover:bg-teal-800 transition"
            >
              View Projects
            </a>

            <a
              href="/Caro_Kitonga_CV.pdf"
              download
              className="px-5 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Skills =====
function Skills() {
  const skills = {
    "Programming Languages": [
      "Python",
      "JavaScript",
      "C",
    ],

    "Frontend Development": [
      "HTML5",
      "CSS3",
      "React",
      "Tailwind CSS",
    ],

    "Backend Development": [
      "Node.js",
      "Express.js",
      "Flask",
      "Django",
      "FastAPI",
      "RESTful APIs",
    ],

    "Databases": [
      "PostgreSQL",
      "MySQL",
      "Neo4j",
    ],

    "Data Science & Machine Learning": [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Graph Neural Networks (GNNs)",
      "Deep Learning",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Model Evaluation",
    ],

    "Tools & Infrastructure": [
      "Git",
      "GitHub",
      "Nginx",
      "Vite",
    ],

    "Professional Skills": [
      "Leadership",
      "Communication",
      "Team Collaboration",
    ],
  };

  return (
    <section id="skills" className="px-6 py-20 bg-white">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <p className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3">
            What I Work With
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Technical Skills
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Technologies, frameworks, and tools I use to build
            software applications and develop data-driven solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, list]) => (
            <div
              key={category}
              className="bg-gray-50 border border-gray-200 p-6 rounded-xl
              hover:border-teal-400 hover:shadow-lg
              transition-all duration-300"
            >
              <h3 className="font-semibold text-lg mb-5 text-gray-900">
                {category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {list.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 text-sm font-medium
                    text-teal-800 bg-teal-50 border border-teal-100
                    rounded-lg hover:bg-teal-100 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

// ===== Project Card =====
function ProjectCard({ title, description, tech, links, github, live }) {
  const websiteLabels = [
    "Sahelion Africa Group",
    "Peter Omsanii",
  ];

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col">

      <h3 className="text-xl font-bold text-gray-900 mb-3">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed mb-5">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tech.map((item) => (
          <span
            key={item}
            className="px-3 py-1 text-xs font-medium text-teal-800 bg-teal-50 rounded-full"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-3">

        {/* Dashboard and other project links */}
        {links?.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal-700 hover:text-teal-900 underline"
          >
            {link.label}
          </a>
        ))}

        {/* Multiple live websites */}
        {live?.map((url, index) => (
          <a
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal-700 hover:text-teal-900 underline"
          >
            {websiteLabels[index] || `View Website ${index + 1}`}
          </a>
        ))}

        {/* GitHub repository */}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-teal-700 hover:text-teal-900 underline"
          >
            GitHub Repository
          </a>
        )}

      </div>
    </div>
  );
}

// ===== Projects =====
function Projects() {
  const projectList = [
    {
      title: "Hybrid GNN Fraud Intelligence System",
      description:
        "AI-powered fraud detection system combining Graph Neural Networks (GNNs), XGBoost, and stacked ensemble learning for real-time fraud detection and explainability in mobile money ecosystems.",
      tech: ["Python", "PyTorch", "FastAPI", "React", "Neo4j", "XGBoost"],
      links: [
        {
          label: "Mobile View",
          url: "https://hybrid-gnn-fraud-intel.netlify.app/mobile",
        },
        {
          label: "Analyst Dashboard",
          url: "https://hybrid-gnn-fraud-intel.netlify.app/",
        },
      ],
    },

    {
      title: "Biometric Mobile Attendance & Session Control System",
      description:
        "Full-stack attendance system using Node.js, Express, and PostgreSQL with geolocation verification, device locking, and biometric authentication to prevent proxy attendance.",
      tech: ["Node.js", "Express", "PostgreSQL"],
      github:
        "https://github.com/CaroMusangi1/student-attendance-app.git",
    },

    {
      title: "Professional Websites",
      description:
        "Responsive React-based corporate websites featuring modern UI, interactive components, animations, and structured presentation of business services and company information.",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      live: [
        "https://sahelionafricagroup.org/",
        "https://peteromsanii.vercel.app/",
      ],
    },
  ];

  return (
    <section id="projects" className="px-6 py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          💻 Projects
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectList.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>

        <p className="mt-6 text-center text-gray-500">
          All other projects available on{" "}
          <a
            href="https://github.com/CaroMusangi1"
            className="text-teal-700 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </p>
      </div>
    </section>
  );
}

// ===== Certifications =====
function Certifications() {
  const certifications = [
    "Aspire leaders Programe - Aspire Institute (Nov–Dec 2026)",
    "Artificial Intelligence Fundamentals – IBM SkillsBuild (Apr–May 2025)",
    "Beyond Success Leadership and Personal Growth Program - Beyond Success (Jan–Mar 2025)",
    "Software Engineering (Back-end) – ALX / Holberton Inc. (Aug 2023 – Nov 2024)",
    "Computer Packages – Jubilee College (Jun–Aug 2022)",
  ];

  return (
    <section id="certifications" className="px-6 py-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          📜 Certifications
        </h2>

        <ul className="grid md:grid-cols-2 gap-6 text-gray-700 text-sm">
          {certifications.map((cert) => (
            <li
              key={cert}
              className="bg-teal-50 border border-teal-200 p-4 rounded-xl shadow-md hover:shadow-lg transition"
            >
              {cert}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ===== Experience =====
function Experience() {
  const experiences = [
    {
      role: "Industrial Attachment – ICT Department",
      company: "Zetech University",
      duration: "May 2025 – Aug 2025",
      tasks: [
        "Troubleshot hardware and network issues",
        "Performed software testing and debugging",
        "Supported LAN/WiFi infrastructure and ICT operations",
      ],
    },

    {
      role: "Machine Learning Intern",
      company: "Intern Intelligence Program",
      duration: "Mar 2025 – Apr 2025",
      tasks: [
        "Built ML pipelines for anomaly detection",
        "Performed data preprocessing and feature engineering",
        "Conducted exploratory data analysis",
      ],
    },
  ];

  return (
    <section id="experience" className="px-6 py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">
          🏆 Experience
        </h2>

        <div className="mt-10 space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.role}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <h3 className="font-semibold text-lg">
                {exp.role}
              </h3>

              <p className="text-sm text-gray-500">
                {exp.company} • {exp.duration}
              </p>

              <ul className="mt-3 list-disc list-inside text-gray-700 text-sm">
                {exp.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Contact =====
function Contact() {
  return (
    <section id="contact" className="px-6 py-16 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold">
          📞 Contact
        </h2>

        <p className="mt-4 text-gray-700">
          I’m open to backend and full-stack opportunities,
          collaborations, and innovative projects.
        </p>

        <div className="mt-6 space-y-2 text-gray-700 text-sm">
          <p>
            Email:{" "}
            <a href="mailto:kitongacarol8@gmail.com" className="text-teal-700 underline">
              kitongacarol8@gmail.com
            </a>
          </p>

          <p>
            Phone:{" "}
            <a href="tel:+254743356654" className="underline">
              +254 743 356654
            </a>
          </p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/CaroMusangi1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline"
            >
              GitHub Profile
            </a>
          </p>

          <p>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/caro-kitonga-36bb27280?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-700 underline"
            >
              LinkedIn Profile
            </a>
          </p>

          <p>Location: Nairobi, Kenya</p>
        </div>
      </div>
    </section>
  );
}

// ===== App =====
export default function App() {
  return (
    <div className="min-h-screen text-gray-900 antialiased">
      <Header />
      <Hero />
      <Skills />
      <Projects />
      <Certifications />
      <Experience />
      <Contact />

      <footer className="text-center text-sm text-gray-500 py-8 border-t">
        © {new Date().getFullYear()} Caro Kitonga
      </footer>
    </div>
  );
}
