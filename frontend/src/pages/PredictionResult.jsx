import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, ScanLine, ShieldCheck, Bug, Pill, Images, Leaf, Check } from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import LeafImage from '../components/LeafImage.jsx';

// Static demo content. Replace with the real response from your prediction API.
const TABS = {
  Advisory: {
    icon: Leaf,
    items: [
      'Remove and destroy infected leaves.',
      'Ensure proper plant spacing and air circulation.',
      'Avoid overhead irrigation.',
      'Use recommended fungicides (e.g., Mancozeb or Chlorothalonil).',
    ],
  },
  Prevention: {
    icon: Bug,
    items: [
      'Rotate crops every season; avoid planting tomato or potato in the same plot.',
      'Use disease-free certified seeds and resistant varieties.',
      'Mulch around plants to limit soil splash.',
      'Clean tools and stakes between plantings.',
    ],
  },
  Treatment: {
    icon: Pill,
    items: [
      'Apply a protectant fungicide at the first sign of spots.',
      'Repeat sprays every 7–10 days during humid weather.',
      'Follow the dosage and waiting period on the product label.',
      'Consult a local agriculture officer for severe infestations.',
    ],
  },
  'Similar Scans': {
    icon: Images,
    items: [
      'Tomato – Early Blight (20 Jan 2025, 87.3%)',
      'Tomato – Leaf Mold (10 Dec 2024, 82.1%)',
      'Potato – Early Blight (02 Nov 2024, 90.4%)',
    ],
  },
};

export default function PredictionResult() {
  const { state } = useLocation();
  const [tab, setTab] = useState('Advisory');
  const crop = state?.crop ?? 'Tomato';
  const saveReport = () => {
    const report = [
      'AgriVision AI - Crop Analysis Report',
      '',
      `Crop: ${crop}`,
      'Prediction: Tomato - Early Blight',
      'Confidence: 94.6%',
      '',
      ...TABS.Advisory.items.map((item) => `- ${item}`),
      '',
      'Preliminary assessment only. Verify with an agricultural expert.',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([report], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'agrivision-crop-report.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="shell">
      <Sidebar activePath="/result" />
      <main className="main">
        <Topbar title="Prediction Result" user={null}>
          <div className="actions">
            <button className="btn btn-outline btn-sm" onClick={saveReport}><Download size={14} /> Save Report</button>
            <Link to="/scan" className="btn btn-primary btn-sm"><ScanLine size={14} /> Scan Another</Link>
          </div>
        </Topbar>

        <section className="card">
          <div className="result-top">
            <LeafImage src={state?.preview ?? '/images/leaf-large.jpg'} />
            <div>
              <span className="pill pill-red"><Bug size={13} /> Disease Detected</span>
              <h2>{crop} – Early Blight</h2>
              <div className="score">Confidence Score: <b>94.6%</b></div>
              <p style={{ marginTop: 12, color: 'var(--muted)', fontSize: 14, lineHeight: 1.5 }}>
                Early Blight is a common fungal disease that affects tomato leaves, causing brown spots with concentric rings.
              </p>
            </div>
          </div>

          <div className="tabs" role="tablist">
            {Object.entries(TABS).map(([name, { icon: Icon }]) => (
              <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'active' : ''} onClick={() => setTab(name)}>
                <Icon size={15} /> {name}
              </button>
            ))}
          </div>
          <div className="tab-body">
            <ul>{TABS[tab].items.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="shield"><ShieldCheck size={64} strokeWidth={1.5} /></div>
          </div>
        </section>
      </main>
    </div>
  );
}
