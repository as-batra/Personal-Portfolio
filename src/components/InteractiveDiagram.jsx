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
    },
    shell: {
      input: {
        title: "Terminal Input Parser",
        desc: "Reads user command-line queries and splits them into clean tokenized arguments for execution."
      },
      proc: {
        title: "Process Forking (fork)",
        desc: "Creates a concurrent child process space, keeping the parent shell isolated and active."
      },
      exec: {
        title: "Program Loader (execvp)",
        desc: "Overwrites child process space with the target binary execution image."
      },
      pipe: {
        title: "I/O Redirection (pipe & dup2)",
        desc: "Rewires standard input/output channels to connect commands together or write output to files."
      }
    },
    mobile: {
      expo: {
        title: "Expo App Client",
        desc: "Cross-platform mobile application interface compiled for iOS and Android deployment."
      },
      filter: {
        title: "Filtering & Sorting",
        desc: "In-memory query optimization sorting venue costs and filtering by sport categories."
      },
      flatlist: {
        title: "FlatList Renderer",
        desc: "Reuses cell components dynamically to render massive lists smoothly without memory overhead."
      },
      book: {
        title: "Booking Controller",
        desc: "Triggers confirmation dialogues and simulates reservation bookings on local state."
      }
    },
    music: {
      frontend: {
        title: "HTML/CSS/JS Client",
        desc: "Lightweight frontend player featuring dynamic album selectors and smooth playback controls."
      },
      express: {
        title: "Express Backend Server",
        desc: "A Node.js server managing routes, album playlists, and streaming audio files."
      },
      storage: {
        title: "Dynamic Asset Server",
        desc: "Hosts audio tracks and assets, delivering streaming responses to browser clients."
      }
    },
    todo: {
      react: {
        title: "Vite React Client",
        desc: "Highly responsive SPA built with React functional components and state hooks."
      },
      tailwind: {
        title: "Tailwind Styling",
        desc: "Utility-first CSS frameworks defining dynamic dark modes and responsive mobile cards."
      },
      storage: {
        title: "LocalStorage Pipeline",
        desc: "Serializes and persists tasks locally in the browser to maintain state across page reloads."
      }
    },
    cleaning: {
      html: {
        title: "Semantic HTML5 Layout",
        desc: "Designed with standard layout structures (header, section, footer) for optimal search engine accessibility and indexing."
      },
      css: {
        title: "Responsive Flexbox & Grid",
        desc: "Custom vanilla CSS3 layout rendering perfectly across desktop screens and mobile viewports."
      },
      form: {
        title: "Customer Lead Cards",
        desc: "Interactive forms to collect user inquiries, driving direct sales and lead generation."
      }
    }
  };

  const currentNodes = nodesInfo[type] || {};

  const handleNodeClick = (nodeKey) => {
    setActiveNode(activeNode === nodeKey ? null : nodeKey);
  };

  const renderSvg = () => {
    switch (type) {
      case 'fpga':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="blueCyan" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0070f3" />
                <stop offset="100%" stopColor="#00df89" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('camera')}>
              <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="65" y="115" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Drone Camera</text>
              {activeNode === 'camera' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="110" y1="110" x2="140" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('onnx')}>
              <rect x="140" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="185" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">ONNX Engine</text>
              <text x="185" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">INT8 Quantized</text>
              {activeNode === 'onnx' && <rect x="140" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="230" y1="110" x2="260" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('yolo')}>
              <rect x="260" y="80" width="100" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="310" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">FPGA YOLOv8</text>
              <text x="310" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Hardware Accel</text>
              {activeNode === 'yolo' && <rect x="260" y="80" width="100" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <line x1="360" y1="110" x2="390" y2="110" stroke="url(#blueCyan)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('results')}>
              <rect x="390" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="435" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">3-4 FPS Output</text>
              <text x="435" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">87% Accuracy</text>
              {activeNode === 'results' && <rect x="390" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
          </svg>
        );
      case 'shell':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="purplePink" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7928CA" />
                <stop offset="100%" stopColor="#FF0080" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('input')}>
              <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="65" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">CLI Parser</text>
              <text x="65" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Args Splitter</text>
              {activeNode === 'input' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#7928CA" strokeWidth="2" />}
            </g>
            <line x1="110" y1="110" x2="140" y2="110" stroke="url(#purplePink)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('proc')}>
              <rect x="140" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="185" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Fork Syscall</text>
              <text x="185" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Child Process</text>
              {activeNode === 'proc' && <rect x="140" y="80" width="90" height="60" rx="8" fill="none" stroke="#7928CA" strokeWidth="2" />}
            </g>
            <line x1="230" y1="110" x2="260" y2="110" stroke="url(#purplePink)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('exec')}>
              <rect x="260" y="80" width="90" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="305" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">execvp()</text>
              <text x="305" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Binary Load</text>
              {activeNode === 'exec' && <rect x="260" y="80" width="90" height="60" rx="8" fill="none" stroke="#FF0080" strokeWidth="2" />}
            </g>
            <line x1="350" y1="110" x2="380" y2="110" stroke="url(#purplePink)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('pipe')}>
              <rect x="380" y="80" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="430" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">dup2() & pipe()</text>
              <text x="430" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">I/O Redirect</text>
              {activeNode === 'pipe' && <rect x="380" y="80" width="100" height="60" rx="8" fill="none" stroke="#7928CA" strokeWidth="2" />}
            </g>
          </svg>
        );
      case 'mobile':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="yellowRed" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F5A623" />
                <stop offset="100%" stopColor="#FF0080" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('expo')}>
              <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="65" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Expo App</text>
              <text x="65" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">React Native</text>
              {activeNode === 'expo' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#F5A623" strokeWidth="2" />}
            </g>
            <line x1="110" y1="110" x2="140" y2="110" stroke="url(#yellowRed)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('filter')}>
              <rect x="140" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="185" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Filter Engine</text>
              <text x="185" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Sport Filters</text>
              {activeNode === 'filter' && <rect x="140" y="80" width="90" height="60" rx="8" fill="none" stroke="#F5A623" strokeWidth="2" />}
            </g>
            <line x1="230" y1="110" x2="260" y2="110" stroke="url(#yellowRed)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('flatlist')}>
              <rect x="260" y="80" width="100" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="310" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">FlatList</text>
              <text x="310" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Cell Recycle</text>
              {activeNode === 'flatlist' && <rect x="260" y="80" width="100" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <line x1="360" y1="110" x2="390" y2="110" stroke="url(#yellowRed)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('book')}>
              <rect x="390" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="435" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Book Controller</text>
              <text x="435" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">State Alert</text>
              {activeNode === 'book' && <rect x="390" y="80" width="90" height="60" rx="8" fill="none" stroke="#F5A623" strokeWidth="2" />}
            </g>
          </svg>
        );
      case 'music':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="greenBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00df89" />
                <stop offset="100%" stopColor="#0070f3" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('frontend')}>
              <rect x="40" y="80" width="110" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="95" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">HTML/JS UI</text>
              <text x="95" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Audio Controls</text>
              {activeNode === 'frontend' && <rect x="40" y="80" width="110" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="150" y1="110" x2="200" y2="110" stroke="url(#greenBlue)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('express')}>
              <rect x="200" y="80" width="110" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="255" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">Express Server</text>
              <text x="255" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Audio Routing</text>
              {activeNode === 'express' && <rect x="200" y="80" width="110" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <line x1="310" y1="110" x2="360" y2="110" stroke="url(#greenBlue)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('storage')}>
              <rect x="360" y="80" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="410" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Asset Storage</text>
              <text x="410" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Audio Streams</text>
              {activeNode === 'storage' && <rect x="360" y="80" width="100" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
          </svg>
        );
      case 'todo':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="cyanBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00df89" />
                <stop offset="100%" stopColor="#0070f3" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('react')}>
              <rect x="40" y="80" width="110" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="95" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">React Client</text>
              <text x="95" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Vite Dev Engine</text>
              {activeNode === 'react' && <rect x="40" y="80" width="110" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="150" y1="110" x2="200" y2="110" stroke="url(#cyanBlueGrad)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('tailwind')}>
              <rect x="200" y="80" width="110" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="255" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">Tailwind CSS</text>
              <text x="255" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Utility Styles</text>
              {activeNode === 'tailwind' && <rect x="200" y="80" width="110" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <line x1="310" y1="110" x2="360" y2="110" stroke="url(#cyanBlueGrad)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('storage')}>
              <rect x="360" y="80" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="410" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">LocalStorage</text>
              <text x="410" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">State Sync</text>
              {activeNode === 'storage' && <rect x="360" y="80" width="100" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
          </svg>
        );
      default: // hirehub
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="cyanBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00df89" />
                <stop offset="100%" stopColor="#0070f3" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('client')}>
              <rect x="20" y="80" width="90" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="65" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">React Client</text>
              <text x="65" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Frontend SPA</text>
              {activeNode === 'client' && <rect x="20" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="110" y1="110" x2="150" y2="110" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('auth')}>
              <rect x="150" y="40" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="200" y="70" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">JWT Middleware</text>
              <text x="200" y="85" fill="#00df89" fontSize="9" textAnchor="middle">Auth Gateway</text>
              {activeNode === 'auth' && <rect x="150" y="40" width="100" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <g className="diagram-node" onClick={() => handleNodeClick('cloudinary')}>
              <rect x="150" y="130" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="200" y="160" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Cloudinary CDN</text>
              <text x="200" y="175" fill="#a0aec0" fontSize="9" textAnchor="middle">Resume Uploads</text>
              {activeNode === 'cloudinary' && <rect x="150" y="130" width="100" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="250" y1="70" x2="310" y2="100" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />
            <line x1="250" y1="160" x2="310" y2="120" stroke="url(#cyanBlue)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('db')}>
              <rect x="310" y="80" width="90" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="355" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">MongoDB</text>
              <text x="355" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">NoSQL DB</text>
              {activeNode === 'db' && <rect x="310" y="80" width="90" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
          </svg>
        );
      case 'cleaning':
        return (
          <svg viewBox="0 0 500 240" className="diagram-svg">
            <defs>
              <linearGradient id="blueGreenGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0070f3" />
                <stop offset="100%" stopColor="#00df89" />
              </linearGradient>
            </defs>
            <g className="diagram-node" onClick={() => handleNodeClick('html')}>
              <rect x="40" y="80" width="110" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="95" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Semantic HTML5</text>
              <text x="95" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">SEO Structure</text>
              {activeNode === 'html' && <rect x="40" y="80" width="110" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
            <line x1="150" y1="110" x2="200" y2="110" stroke="url(#blueGreenGrad)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('css')}>
              <rect x="200" y="80" width="110" height="60" rx="8" fill="rgba(0, 112, 243, 0.1)" stroke="var(--accent-blue)" strokeWidth="1.5" />
              <text x="255" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="700">Vanilla CSS3</text>
              <text x="255" y="125" fill="#00df89" fontSize="9" textAnchor="middle" fontWeight="600">Responsive Grid</text>
              {activeNode === 'css' && <rect x="200" y="80" width="110" height="60" rx="8" fill="none" stroke="#00df89" strokeWidth="2" />}
            </g>
            <line x1="310" y1="110" x2="360" y2="110" stroke="url(#blueGreenGrad)" strokeWidth="2" className="diagram-arrow" />
            <g className="diagram-node" onClick={() => handleNodeClick('form')}>
              <rect x="360" y="80" width="100" height="60" rx="8" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1.5" />
              <text x="410" y="110" fill="#fff" fontSize="11" textAnchor="middle" fontWeight="600">Lead Capture</text>
              <text x="410" y="125" fill="#a0aec0" fontSize="9" textAnchor="middle">Static Inquiry</text>
              {activeNode === 'form' && <rect x="360" y="80" width="100" height="60" rx="8" fill="none" stroke="#0070f3" strokeWidth="2" />}
            </g>
          </svg>
        );
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {renderSvg()}

      <div className="w-full text-center mt-2">
        <p className="text-xs text-muted-foreground select-none" style={{ color: 'var(--text-muted)' }}>
          💡 Click nodes to view architectural details
        </p>
      </div>

      <AnimatePresence mode="wait">
        {activeNode && currentNodes[activeNode] && (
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
