import { Users, Leaf, Camera, AlertTriangle } from 'lucide-react';
import Sidebar, { adminNav } from '../components/Sidebar.jsx';
import Topbar from '../components/Topbar.jsx';
import { Donut, BarChart } from '../components/Charts.jsx';

const stats = [
  { label: 'Total Users', value: 152, icon: Users, tone: 'blue' },
  { label: 'Total Farms', value: 208, icon: Leaf, tone: 'green' },
  { label: 'Total Scans', value: 1347, icon: Camera, tone: 'blue' },
  { label: 'Diseases Detected', value: 423, icon: AlertTriangle, tone: 'red' },
];

const segments = [
  { name: 'Early Blight', value: 31.4, color: '#ef4444' },
  { name: 'Leaf Mold', value: 18.7, color: '#3fae4f' },
  { name: 'Bacterial Spot', value: 12.6, color: '#f97316' },
  { name: 'Healthy', value: 28.1, color: '#facc15' },
  { name: 'Others', value: 9.2, color: '#2f8fd6' },
];

export default function AdminDashboard() {
  return (
    <div className="shell">
      <Sidebar items={adminNav} activePath="/admin" />
      <main className="main">
        <Topbar title="Admin Dashboard" subtitle="System overview and analytics." user="Admin" initial="A" admin />

        <section className="stats">
          {stats.map(({ label, value, icon: Icon, tone }) => (
            <div className="card stat" key={label}>
              <div className={`stat-icon ${tone}`}><Icon size={26} /></div>
              <div><small>{label}</small><strong>{value.toLocaleString()}</strong></div>
            </div>
          ))}
        </section>

        <section className="grid-2">
          <div className="card">
            <div className="card-head"><h3>Disease Distribution</h3></div>
            <div className="donut-wrap">
              <Donut segments={segments} total={1347} />
              <ul className="dlegend">
                {segments.map((s) => (
                  <li key={s.name}><i style={{ background: s.color }} />{s.name} ({s.value}%)</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card">
            <div className="card-head"><h3>Monthly Scans</h3></div>
            <BarChart labels={['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']} data={[170, 220, 270, 370, 250, 400]} />
          </div>
        </section>
      </main>
    </div>
  );
}
