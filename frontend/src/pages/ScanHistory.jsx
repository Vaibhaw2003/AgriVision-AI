import { useMemo, useState } from 'react';
import { Search, Eye, Calendar, Bug, CheckCircle2, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import LeafImage from '../components/LeafImage.jsx';

const ROWS = [
  { id: 1, img: '/images/hist-1.jpg', date: '2025-01-26', time: '10:24 AM', crop: 'Tomato', farm: 'Mohan Farm', result: 'Early Blight', healthy: false, conf: 94.6 },
  { id: 2, img: '/images/hist-2.jpg', date: '2025-01-24', time: '04:12 PM', crop: 'Potato', farm: 'Green Valley', result: 'Healthy', healthy: true, conf: 98.1 },
  { id: 3, img: '/images/hist-3.jpg', date: '2025-01-20', time: '09:37 AM', crop: 'Tomato', farm: 'Mohan Farm', result: 'Leaf Mold', healthy: false, conf: 87.3 },
  { id: 4, img: '/images/hist-4.jpg', date: '2025-01-18', time: '11:05 AM', crop: 'Chilli', farm: 'River Side', result: 'Healthy', healthy: true, conf: 96.7 },
];

const fmt = (d, t) =>
  `${new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}, ${t}`;

export default function ScanHistory() {
  const navigate = useNavigate();
  const [farm, setFarm] = useState('All Farms');
  const [crop, setCrop] = useState('All Crops');
  const [res, setRes] = useState('All Results');
  const [date, setDate] = useState('');
  const [applied, setApplied] = useState({ farm: 'All Farms', crop: 'All Crops', res: 'All Results', date: '' });

  const rows = useMemo(
    () =>
      ROWS.filter(
        (r) =>
          (applied.farm === 'All Farms' || r.farm === applied.farm) &&
          (applied.crop === 'All Crops' || r.crop === applied.crop) &&
          (applied.res === 'All Results' ||
            (applied.res === 'Healthy' ? r.healthy : !r.healthy)) &&
          (!applied.date || r.date === applied.date)
      ),
    [applied]
  );

  return (
    <div className="shell">
      <Sidebar activePath="/history" />
      <main className="main">
        <Topbar title="Scan History" subtitle="View and compare your past crop scans." user={null} />

        <section className="card">
          <div className="filters">
            <select className="select" value={farm} onChange={(e) => setFarm(e.target.value)}>
              <option>All Farms</option><option>Mohan Farm</option><option>Green Valley</option><option>River Side</option>
            </select>
            <select className="select" value={crop} onChange={(e) => setCrop(e.target.value)}>
              <option>All Crops</option><option>Tomato</option><option>Potato</option><option>Chilli</option>
            </select>
            <select className="select" value={res} onChange={(e) => setRes(e.target.value)}>
              <option>All Results</option><option>Healthy</option><option>Diseased</option>
            </select>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Select date" />
            <button className="btn btn-primary btn-sm" onClick={() => setApplied({ farm, crop, res, date })}>
              <Search size={14} /> Search
            </button>
          </div>

          <table>
            <thead>
              <tr><th>#</th><th>Date &amp; Time</th><th>Crop</th><th>Image</th><th>Prediction</th><th>Confidence</th><th>Action</th></tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id}>
                  <td>{i + 1}</td>
                  <td>{fmt(r.date, r.time)}</td>
                  <td>{r.crop}</td>
                  <td><LeafImage src={r.img} /></td>
                  <td>
                    <span className={`pill ${r.healthy ? 'pill-green' : 'pill-red'}`}>
                      {r.healthy ? <CheckCircle2 size={12} /> : <Bug size={12} />} {r.result}
                    </span>
                  </td>
                  <td>{r.conf}%</td>
                  <td><button className="eye" aria-label={`View ${r.crop} scan`} onClick={() => navigate('/result', { state: { preview: r.img, crop: r.crop } })}><Eye size={18} /></button></td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: 28, color: 'var(--muted)' }}>No scans match these filters.</td></tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
