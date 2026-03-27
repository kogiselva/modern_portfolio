import React, { useState, useEffect } from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaExternalLinkAlt,
  FaCode,
  FaDatabase,
  FaTools,
  FaLaptopCode,
  FaUser,
  FaProjectDiagram,
  FaPaperPlane,
  FaGraduationCap,
  FaBriefcase
} from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

// Data - Updated with Resume Information
const personalInfo = {
  name: 'Kogila Selvaganesh',
  title: 'MERN Stack Developer',
  location: 'Sivakasi, Tamil Nadu',
  phone: '9894039804',
  email: 'kogiselvarahu@gmail.com',
  linkedIn: 'linkedin.com/in/kogila-selvaganesh-b9165a35b',
  github: 'https://github.com/Kogila17',
  portfolios: [
    {
      name: 'GrowMyTherapy',
      live: 'https://growmytherapy-vercel.vercel.app',
      github: 'https://github.com/Kogila17/GrowMyTherapy'
    },
    {
      name: 'Nandhini Resort',
      live: 'https://nandhini-resort.netlify.app',
      github: 'https://github.com/Kogila17/Nandhini-Resort'
    }
  ]
};

// Professional Summary from Resume
const professionalSummary = `MERN Stack Developer with strong hands-on experience in building full-stack web applications using React.js, Node.js, Express.js, and MongoDB. Skilled in developing responsive user interfaces, RESTful APIs, authentication systems (JWT), and seamless frontend-backend integration. Bringing 6+ years of academic teaching experience with strong communication and problem-solving skills.`;

// Career Objective from Resume
const careerObjective = `To work as a Full Stack Developer in a growth-oriented organization where I can contribute through technical expertise and real-world application development.`;

// Technical Skills from Resume
const skills = {
  frontend: {
    title: 'Frontend',
    icon: <FaLaptopCode />,
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Bootstrap']
  },
  backend: {
    title: 'Backend',
    icon: <FaCode />,
    items: ['Node.js', 'Express.js']
  },
  database: {
    title: 'Database',
    icon: <FaDatabase />,
    items: ['MongoDB']
  },
  tools: {
    title: 'Tools',
    icon: <FaTools />,
    items: ['Git', 'GitHub', 'VS Code', 'Postman']
  },
  concepts: {
    title: 'Concepts',
    icon: <FaProjectDiagram />,
    items: ['REST API', 'CRUD Operations', 'JWT Authentication', 'Responsive Design']
  }
};

// Full Stack Projects from Resume
const projects = [
  {
    name: 'GrowMyTherapy',
    subtitle: 'Mental Health Platform',
    description: 'A comprehensive mental health platform built with MERN stack featuring responsive UI, routing, state management, and API-based dynamic data handling.',
    tech: ['React.js', 'Tailwind CSS', 'React Router', 'API Integration'],
    features: [
      'Built responsive UI using React.js and Tailwind CSS',
      'Implemented routing using React Router',
      'Managed state with React Hooks',
      'Integrated API-based dynamic data handling',
      'Performed form validation and improved user experience'
    ],
    live: 'https://growmytherapy-vercel.vercel.app',
    github: 'https://github.com/Kogila17/GrowMyTherapy'
  },
  {
    name: 'Nandhini Resort',
    subtitle: 'Booking Website',
    description: 'A complete resort booking system with authentication, admin panel, and full CRUD operations for booking management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    features: [
      'Developed booking interface using React.js',
      'Built RESTful APIs using Node.js and Express.js',
      'Implemented MongoDB database integration',
      'Developed JWT-based authentication system',
      'Performed full CRUD operations for booking management'
    ],
    live: 'https://nandhini-resort.netlify.app',
    github: 'https://github.com/Kogila17/Nandhini-Resort'
  }
];

