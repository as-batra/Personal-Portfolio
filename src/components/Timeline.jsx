import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Star, Trophy, GraduationCap, CheckCircle } from 'lucide-react';

export function ResearchTimeline() {
  const [activeStep, setActiveStep] = useState(4); // default to final accepted step

  const steps = [
    {
      date: "Fall 2025",
      title: "Literature Survey & Focus Selection",
      desc: "Analyzed vulnerabilities of convolutional neural networks, choosing YOLOv5 as the target due to its widespread implementation."
    },
    {
      date: "Winter 2025",
      title: "Adversarial & Noise Attack Modeling",
      desc: "Formulated custom Gaussian noise functions and FGSM attack vectors using PyTorch to systematically pollute test frames."
    },
    {
      date: "Spring 2026",
      title: "Robustness Benchmarking & Stress Tests",
      desc: "Ran robust datasets through model pipelines under heavy noise, mapping structural degradation curves in mean Average Precision (mAP)."
    },
    {
      date: "Early Summer 2026",
      title: "Draft Synthesis & IEEE Submission",
      desc: "Synthesized raw analytical parameters into scientific formatting, finalizing review drafts for peer validation."
    },
    {
      date: "Late Summer 2026",
      title: "Acceptance & Publication Listing",
      desc: "Official acceptance of paper into conference proceedings after extensive peer validation."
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

export function AchievementsTimeline() {
  const achievements = [
    {
      date: "2026",
      title: "IEEE Published Author",
      desc: "Co-authored paper on adversarial robustness of YOLOv5 object detection, accepted at an international IEEE conference.",
      icon: <BookOpen size={14} />
    },
    {
      date: "2026",
      title: "Amazon ML Summer School Participant",
      desc: "Selected for this highly competitive program, offering advanced training in Deep Learning, Generative AI, Reinforcement Learning, and Causal Inference by Amazon Scientists.",
      icon: <Award size={14} />
    },
    {
      date: "2026",
      title: "Flipkart GRiD 8.0 Semifinalist",
      desc: "Placed in the semifinal cohorts of Flipkart GRiD 8.0, one of India's premier engineering challenges focusing on robotics and computer vision models.",
      icon: <Trophy size={14} />
    },
    {
      date: "2025",
      title: "Graphs Programming Camp by AlgoUniversity",
      desc: "Successfully completed camp solving 17 advanced graph problems and strengthening graph theory problem-solving skills.",
      icon: <Trophy size={14} />
    },
    {
      date: "JEE Mains",
      title: "98 Percentile Standing",
      desc: "Secured among ~1.2 million students in the Govt. of India exam, demonstrating strong quantitative and problem-solving aptitude.",
      icon: <Star size={14} />
    },
    {
      date: "High School Board",
      title: "95/100 PCM Academic Score",
      desc: "Exemplary performance metrics in Physics, Chemistry, and Mathematics in Class 12 board examinations.",
      icon: <GraduationCap size={14} />
    }
  ];

  return (
    <div className="achievements-timeline">
      {achievements.map((item, idx) => (
        <motion.div
          key={idx}
          className="achievement-milestone"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
        >
          <div className="achievement-icon">
            {item.icon}
          </div>
          <div className="achievement-card glass-card">
            <div className="achievement-date">{item.date}</div>
            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-desc">{item.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
