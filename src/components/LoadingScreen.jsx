import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    const duration = 1000; // 1 second load progress
    const intervalTime = 16; // ~60fps updates
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      currentProgress += step;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(timer);

        // Wait brief delay at 100% then trigger fade-out transition
        const doneTimer = setTimeout(() => {
          setIsDone(true);
          // Wait for CSS transition (500ms) to complete before finishing
          const finishTimer = setTimeout(() => {
            onFinish();
          }, 500);
        }, 150);
      } else {
        setProgress(currentProgress);
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
    };
  }, [onFinish]);

  return (
    <div className={`loader-container ${isDone ? 'fade-out' : ''}`}>
      {/* Animated Tech/AI Icon */}
      <motion.div
        className="loader-logo"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="loadGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0052d4" />
              <stop offset="100%" stopColor="#0070f3" />
            </linearGradient>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="url(#loadGlow)"
            strokeWidth="3"
            strokeDasharray="251"
            strokeDashoffset={251 - (251 * progress) / 100}
            style={{ transition: 'stroke-dashoffset 0.05s linear' }}
          />
          <path
            d="M 38 45 L 50 58 L 62 45"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* Progress Counters */}
      <motion.h2
        style={{ 
          fontFamily: 'var(--font-mono)', 
          fontSize: '2.5rem', 
          fontWeight: 800, 
          marginBottom: '1rem', 
          color: '#fff' 
        }}
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {Math.round(progress)}%
      </motion.h2>

      {/* Loader bar */}
      <div className="loader-bar-bg">
        <div
          className="loader-bar-fill"
          style={{ width: `${progress}%`, transition: 'width 0.05s linear' }}
        />
      </div>

      <p style={{ marginTop: '1.25rem', fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        Initializing Portfolio
      </p>
    </div>
  );
}