// Professional Experience from Resume
const experience = [
  {
    title: 'MERN Stack Trainer',
    organization: 'Training Institute',
    period: 'Present',
    description: 'Delivered hands-on training in React.js, Node.js, Express.js, and MongoDB. Guided students in building full-stack projects. Mentored students in portfolio development and interview preparation.'
  },
  {
    title: 'Assistant Professor',
    organization: 'Engineering College',
    period: '2012–2014',
    description: 'Taught engineering students and conducted academic activities.'
  },
  {
    title: 'Lecturer',
    organization: 'Polytechnic College',
    period: '2009–2012',
    description: 'Delivered lectures and practical sessions for diploma students.'
  }
];

// Education from Resume
const education = [
  {
    degree: 'B.E. – Electrical and Electronics Engineering',
    institution: 'University of Madras',
    year: 'Completed'
  },
  {
    degree: 'Diploma in Multimedia',
    institution: 'Educational Institution',
    year: 'Completed'
  },
  {
    degree: 'Advanced Certification in HTML, CSS & JavaScript',
    institution: 'Certification Program',
    year: 'Completed'
  }
];

// Strengths from Resume
const strengths = [
  'Problem Solving',
  'Communication',
  'Team Leadership',
  'Time Management',
  'Continuous Learning'
];

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo">{personalInfo.name}</div>
      <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>
      <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <HiX /> : <HiMenuAlt3 />}
      </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="hero">
      {/* Floating Shapes */}
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
      </div>
      
      {/* Glowing Orbs */}
      <div className="glow-orb orb-1"></div>
      <div className="glow-orb orb-2"></div>
      
      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">{personalInfo.name}</h1>
          <p className="hero-title">{personalInfo.title}</p>
          <div className="hero-location">
            <FaMapMarkerAlt /> {personalInfo.location}
          </div>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              <FaPaperPlane /> Contact Me
            </a>
            <a href="#projects" className="btn btn-outline">
              <FaExternalLinkAlt /> View Projects
            </a>
          </div>
          <div className="hero-social">
            <a href={`https://${personalInfo.linkedIn}`} target="_blank" rel="noopener noreferrer" className="social-link">
              <FaLinkedin />
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link">
              <FaGithub />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="social-link">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="about-summary">{professionalSummary}</p>
            <div className="about-objective">
              <h3><FaUser /> Career Objective</h3>
              <p>{careerObjective}</p>
            </div>
            <div className="about-strengths">
              <h3><FaUser /> Key Strengths</h3>
              <div className="strengths-list">
                {strengths.map((strength, index) => (
                  <span key={index} className="strength-tag">{strength}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([key, skill]) => (
            <div key={key} className="skill-card">
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-title">{skill.title}</h3>
              <ul className="skill-list">
                {skill.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <div className="experience-list">
          {experience.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">
                  <FaBriefcase />
                </div>
                <div className="experience-info">
                  <h3>{exp.title}</h3>
                  <p className="experience-org">{exp.organization}</p>
                  <p className="experience-period">{exp.period}</p>
                </div>
              </div>
              <p className="experience-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">
                <FaGraduationCap />
              </div>
              <div className="education-info">
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
                <span className="education-year">{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Full Stack Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-content">
                <h3 className="project-name">{project.name}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <ul className="project-features">
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline">
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>Feel free to reach out for collaborations or just a friendly hello.</p>
            <div className="contact-details">
              <div className="contact-item">
                <FaMapMarkerAlt />
                <span>{personalInfo.location}</span>
              </div>
              <div className="contact-item">
                <FaPhone />
                <span>{personalInfo.phone}</span>
              </div>
              <div className="contact-item">
                <FaEnvelope />
                <span>{personalInfo.email}</span>
              </div>
            </div>
            <div className="social-links">
              <a 
                href={`https://${personalInfo.linkedIn}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href={personalInfo.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href={`mailto:${personalInfo.email}`} 
                className="social-link"
                title="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
              />
              {errors.name && <span className="error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
              {errors.email && <span className="error">{errors.email}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message..."
              ></textarea>
              {errors.message && <span className="error">{errors.message}</span>}
            </div>
            <button type="submit" className="btn btn-primary">
              <FaPaperPlane /> {submitted ? 'Message Sent!' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} <span>{personalInfo.name}</span>. All rights reserved.</p>
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
