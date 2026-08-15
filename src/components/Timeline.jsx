import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Star, Trophy, GraduationCap, CheckCircle } from 'lucide-react';

export function ResearchTimeline() {
  const [activeStep, setActiveStep] = useState(4); // default to final accepted step

  const steps = [
    {
      date: "June 2025",
      title: "Initiation & Literature Survey",
      desc: "Selected YOLOv5 model vulnerability analysis under adversarial attacks as the core research direction."
    },
    {
      date: "Aug - Oct 2025",
      title: "Modeling Attacks & Noise",
      desc: "Developed custom Gaussian noise and Fast Gradient Sign Method (FGSM) attack matrices using PyTorch."
    },
    {
      date: "Nov - Dec 2025",
      title: "Robustness Benchmarking",
      desc: "Evaluated detection degradation patterns across mAP, precision, and recall metrics on the KITTI dataset."
    },
    {
      date: "Jan 2026",
      title: "Draft Synthesis & Submission",
      desc: "Completed manuscript writing and submitted to peer review for international conference validation."
    },
    {
      date: "Feb 12-13, 2026",
      title: "Conference Publication",
      desc: "Published and presented at the 2026 International Conference on Intelligent Computing and Automation for Sustainable Solutions (ICASS)."
    }
  ];

  return (
    <div className="research-timeline">
      {steps.map((step, idx) => (
        <div
          key={idx}
          className={`research-timeline-item ${idx <= activeStep ? 'active' : ''}`}
          onClick={() => setActiveStep(idx)}
          style={{ cursor: 'pointer' }}
        >
          <div className="research-timeline-dot" />
          <div className="research-timeline-date">{step.date}</div>
          <h4 className="research-timeline-title" style={{ color: idx === activeStep ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
            {step.title}
          </h4>
          <p className="research-timeline-desc">
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

export function AchievementsGrid() {
  const achievements = [
    {
      date: "2026",
      title: "IEEE Published Researcher",
      desc: "Co-authored paper on adversarial robustness of YOLOv5 object detection, published at an international IEEE conference (ICASS).",
      icon: <BookOpen size={20} />
    },
    {
      date: "2026",
      title: "Amazon ML Summer School",
      desc: "Selected for advanced training in Deep Learning, GenAI, and Causal Inference by Amazon Scientists.",
      icon: <Award size={20} />
    },
    {
      date: "2026",
      title: "Flipkart GRiD 8.0 Semifinalist",
      desc: "Semifinalist in India's premier engineering challenges, building computer vision solutions.",
      icon: <Trophy size={20} />
    },
    {
      date: "2025",
      title: "Graphs Programming Camp",
      desc: "Successfully completed intensive camp solving 17 advanced graph problems by AlgoUniversity.",
      icon: <Trophy size={20} />
    },
    {
      date: "JEE Mains",
      title: "98 Percentile Standing",
      desc: "Secured top-tier standing among ~1.2 million national candidates in engineering admission test.",
      icon: <Star size={20} />
    },
    {
      date: "High School Board",
      title: "95/100 PCM Academic Score",
      desc: "Exemplary performance metrics in Physics, Chemistry, and Mathematics in Class 12 board examinations.",
      icon: <GraduationCap size={20} />
    }
  ];

  return (
    <div className="achievements-compact-grid">
      {achievements.map((item, idx) => (
        <motion.div
          key={idx}
          className="achievement-compact-card glass-card"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.05 }}
        >
          <div className="achievement-compact-header">
            <span className="achievement-compact-badge">{item.date}</span>
            <div className="achievement-compact-icon">
              {item.icon}
            </div>
          </div>
          <h3 className="achievement-compact-title">{item.title}</h3>
          <p className="achievement-compact-desc">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
