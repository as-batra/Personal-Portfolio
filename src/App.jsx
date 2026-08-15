import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  ArrowRight, 
  Mail, 
  Calendar, 
  ExternalLink,
  ChevronRight,
  Brain,
  Layers,
  Search,
  Code,
  GraduationCap,
  Menu,
  X
} from 'lucide-react';

import { Github, Linkedin } from './components/CustomIcons';

import MouseGlow from './components/MouseGlow';
import LoadingScreen from './components/LoadingScreen';
import Statistics from './components/Statistics';
import InteractiveDiagram from './components/InteractiveDiagram';
import TechStack from './components/TechStack';
import { ResearchTimeline, AchievementsGrid } from './components/Timeline';
import ContactForm from './components/ContactForm';

import './App.css';

// Compact Project Card component
function ProjectCompactCard({ project, onClickDetails }) {
  return (
    <div className="project-compact-card glass-card">
      <div className="project-compact-header-row">
        <span className="project-compact-eyebrow">{project.tags[0]}</span>
        <div className="project-compact-actions">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-compact-icon-btn" title="View Source">
              <Github size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-compact-icon-btn" title="Live Preview">
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>
      
      <h3 className="project-compact-title">
        {project.title}
      </h3>
      
      <p className="project-compact-desc">
        {project.description}
      </p>

      {project.learned && (
        <div style={{ fontSize: '0.78rem', color: '#00df89', fontFamily: 'var(--font-mono)', marginBottom: '1.25rem', borderLeft: '2px solid #00df89', paddingLeft: '0.6rem', lineHeight: '1.4' }}>
          💡 Learned: {project.learned}
        </div>
      )}
      
      <div className="project-compact-tags">
        {project.tags.slice(1, 4).map((tag, idx) => (
          <span key={idx} className="project-compact-tag">{tag}</span>
        ))}
      </div>
      
      <button className="project-compact-view-btn" onClick={() => onClickDetails(project)}>
        Case Study ➔
      </button>
    </div>
  );
}

