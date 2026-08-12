import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InteractiveDiagram({ type }) {
  const [activeNode, setActiveNode] = useState(null);

  // Architecture descriptions when user clicks a node
  const nodesInfo = {
    fpga: {
      camera: {
        title: "Camera & Video Input",
        desc: "Captures 1080p real-time drone aerial streams. Operates at high refresh rates to minimize motion blur before frame inference."
      },
      onnx: {
        title: "ONNX Runtime & Quantization",
        desc: "Converts PyTorch weights to ONNX. Applies INT8 quantization, reducing the model weight size by 75% for ultra-low latency execution."
      },
      yolo: {
        title: "YOLOv8 Co-Processor Core",
        desc: "Custom FPGA IP block accelerating bounding box calculations. Executes spatial convolutions in parallel channels."
      },
      results: {
        title: "Edge Output Real-time Inference",
        desc: "Delivers detection coordinates at 3–4 FPS directly on-device. Draws boundaries around human elements with an 87% accuracy rate."
      }
    },
    hirehub: {
      client: {
        title: "React Frontend Client",
        desc: "Stunning SPA styled with Vanilla CSS. Uses context states for JWT, uploads resumes using multipart streams, and communicates via REST APIs."
      },
      auth: {
        title: "JWT & Security Middleware",
        desc: "Intercepts incoming requests, decodes bearer tokens, and maps roles (recruiter/student) before controller entry."
      },
      cloudinary: {
        title: "Cloudinary CDN Pipeline",
        desc: "Direct-to-cloud secure uploads of PDF resumes, generating optimized cacheable content URLs."
      },
      db: {
        title: "MongoDB Database Structure",
        desc: "NoSQL document collections with indexed schemas for search optimization, keeping profile queries under 45ms."
      }
    }
  };

  const currentNodes = nodesInfo[type];

  const handleNodeClick = (nodeKey) => {
    setActiveNode(activeNode === nodeKey ? null : nodeKey);
  };

  if (type === 'fpga') {
    return (
      <div className="w-full flex flex-col items-center">
        <svg viewBox="0 0 500 240" className="diagram-svg">
          {/* Gradients */}
          <defs>
            <linearGradient id="blueCyan" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0070f3" />
              <stop offset="100%" stopColor="#00df89" />
            </linearGradient>
          </defs>

          {/* Node 1: Camera */}
          <g className="diagram-node" onClick={() => handleNodeClick('camera')}>
            <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
            <text x="65" y="115" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Drone Camera</text>
            {activeNode === 'camera' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
          </g>

          {/* Connection 1 */}
          <line x1="110" y1="110" x2="140" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />

          {/* Node 2: ONNX Runtime */}
          <g className="diagram-node" onClick={() => handleNodeClick('onnx')}>
            <rect x="140" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
            <text x="185" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">ONNX Engine</text>
            <text x="185" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">INT8 Quantized</text>
            {activeNode === 'onnx' && <rect x="140" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
          </g>

          {/* Connection 2 */}
          <line x1="230" y1="110" x2="260" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />

          {/* Node 3: FPGA YOLOv8 */}
          <g className="diagram-node" onClick={() => handleNodeClick('yolo')}>
            <rect x="260" y="80" width="100" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
            <text x="310" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">FPGA YOLOv8</text>
            <text x="310" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Hardware Accel</text>
            {activeNode === 'yolo' && <rect x="260" y="80" width="100" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
          </g>

          {/* Connection 3 */}
          <line x1="360" y1="110" x2="390" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />

          {/* Node 4: Results */}
          <g className="diagram-node" onClick={() => handleNodeClick('results')}>
            <rect x="390" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
            <text x="435" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">3-4 FPS Output</text>
            <text x="435" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">87% Accuracy</text>
            {activeNode === 'results' && <rect x="390" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
          </g>
        </svg>

        <div className="w-full text-center mt-2">
          <p className="text-xs text-muted-foreground select-none" style={{ color: 'var(--text-muted)' }}>
            💡 Click nodes to view architectural details
          </p>
        </div>

        <AnimatePresence mode="wait">
          {activeNode && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              style={{
                marginTop: '1.5rem',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-glass)',
                padding: '1rem',
                borderRadius: '8px',
                width: '100%',
                textAlign: 'left'
              }}
            >
              <h4 style={{ color: 'var(--accent-blue)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                {currentNodes[activeNode].title}
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {currentNodes[activeNode].desc}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <svg viewBox="0 0 500 240" className="diagram-svg">
        <defs>
          <linearGradient id="cyanBlue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00df89" />
            <stop offset="100%" stopColor="#0070f3" />
          </linearGradient>
        </defs>

        {/* Node 1: React client */}
        <g className="diagram-node" onClick={() => handleNodeClick('client')}>
          <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
          <text x="65" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">React Client</text>
          <text x="65" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Frontend SPA</text>
          {activeNode === 'client' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
        </g>

        {/* Connection 1 */}
        <line x1="110" y1="110" x2="150" y2="110" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />

        {/* Node 2: JWT middleware */}
        <g className="diagram-node" onClick={() => handleNodeClick('auth')}>
          <rect x="150" y="40" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
          <text x="200" y="70" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">JWT Middleware</text>
          <text x="200" y="85" fill="#00df89" fontSize="9" textAnchor="middle">Auth Gateway</text>
          {activeNode === 'auth' && <rect x="150" y="40" width="100" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
        </g>

        {/* Node 3: Cloudinary */}
        <g className="diagram-node" onClick={() => handleNodeClick('cloudinary')}>
          <rect x="150" y="130" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
          <text x="200" y="160" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Cloudinary CDN</text>
          <text x="200" y="175" fill="#a0aec0" fontSize="9" textAnchor="middle">Resume Uploads</text>
          {activeNode === 'cloudinary' && <rect x="150" y="130" width="100" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
        </g>

        {/* Diagonal arrows to Express API Router */}
        <line x1="250" y1="70" x2="310" y2="100" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />
        <line x1="250" y1="160" x2="310" y2="120" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />

        {/* Node 4: DB */}
        <g className="diagram-node" onClick={() => handleNodeClick('db')}>
          <rect x="310" y="80" width="90" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
          <text x="355" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">MongoDB</text>
          <text x="355" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">NoSQL DB</text>
          {activeNode === 'db' && <rect x="310" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
        </g>
      </svg>

      <div className="w-full text-center mt-2">
        <p className="text-xs text-muted-foreground select-none" style={{ color: 'var(--text-muted)' }}>
          💡 Click nodes to view architectural details
        </p>
      </div>

      <AnimatePresence mode="wait">
        {activeNode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            style={{
              marginTop: '1.5rem',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-glass)',
              padding: '1rem',
              borderRadius: '8px',
              width: '100%',
              textAlign: 'left'
            }}
          >
            <h4 style={{ color: 'var(--accent-blue)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.25rem' }}>
              {currentNodes[activeNode].title}
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {currentNodes[activeNode].desc}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
