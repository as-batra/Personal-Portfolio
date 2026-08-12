import { motion } from 'framer-motion';
import { Terminal, Code, Cpu, Database, Cpu as CoreIcon, Settings, Compass } from 'lucide-react';

export default function TechStack() {
  const categories = [
    {
      title: "AI / ML",
      icon: <Cpu size={18} />,
      items: ["YOLO", "ONNX", "TensorFlow", "Computer Vision"]
    },
    {
      title: "Languages",
      icon: <Terminal size={18} />,
      items: ["C++", "Python", "JavaScript"]
    },
    {
      title: "Backend",
      icon: <Compass size={18} />,
      items: ["Node.js", "Express.js"]
    },
    {
      title: "Frontend",
      icon: <Code size={18} />,
      items: ["React", "HTML & CSS", "Tailwind CSS"]
    },
    {
      title: "Databases",
      icon: <Database size={18} />,
      items: ["MongoDB", "PostgreSQL"]
    },
    {
      title: "Core CS",
      icon: <CoreIcon size={18} />,
      items: ["DSA", "DBMS", "Operating Systems", "OOP"]
    },
    {
      title: "Tools & Deployments",
      icon: <Settings size={18} />,
      items: ["GitHub", "Postman", "Vercel", "Render"]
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
            gridColumn: i === 6 ? 'span 3 / span 3' : 'auto' // tools card spans across 3 columns at full screen
          }}
        >
          <h3 className="tech-group-title">
            <span style={{ color: 'var(--accent-blue)', display: 'flex', alignItems: 'center' }}>
              {cat.icon}
            </span>
            {cat.title}
          </h3>
          <div className="tech-items-list">
            {cat.items.map((item, idx) => (
              <div key={idx} className="tech-item">
                <span className="tech-item-name">{item}</span>
                <span className="tech-item-dot" />
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