// Case Study details overlay modal
function CaseStudyModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('problem');
  const tabs = [
    { id: 'problem', label: 'Challenge' },
    { id: 'solution', label: 'Engineering' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'results', label: 'Results & Metrics' }
  ];

  return (
    <motion.div 
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div 
        className="modal-content glass-card"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose}>
          ✕
        </button>
        
        <div className="modal-body-grid">
          {/* Left panel: Info */}
          <div className="modal-info-panel">
            <span className="modal-eyebrow-tag">{project.category === 'fullstack' ? 'Full Stack & Web' : project.category === 'ai-ml' ? 'AI & Edge Systems' : 'Systems & Mobile'}</span>
            <h2 className="modal-title">{project.title}</h2>
            <p className="modal-desc">{project.description}</p>

            {project.learned && (
              <div style={{ fontSize: '0.85rem', color: '#00df89', fontFamily: 'var(--font-mono)', marginBottom: '1.5rem', borderLeft: '2px solid #00df89', paddingLeft: '0.75rem', lineHeight: '1.4' }}>
                💡 Learned: {project.learned}
              </div>
            )}
            
            <div className="modal-tags-list">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="why-hire-tag">{tag}</span>
              ))}
            </div>

            {/* Tab buttons */}
            <div className="project-tab-container" style={{ marginTop: '1.5rem', marginBottom: '1.5rem' }}>
              <div className="project-tab-headers">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`project-tab-header ${activeTab === tab.id ? 'active' : ''}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="modal-ctas">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <Github size={16} />
                  Source Code
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <ExternalLink size={16} />
                  Interactive Preview
                </a>
              )}
            </div>
          </div>

          {/* Right panel: Tab content / Diagram */}
          <div className="modal-preview-panel">
            {activeTab === 'architecture' ? (
              <div className="modal-diagram-container">
                <InteractiveDiagram type={project.diagramType} />
              </div>
            ) : (
              <div className="modal-text-tab-content">
                {activeTab === 'problem' && (
                  <div className="tab-pane-content">
                    <h4 className="tab-pane-header text-blue">The Challenge</h4>
                    <p className="tab-pane-text">{project.tabContent.problem}</p>
                  </div>
                )}
                {activeTab === 'solution' && (
                  <div className="tab-pane-content">
                    <h4 className="tab-pane-header text-green">The Engineering</h4>
                    <p className="tab-pane-text">{project.tabContent.solution}</p>
                  </div>
                )}
                {activeTab === 'results' && (
                  <div className="tab-pane-content" style={{ width: '100%' }}>
                    <h4 className="tab-pane-header text-cyan">Results & Performance Metrics</h4>
                    <div className="project-metrics" style={{ margin: '1rem 0' }}>
                      {project.metrics.map((m, idx) => (
                        <div className="metric-box" key={idx}>
                          <div className="metric-box-val">{m.val}</div>
                          <div className="metric-box-lbl">{m.lbl}</div>
                        </div>
                      ))}
                    </div>
                    <p className="tab-pane-text">{project.tabContent.results}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectFilter, setProjectFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Track active section for navigation highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'why-hire', 'projects', 'tech', 'education', 'research', 'contact'];
      const scrollPosition = window.scrollY + 300;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      id: 'hirehub',
      title: "HireHub Portal",
      category: 'fullstack',
      diagramType: 'hirehub',
      description: "HireHub connects job seekers, recruiters, and admins, featuring multi-role access control, lightning-fast resume search matrices, and optimized media streaming pipelines.",
      learned: "Role-based token validation & MongoDB indexing matrices",
      tags: ["MERN Stack", "Redux", "JWT Authentication", "Role Based Access", "Cloudinary CDN", "Search Optimization"],
      githubUrl: "https://github.com/as-batra/HireHub2.0",
      liveUrl: "https://hirehub-snowy-rho.vercel.app/",
      metrics: [
        { val: "<45ms", lbl: "Resume Search Queries" },
        { val: "+40%", lbl: "Platform Security" },
        { val: "-60%", lbl: "Job Discovery Time" }
      ],
      tabContent: {
        problem: "Recruiter search platforms face query bottlenecks during massive traffic surges and high file upload failures due to large file parsing and poor role-based route segmentation.",
        solution: "Established CareerLink. Developed advanced job search and filtering features (by role, salary, and location). Integrated Multer and Cloudinary for automated resume uploads, implementing JWT authentication and role-based access control.",
        results: "Improved overall platform security and reliability by 40%. Reduced job discovery time by 60% and improved user satisfaction by 30%. Optimized backend performance using MongoDB indexing and pagination for faster API responses (sub-45ms) and smoother user experience."
      }
    },
    {
      id: 'edge-ml',
      title: "Edge ML: Human Detection on FPGA",
      category: 'ai-ml',
      diagramType: 'fpga',
      description: "A high-performance edge AI application deployment that portably runs human detection networks on a power-constrained drone FPGA board (PYNQ-Z2) using optimized ONNX structures.",
      learned: "ONNX quantization tradeoffs on ARM Cortex platforms",
      tags: ["YOLOv8n", "FPGA Deployment", "ONNX Runtime", "Edge AI", "Computer Vision", "Real-time Inference"],
      githubUrl: "https://github.com/as-batra/human-detection-fpga",
      liveUrl: null,
      metrics: [
        { val: "87%", lbl: "Detection Accuracy" },
        { val: "3-4", lbl: "FPGA Frame rate (FPS)" },
        { val: "INT8", lbl: "Quantization Rate" }
      ],
      tabContent: {
        problem: "Executing computer vision on drones is restricted by extreme payload power bounds, rendering standard high-wattage GPUs non-viable. Low-power platforms must handle streams in real-time without latency stalls on resource-constrained edge hardware.",
        solution: "Deployed YOLOv8n in ONNX format on a PYNQ-Z2 FPGA board using ONNX Runtime (ARM Cortex-A9) achieving ~87% detection accuracy on the Manipal-UAV-Person-Dataset. Sent frames from a client Mac via REST API to a Flask server running on the FPGA board.",
        results: "Maintained a high 87% accuracy while fetching steady 3–4 FPS throughput directly on the PYNQ-Z2 board. Converted YOLOv8 → ONNX with FP32 precision, tuned input resolution to 320x320, and benchmarked memory/compute tradeoffs on ARM hardware."
      }
    },
    {
      id: 'unix-shell',
      title: "Unix Shell",
      category: 'systems-mobile',
      diagramType: 'shell',
      description: "A POSIX-compliant command-line interpreter implemented from scratch in C, demonstrating deep systems programming competencies including process control and pipeline setups.",
      learned: "Process environment isolation & file descriptor table piping",
      tags: ["C Language", "POSIX Syscalls", "Process Forking", "Signals & Pipes", "I/O Redirection", "Linux OS"],
      githubUrl: "https://github.com/as-batra/UNIX_SHELL",
      liveUrl: null,
      metrics: [
        { val: "100%", lbl: "Syscall Standards" },
        { val: "Zero", lbl: "Memory Leaks" },
        { val: "<1ms", lbl: "Command Dispatch" }
      ],
      tabContent: {
        problem: "Building a custom command interpreter requires secure handling systems for process pipelines, preventing orphan processes and managing file descriptors safely.",
        solution: "Implemented shell execution flow using fork(), execvp(), and wait() syscalls. Enabled support for single command piping using pipe() and dup2(), alongside file input/output redirection.",
        results: "Successfully created a lightweight, crash-resilient executable (mysh) demonstrating shell behaviors, environment variables, directory changes (chdir), and command execution."
      }
    },
    {
      id: 'sports-venues',
      title: "Sports Venues App",
      category: 'systems-mobile',
      diagramType: 'mobile',
      description: "A cross-platform React Native mobile application powered by Expo, allowing users to browse, search, filter, and book local athletic arenas.",
      learned: "Expo compilation & FlatList cell recycling structures",
      tags: ["React Native", "Expo Go", "FlatList Render", "useMemo Hooks", "Mobile UX", "State Management"],
      githubUrl: "https://github.com/as-batra/sports-venues-react-native",
      liveUrl: null,
      metrics: [
        { val: "60 FPS", lbl: "List Performance" },
        { val: "Instant", lbl: "Filter Response" },
        { val: "100%", lbl: "Booking Success" }
      ],
      tabContent: {
        problem: "Rendering extensive lists of venues with high-resolution thumbnail images leads to rendering lag and list stuttering on low-end mobile devices.",
        solution: "Utilized React Native's performant FlatList container with optimized component recycling. Implemented in-memory search operations using useMemo to restrict recalculation overhead on user selections.",
        results: "Delivered a butter-smooth 60 FPS mobile interface containing comprehensive venue cards with alert booking confirmations, pricing, ratings, and sport category tags."
      }
    },
    {
      id: 'music-player',
      title: "Music Player",
      category: 'fullstack',
      diagramType: 'music',
      description: "A responsive web player built with Node.js and Express backend, serving custom album lists, dynamic playlists, and high-quality audio streams.",
      learned: "Content-Type media headers & audio chunk buffer streaming",
      tags: ["Node.js", "Express.js", "Audio Streaming", "JavaScript (ES6)", "Vanilla CSS", "Render CDN"],
      githubUrl: "https://github.com/as-batra/Music_Player",
      liveUrl: "https://music-player-ej09.onrender.com/",
      metrics: [
        { val: "sub-100ms", lbl: "Track Load Time" },
        { val: "Express", lbl: "Robust Asset Serving" },
        { val: "100%", lbl: "Responsive Audio UI" }
      ],
      tabContent: {
        problem: "Delivering media files over HTTP without proper configurations causes playback buffering and delays on slow networks.",
        solution: "Designed an Express.js backend to handle asset requests. Set up directory structures for audio/images and structured vanilla client side scripts to parse album files.",
        results: "Created a completely functional, beautiful browser media player deployed to Render, providing fast audio streams and responsive playlist controls."
      }
    },
    {
      id: 'todo-list',
      title: "To-Do List",
      category: 'fullstack',
      diagramType: 'todo',
      description: "A responsive task management application built using React and Tailwind CSS, featuring local persistence pipelines for user-friendly flows.",
      learned: "LocalStorage state synchronization pipelines in React",
      tags: ["React SPA", "Vite Bundler", "Tailwind CSS", "LocalStorage API", "Fluid Animation", "Vercel Host"],
      githubUrl: "https://github.com/as-batra/To-Do-List",
      liveUrl: "https://to-do-list-jade-tau.vercel.app/",
      metrics: [
        { val: "Vite", lbl: "Ultra Fast Bundle" },
        { val: "Local", lbl: "State Persistence" },
        { val: "100%", lbl: "Tailwind Fluid UI" }
      ],
      tabContent: {
        problem: "Basic browser apps lose user progress upon refresh or page exit, requiring clean mechanisms to persist changes.",
        solution: "Connected browser LocalStorage serialization with React's state management hooks to save task changes. Styled using utility-first Tailwind classes.",
        results: "Deployed to Vercel, providing an interactive dashboard enabling users to quickly document, toggle, and manage tasks."
      }
    },
    {
      id: 'cleaning-company',
      title: "Cleaning Company Website",
      category: 'fullstack',
      diagramType: 'cleaning',
      description: "A responsive, frameworkless landing page website built with semantic HTML5 and vanilla CSS for a professional cleaning service business.",
      learned: "Semantic HTML layouts & vanilla flexbox/grid alignments",
      tags: ["HTML5", "CSS3 Layouts", "Semantic Elements", "Responsive Flexbox", "Zero Dependency", "Fast Load"],
      githubUrl: "https://github.com/as-batra/Cleaning-Company",
      liveUrl: null,
      metrics: [
        { val: "100%", lbl: "Responsive Layout" },
        { val: "Zero", lbl: "Dependencies" },
        { val: "<1.2s", lbl: "Lighthouse Speed" }
      ],
      tabContent: {
        problem: "Local service businesses require high-performance, responsive landing pages to convert traffic into sales leads without slow framework execution.",
        solution: "Built a frameworkless landing page using clean semantic HTML5 structures and CSS grid/flexbox styles.",
        results: "Delivered a lightweight, highly readable static site with excellent web vitals and mobile view scaling."
      }
    }
  ];

  const selectedWork = projects.slice(0, 3);
  const funProjects = projects.slice(3);

  const filteredSelected = projectFilter === 'all' 
    ? selectedWork 
    : selectedWork.filter(p => p.category === projectFilter);

  const filteredFun = projectFilter === 'all' 
    ? funProjects 
    : funProjects.filter(p => p.category === projectFilter);

  return (
    <>
      <LoadingScreen onFinish={() => setLoading(false)} />
      
      {!loading && (
        <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#000' }}>
          {/* Interactive cursor spotlight and grid */}
          <MouseGlow />
          <div className="grid-bg-overlay" />

          {/* Scroll Progress Indicator */}
          <div className="scroll-progress-container">
            <motion.div className="scroll-progress-bar" style={{ scaleX }} />
          </div>

          {/* Floating Luxury Navbar */}
          <motion.nav 
            className="navbar"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#hero" className="nav-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="20" height="20" viewBox="0 0 100 100" style={{ display: 'block' }}>
                <defs>
                  <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0070f3" />
                    <stop offset="100%" stopColor="#00df89" />
                  </linearGradient>
                </defs>
                <path 
                  d="M25 80 L50 20 L75 80" 
                  fill="none" 
                  stroke="url(#logoGrad)" 
                  strokeWidth="14" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
              ARSHJOT.me
            </a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <a href="#why-hire" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'why-hire' ? 'active' : ''}`}>Why Me</a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projects</a>
              <a href="#tech" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'tech' ? 'active' : ''}`}>Stack</a>
              <a href="#education" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'education' ? 'active' : ''}`}>Education</a>
              <a href="#research" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'research' ? 'active' : ''}`}>Research</a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}>Contact</a>
              <a href="/resume.pdf" download className="nav-link resume-nav-btn">Resume ↓</a>
            </div>
          </motion.nav>

          {/* HERO SECTION */}
          <header id="hero" className="hero-section">
            <div className="container">
              <div className="hero-content">
                <div className="hero-grid">
                  <div className="hero-text-side">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      <motion.div 
                        className="hero-eyebrow"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="hero-eyebrow-dot"></span>
                        Open to 2026-27 SDE Roles
                      </motion.div>

                      <motion.div 
                        className="hero-eyebrow secondary-badge"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                      >
                        <span className="hero-eyebrow-dot" style={{ background: '#00df89' }}></span>
                        🔧 Currently building: AI ChatPDF (Document Q&A)
                      </motion.div>
                    </div>

                    <motion.h1 
                      className="hero-title"
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                    >
                      Arshjot Singh
                    </motion.h1>

                    <motion.h2 
                      className="hero-headline"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    >
                      Software Engineer | Full Stack Developer | ML/CV Research Background
                    </motion.h2>

                    <motion.div 
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.45 }}
                      style={{ width: '100%', marginBottom: '1.5rem' }}
                    >
                      <Statistics />
                    </motion.div>

                    <motion.p 
                      className="hero-subheadline"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                      style={{ marginBottom: '0.5rem' }}
                    >
                      Builder driven by curiosity. Shipping responsive web apps, low-level POSIX systems, and edge ML pipelines—constantly learning how systems run under the hood.
                    </motion.p>

                    <motion.div
                      className="currently-exploring"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.55 }}
                      style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--accent-blue)', marginTop: '0.5rem', marginBottom: '1.5rem', textAlign: 'left' }}
                    >
                      ⚡ Currently exploring: LLM inference optimization, agentic workflows
                    </motion.div>

                    {/* Hero CTAs */}
                    <motion.div 
                      className="hero-ctas"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                    >
                      <a href="#projects" className="btn-primary">
                        View Projects
                        <ArrowRight size={16} />
                      </a>
                      <a href="/resume.pdf" download className="btn-secondary">
                        <FileText size={16} />
                        Download Resume
                      </a>
                      <a href="https://github.com/as-batra" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                        <Github size={16} />
                        GitHub
                      </a>
                    </motion.div>

                    {/* Active Seeking Banner */}
                    <motion.div 
                      className="seeking-strip"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.7 }}
                    >
                      <span className="seeking-title">Actively Seeking (2026-27):</span>
                      <div className="seeking-roles">
                        <span className="role-tag">✓ Software Engineer Internships</span>
                        <span className="role-tag">✓ AI/ML & Systems Engineering Roles</span>
                      </div>
                    </motion.div>
                  </div>

                  <div className="hero-image-side">
                    <motion.div 
                      className="hero-image-container"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                    >
                      <img src="/profile.jpg" alt="Arshjot Singh" className="hero-image" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* SECTION 1: WHY HIRE ME */}
          <section id="why-hire" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Value Proposition</span>
                <h2 className="section-title">Why I Stand Out as an Engineer</h2>
                <p className="section-subtitle">Bridging theoretical ML research with low-level deployment and robust systems engineering.</p>
              </div>

              <div className="why-hire-grid">
                <motion.div 
                  className="why-hire-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="why-hire-icon-wrapper">
                    <Layers size={24} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 className="why-hire-title">Full Stack Development</h3>
                    <p style={{ fontSize: '0.9rem' }}>Developing performant REST interfaces, setting up structured databases, and designing intuitive, responsive client side dashboards.</p>
                    <div className="why-hire-tags">
                      <span className="why-hire-tag">MERN Stack</span>
                      <span className="why-hire-tag">REST APIs</span>
                      <span className="why-hire-tag">Secure Auth</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="why-hire-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <div className="why-hire-icon-wrapper">
                    <Brain size={24} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 className="why-hire-title">AI & Machine Learning</h3>
                    <p style={{ fontSize: '0.9rem' }}>Built and deployed computer vision pipelines from training to edge-device inference, optimizing models for resource-constrained hardware.</p>
                    <div className="why-hire-tags">
                      <span className="why-hire-tag">Computer Vision</span>
                      <span className="why-hire-tag">Deep Learning</span>
                      <span className="why-hire-tag">Model Optimization</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="why-hire-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="why-hire-icon-wrapper">
                    <Search size={24} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 className="why-hire-title">Academic Research</h3>
                    <p style={{ fontSize: '0.9rem' }}>Probing neural models under noise and adversarial attacks. Writing peer-validated manuscripts with rigorous scientific standards.</p>
                    <div className="why-hire-tags">
                      <span className="why-hire-tag">IEEE Publication</span>
                      <span className="why-hire-tag">Model Robustness</span>
                      <span className="why-hire-tag">Adversarial Attacks</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="why-hire-card glass-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <div className="why-hire-icon-wrapper">
                    <Code size={24} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 className="why-hire-title">Problem Solving</h3>
                    <p style={{ fontSize: '0.9rem' }}>Possessing a solid foundation in data structures, design patterns, and analysis, enabling rapid adaptation to new languages and paradigms.</p>
                    <div className="why-hire-tags">
                      <span className="why-hire-tag">300+ DSA Problems</span>
                      <span className="why-hire-tag">C++ / STL</span>
                      <span className="why-hire-tag">Optimal Space-Time</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* SECTION 2: FEATURED PROJECTS */}
          <section id="projects" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Portfolio</span>
                <h2 className="section-title">Selected Works & Builds</h2>
                <p className="section-subtitle">A showcase of low-level systems, edge AI applications, and responsive full stack platforms.</p>
              </div>

              {/* Filters */}
              <div className="project-filters" style={{ marginBottom: '3rem' }}>
                <button 
                  className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('all')}
                >
                  All Projects
                </button>
                <button 
                  className={`filter-btn ${projectFilter === 'fullstack' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('fullstack')}
                >
                  Full Stack & Web
                </button>
                <button 
                  className={`filter-btn ${projectFilter === 'ai-ml' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('ai-ml')}
                >
                  AI & Edge Systems
                </button>
                <button 
                  className={`filter-btn ${projectFilter === 'systems-mobile' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('systems-mobile')}
                >
                  Systems & Mobile
                </button>
              </div>

              {/* Tier 1: Selected Work */}
              <div style={{ marginBottom: '4rem' }}>
                <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>Selected Work</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>High-impact systems and web engineering projects featuring detailed engineering case studies.</p>
                </div>
                {filteredSelected.length > 0 ? (
                  <div className="projects-grid">
                    {filteredSelected.map((proj) => (
                      <ProjectCompactCard 
                        key={proj.id} 
                        project={proj} 
                        onClickDetails={setSelectedProject} 
                      />
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-glass)', borderRadius: '8px', marginBottom: '3rem' }}>
                    No selected work matches this filter.
                  </div>
                )}
              </div>

              {/* Tier 2: Fun Projects */}
              <div>
                <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>Independent Builds & Utilities</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Smaller experiments, mobile apps, and lightweight tools built to explore frameworks.</p>
                </div>
                {filteredFun.length > 0 ? (
                  <div className="projects-grid">
                    {filteredFun.map((proj) => (
                      <ProjectCompactCard 
                        key={proj.id} 
                        project={proj} 
                        onClickDetails={setSelectedProject} 
                      />
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-glass)', borderRadius: '8px' }}>
                    No utilities match this filter.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* SECTION 4: TECH STACK */}
          <section id="tech" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Capabilities</span>
                <h2 className="section-title">Technical Expertise</h2>
                <p className="section-subtitle">Structured outline of tools, models, frameworks, and programming architectures.</p>
              </div>

              <TechStack />
            </div>
          </section>



          {/* SECTION 6: EDUCATION */}
          <section id="education" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Academic Foundations</span>
                <h2 className="section-title">Education</h2>
                <p className="section-subtitle">Academic degrees and curriculum focuses at premier institutions.</p>
              </div>

              <div className="education-container">
                <motion.div 
                  className="education-card glass-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="edu-icon-wrapper">
                    <GraduationCap size={32} />
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <h3 className="edu-title">National Institute of Technology (NIT) Jalandhar</h3>
                    <div className="edu-degree-prominent">
                      B.Tech in Electronics & VLSI Engineering
                    </div>
                    <div className="edu-minor-prominent">
                      Minor in Computer Science Engineering
                    </div>
                    <p style={{ fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: '1rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                      Focusing on hardware-efficient neural architectures, VLSI chip design, embedded microprocessors, signal systems, and advanced computer science fundamentals (DSA, DBMS, OS, OOP).
                    </p>
                    <span className="edu-duration-tag">Aug 2023 – Present</span>
                  </div>
                </motion.div>

                {/* CGPA Graphics card */}
                <motion.div 
                  className="cgpa-card glass-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                >
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                    Academic Performance (CGPA)
                  </h4>
                  
                  <div style={{ display: 'flex', gap: '2.5rem', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                    {/* Major Ring */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div className="cgpa-ring-container" style={{ width: '110px', height: '110px' }}>
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <circle cx="50" cy="50" r="44" className="cgpa-ring-bg" strokeWidth="8" />
                          <circle cx="50" cy="50" r="44" className="cgpa-ring-fill" strokeWidth="8" strokeDasharray="276" strokeDashoffset="46" style={{ stroke: 'var(--accent-blue)' }} />
                        </svg>
                        <div className="cgpa-value-text" style={{ fontSize: '1.4rem' }}>8.32</div>
                      </div>
                      <div className="cgpa-label" style={{ fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 600 }}>Major (ECE)</div>
                    </div>

                    {/* Minor Ring */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div className="cgpa-ring-container" style={{ width: '110px', height: '110px' }}>
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <circle cx="50" cy="50" r="44" className="cgpa-ring-bg" strokeWidth="8" />
                          <circle cx="50" cy="50" r="44" className="cgpa-ring-fill" strokeWidth="8" strokeDasharray="276" strokeDashoffset="37" style={{ stroke: '#00df89' }} />
                        </svg>
                        <div className="cgpa-value-text" style={{ fontSize: '1.4rem' }}>8.64</div>
                      </div>
                      <div className="cgpa-label" style={{ fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 600 }}>Minor (CSE)</div>
                    </div>
                  </div>

                  <div className="cgpa-caption" style={{ marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    First Class Distinction in both domains
                  </div>
                </motion.div>
              </div>

              {/* Achievements Grid integrated on the homepage */}
              <div style={{ marginTop: '4rem' }}>
                <div className="section-header" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
                  <span className="section-tag">Track Record</span>
                  <h3 className="section-title" style={{ fontSize: '1.75rem' }}>Honors & Achievements</h3>
                  <p className="section-subtitle">Key academic and professional milestones that highlight problem solving and excellence.</p>
                </div>
                <AchievementsGrid />
              </div>
            </div>
          </section>

          {/* SECTION 3: RESEARCH & PUBLICATIONS */}
          <section id="research" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Academic Work</span>
                <h2 className="section-title">Research & Publications</h2>
                <p className="section-subtitle">Evaluating neural robustness under adversarial perturbation vectors and environmental noises.</p>
              </div>

              <div className="research-container">
                {/* IEEE Paper Card */}
                <motion.div 
                  className="research-paper-card glass-card"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="research-badge-row">
                    <span className="ieee-badge">IEEE XPLORE</span>
                    <span className="pub-year">Accepted & Published • 2026</span>
                  </div>

                  <h3 className="research-title-text" style={{ fontSize: '1.35rem' }}>
                    "Evaluating The Robustness Of YOLOv5 Object Detection On The KITTI Dataset Under Gaussian Noise And FGSM Adversarial Attacks"
                  </h3>

                  <div className="research-metadata-grid">
                    <div><strong>Conference:</strong> 2026 International Conference on Intelligent Computing and Automation for Sustainable Solutions (ICASS)</div>
                    <div><strong>DOI:</strong> <a href="https://ieeexplore.ieee.org/document/11547687" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)', textDecoration: 'underline' }}>10.1109/ICASS69550.2026</a></div>
                    <div><strong>Date:</strong> Feb 12–13, 2026</div>
                    <div><strong>Authors:</strong> Amit Pratap Singh, Shefali Arora Chouhan, Shashank Gupta, Arshjot Singh</div>
                  </div>

                  <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    Evaluated YOLOv5 model robustness under distribution shift (Gaussian noise corruption and Fast Gradient Sign Method white-box adversarial attacks) on the KITTI autonomous driving dataset. Quantified detection performance degradation across mAP, precision, and recall metrics.
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                    <span className="why-hire-tag">Gaussian Noise Corruption</span>
                    <span className="why-hire-tag">FGSM Adversarial Attacks</span>
                    <span className="why-hire-tag">KITTI Dataset Benchmarks</span>
                  </div>

                  <a href="https://ieeexplore.ieee.org/document/11547687" target="_blank" rel="noopener noreferrer" className="btn-primary">
                    View Publication
                    <ExternalLink size={16} />
                  </a>
                </motion.div>

                {/* Timeline of process */}
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span>🔬</span> Research Methodology Timeline
                  </h3>
                  <ResearchTimeline />
                </div>
              </div>
            </div>
          </section>



          {/* SECTION 8: CONTACT */}
          <section id="contact" className="section" style={{ paddingBottom: '8rem' }}>
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Get In Touch</span>
                <h2 className="section-title">Open to Internships & Full-Time Opportunities</h2>
                <p className="section-subtitle">Reach out for hiring opportunities, AI research collaborations, or software engineering openings.</p>
              </div>

              <ContactForm />
            </div>
          </section>

          {/* FOOTER */}
          <footer className="footer">
            <div className="container">
              <p className="footer-text" style={{ marginBottom: '0.25rem' }}>
                © {new Date().getFullYear()} Arshjot Singh. Built with Vite, React & Framer Motion. Dark luxury theme.
              </p>
              <p className="footer-text" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Last shipped: August 15, 2026 • This site is a living project
              </p>
            </div>
          </footer>
          <AnimatePresence>
            {selectedProject && (
              <CaseStudyModal 
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
              />
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
