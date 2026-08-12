import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ value, duration = 1.5, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(value, 10);
    if (isNaN(end)) {
      setCount(value);
      return;
    }

    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    let timer = setInterval(() => {
      start += Math.ceil(end / 40); // increment steps
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Statistics() {
  const stats = [
    { value: "250", suffix: "+", label: "DSA Problems Solved" },
    { value: "1", suffix: "", isText: true, textVal: "IEEE", label: "Published Researcher" },
    { value: "2026", suffix: "", isText: true, textVal: "Amazon ML", label: "Summer School" },
    { value: "8.0", suffix: "", isText: true, textVal: "Flipkart GRiD", label: "Semifinalist" },
    { value: "NITJ", suffix: "", isText: true, textVal: "NIT", label: "Jalandhar" }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
        >
          <div className="stat-value">
            {stat.isText ? (
              <span>{stat.textVal}</span>
            ) : (
              <Counter value={stat.value} suffix={stat.suffix} />
            )}
          </div>
          <div className="stat-label">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
