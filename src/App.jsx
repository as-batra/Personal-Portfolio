import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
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
import ProjectCard from './components/ProjectCard';
import TechStack from './components/TechStack';
import { ResearchTimeline, AchievementsTimeline } from './components/Timeline';
import ContactForm from './components/ContactForm';

import './App.css';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectFilter, setProjectFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);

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
      const sections = ['hero', 'why-hire', 'projects', 'tech', 'achievements', 'education', 'research', 'contact'];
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
    }
  ];

  const filteredProjects = projectFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === projectFilter);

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
            <a href="#hero" className="nav-logo">ARSHJOT.dev</a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
              <a href="#why-hire" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'why-hire' ? 'active' : ''}`}>Why Me</a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}>Projects</a>
              <a href="#tech" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'tech' ? 'active' : ''}`}>Stack</a>
              <a href="#achievements" onClick={() => setMenuOpen(false)} className={`nav-link ${activeSection === 'achievements' ? 'active' : ''}`}>Milestones</a>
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
                    <motion.div 
                      className="hero-eyebrow"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      <span className="hero-eyebrow-dot"></span>
                      Open to 2026-27 SDE Internship & Full-Time Roles
                    </motion.div>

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

                    <motion.p 
                      className="hero-subheadline"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1, delay: 0.5 }}
                    >
                      Full-stack engineer who ships production systems — from a MERN job portal serving real users to FPGA-deployed ML pipelines. 250+ DSA problems solved, IEEE-published researcher.
                    </motion.p>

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

                {/* Animated Statistics */}
                <div style={{ marginTop: '4rem', width: '100%' }}>
                  <Statistics />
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
                      <span className="why-hire-tag">250+ DSA Problems</span>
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
                <span className="section-tag">Case Studies</span>
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">Deep dives into recent engineering builds, from hardware co-processor boards to full stack portals.</p>
              </div>

              {/* Filters */}
              <div className="project-filters">
                <button 
                  className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('all')}
                >
                  All Projects
                </button>
                <button 
                  className={`filter-btn ${projectFilter === 'ai-ml' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('ai-ml')}
                >
                  Edge AI & ML
                </button>
                <button 
                  className={`filter-btn ${projectFilter === 'fullstack' ? 'active' : ''}`}
                  onClick={() => setProjectFilter('fullstack')}
                >
                  Full Stack
                </button>
              </div>

              {/* Case Studies */}
              <div className="projects-list">
                {filteredProjects.map((proj) => (
                  <ProjectCard key={proj.id} project={proj} />
                ))}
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

          {/* SECTION 5: ACHIEVEMENTS */}
          <section id="achievements" className="section">
            <div className="container">
              <div className="section-header">
                <span className="section-tag">Track Record</span>
                <h2 className="section-title">Key Milestones & Achievements</h2>
                <p className="section-subtitle">Timeline highlighting verified academic and professional accomplishments.</p>
              </div>

              <AchievementsTimeline />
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
                    <div><strong>Conference:</strong> 2026 International Conference on Intelligent Systems and Machine Learning (ICISML)</div>
                    <div><strong>DOI:</strong> <a href="https://ieeexplore.ieee.org/document/11547687" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)', textDecoration: 'underline' }}>10.1109/ICISML.2026.11547687</a></div>
                    <div><strong>Acceptance Date:</strong> May 12, 2026</div>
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

          {/* SECTION 7: RECRUITER CTA */}
          <section className="section">
            <div className="container">
              <motion.div 
                className="cta-card glass-card"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="cta-title">Interested in building great software together?</h2>
                <p className="cta-desc" style={{ color: 'var(--text-secondary)' }}>
                  I'm actively seeking 2026 Software Engineer internship and full-time roles. Let's start a conversation about how my skills align with your engineering goals.
                </p>
                <div className="cta-buttons">
                  <a href="#contact" className="btn-primary">
                    <Mail size={16} />
                    Email Me
                  </a>
                  <a href="/resume.pdf" download className="btn-secondary">
                    <FileText size={16} />
                    Download Resume
                  </a>
                </div>
              </motion.div>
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
              <p className="footer-text">
                © {new Date().getFullYear()} Arshjot Singh. Built with Vite, React & Framer Motion. Dark luxury theme.
              </p>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
