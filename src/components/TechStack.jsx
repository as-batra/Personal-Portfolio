import { motion } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Cpu as CoreIcon, Settings, Compass } from 'lucide-react';

export default function TechStack() {
  const categories = [
    {
      title: "AI / ML & Edge",
      icon: <Cpu size={18} />,
      items: ["YOLOv8n", "ONNX Runtime", "Edge AI", "Computer Vision", "Model Quantization"]
    },
    {
      title: "Languages",
      icon: <Terminal size={18} />,
      items: ["C (Systems)", "C++", "Python", "JavaScript", "HTML5 & CSS3"]
    },
    {
      title: "Backend & Systems",
      icon: <Compass size={18} />,
      items: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "POSIX Syscalls"]
    },
    {
      title: "Frontend & Mobile",
      icon: <Code size={18} />,
      items: ["React.js", "React Native", "Expo Go", "Redux Toolkit", "Tailwind CSS"]
    },
    {
      title: "Databases & CDNs",
      icon: <Database size={18} />,
      items: ["MongoDB", "Database Indexing", "Cloudinary CDN", "LocalStorage"]
    },
    {
      title: "Core CS Fundamentals",
      icon: <CoreIcon size={18} />,
      items: ["Data Structures & Algorithms (300+ solved)", "Operating Systems", "Computer Architecture", "Object-Oriented Programming (OOP)"]
    },
    {
      title: "Hardware & Cloud Deployments",
      icon: <Settings size={18} />,
      items: ["PYNQ-Z2 FPGA", "GitHub / Git", "Vercel", "Render CDN", "Lighthouse Performance"]
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <motion.div
      className="tech-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      {categories.map((cat, i) => (
        <motion.div
          key={i}
          className="tech-group-card glass-card"
          variants={cardVariants}
          style={{
            gridColumn: i === 6 ? 'span 3 / span 3' : 'auto'
          }}
        >
          <h3 className="tech-group-title">
            <span style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center' }}>
              {cat.icon}
            </span>
            {cat.title}
          </h3>
          <div className="tech-tags-flex" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
            {cat.items.map((item, idx) => (
              <span key={idx} className="tech-tag-badge">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
