import { useState } from 'react';
import { motion } from 'framer-motion';
import InteractiveDiagram from './InteractiveDiagram';
import { ExternalLink } from 'lucide-react';
import { Github } from './CustomIcons';

export default function ProjectCard({ project }) {
  const [activeTab, setActiveTab] = useState('problem'); // problem, solution, architecture, results

  const tabs = [
    { id: 'problem', label: 'Problem' },
    { id: 'solution', label: 'Solution' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'results', label: 'Results' }
  ];

  return (
    <motion.div
      className="project-case-study"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      {/* Visual / Architecture Panel */}
      <div className="project-preview glass-card">
        {activeTab === 'architecture' ? (
          <InteractiveDiagram type={project.diagramType} />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-4">
            <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {activeTab === 'problem' && (
                <div style={{ textAlign: 'left' }}>
                  <span style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>The Challenge</span>
                  <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {project.tabContent.problem}
                  </p>
                </div>
              )}
              {activeTab === 'solution' && (
                <div style={{ textAlign: 'left' }}>
                  <span style={{ color: '#00df89', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>The Engineering</span>
                  <p style={{ color: 'var(--text-primary)', fontSize: '1.05rem', lineHeight: '1.6' }}>
                    {project.tabContent.solution}
                  </p>
                </div>
              )}
              {activeTab === 'results' && (
                <div style={{ width: '100%' }}>
                  <div className="project-metrics">
                    {project.metrics.map((m, idx) => (
                      <div className="metric-box" key={idx}>
                        <div className="metric-box-val">{m.val}</div>
                        <div className="metric-box-lbl">{m.lbl}</div>
                      </div>
                    ))}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'left', lineHeight: '1.5' }}>
                    {project.tabContent.results}
                  </p>
                </div>
              )}
            </div>
            {/* Interactive hint */}
            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Active tab: <strong style={{ color: 'var(--text-primary)', textTransform: 'uppercase' }}>{activeTab}</strong>
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Click other tabs on the right to navigate
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Info / Description Panel */}
      <div style={{ textAlign: 'left' }}>
        <div className="project-badge-list">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="project-badge">{tag}</span>
          ))}
        </div>

        <h3 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          {project.title}
        </h3>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2rem', lineHeight: '1.6' }}>
          {project.description}
        </p>

        {/* Tab Selection */}
        <div className="project-tab-container">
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

        {/* External Links */}
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={18} />
              Source Code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <ExternalLink size={18} />
              Interactive Preview
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
