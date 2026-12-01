import { Link } from 'react-router-dom';
import {
  Leaf, Camera, AlertTriangle, CheckCircle2, ArrowRight, MapPin, Droplets, CloudRain,
  Gauge, Sun, Plus,
} from 'lucide-react';
import Sidebar from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import LeafImage from '../components/LeafImage.jsx';
import { LineChart } from '../components/Charts.jsx';

const stats = [
  { label: 'My Farms', value: 3, icon: Leaf, tone: 'green' },
  { label: 'Total Scans', value: 24, icon: Camera, tone: 'blue' },
  { label: 'Diseases Detected', value: 7, icon: AlertTriangle, tone: 'red' },
  { label: 'Healthy Scans', value: 17, icon: CheckCircle2, tone: 'green' },
];

export default function Dashboard() {
  return (
    <div className="shell">
      <Sidebar activePath="/dashboard" />
      <main className="main">
        <Topbar title="Dashboard" subtitle="Welcome back, Ramesh!" />

        <section className="stats">
          {stats.map(({ label, value, icon: Icon, tone }) => (
            <div className="card stat" key={label}>
              <div className={`stat-icon ${tone}`}><Icon size={26} /></div>
              <div><small>{label}</small><strong>{value}</strong></div>
            </div>
          ))}
        </section>

        <section className="grid-2">
          <div className="card">
            <div className="card-head">
              <h3>Recent Scan</h3>
              <Link to="/history" className="link">View All <ArrowRight size={12} /></Link>
            </div>
            <div className="recent">
              <LeafImage src="/images/leaf-recent.jpg" />
              <div>
                <h4>Tomato – Early Blight</h4>
                <span className="pill pill-red">Disease Detected</span>
                <p>Confidence: <b>94.6%</b></p>
                <small>2 hours ago</small>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3>Weather &amp; Crop Risk</h3></div>
            <div className="weather">
              <div className="loc"><MapPin size={12} /> Pune, Maharashtra</div>
              <div>
                <div className="temp"><Sun size={34} color="#f5b301" /> 28°C</div>
                <small style={{ color: 'var(--muted)', fontSize: 12 }}>Partly Cloudy</small>
              </div>
              <div>
                <div className="wrow"><span><Droplets size={13} /> Humidity</span><b>72%</b></div>
                <div className="wrow"><span><CloudRain size={13} /> Rainfall</span><b>0 mm</b></div>
                <div className="wrow"><span><Gauge size={13} /> Crop Risk</span><span className="pill pill-amber">Moderate</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid-2b">
          <div className="card">
            <div className="card-head"><h3>Crop Health Overview</h3></div>
            <div className="legend">
              <span><i style={{ background: '#2fa44f' }} />Healthy</span>
              <span><i style={{ background: '#e5483f' }} />Disease</span>
            </div>
            <LineChart
              labels={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
              series={[
                { name: 'Healthy', color: '#2fa44f', data: [14, 7, 10, 12, 15, 10] },
                { name: 'Disease', color: '#e5483f', data: [5, 3, 5, 4, 3.5, 3.5] },
              ]}
            />
          </div>

          <div className="card">
            <div className="card-head"><h3>Quick Actions</h3></div>
            <div className="quick">
              <Link to="/scan" className="btn btn-primary btn-block"><Camera size={16} /> Scan a Crop Now</Link>
              <button className="btn btn-ghost btn-block"><Plus size={16} /> Add New Farm</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
