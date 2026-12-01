import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Sprout, ScanLine, History, BookOpen, Cloud, MessageSquare,
  Users, BarChart3, Settings,
} from 'lucide-react';
import Logo from './Logo.jsx';

export const userNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/farms', label: 'My Farms', icon: Sprout },
  { to: '/scan', label: 'Scan Crop', icon: ScanLine },
  { to: '/history', label: 'Scan History', icon: History },
  { to: '/advisory', label: 'Advisory', icon: BookOpen },
  { to: '/weather', label: 'Weather', icon: Cloud },
  { to: '/feedback', label: 'Feedback', icon: MessageSquare },
];

export const adminNav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/farms', label: 'Farms', icon: Sprout },
  { to: '/admin/scans', label: 'Scan Records', icon: ScanLine },
  { to: '/admin/advisories', label: 'Advisories', icon: BookOpen },
  { to: '/admin/feedback', label: 'Feedback', icon: MessageSquare },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

// Only these routes exist so far; the rest are placeholders that stay on the current page.
const LIVE = ['/dashboard', '/scan', '/history', '/admin'];

export default function Sidebar({ items = userNav, activePath }) {
  return (
    <aside className="sidebar">
      <Logo to="/" />
      <nav className="nav">
        {items.map(({ to, label, icon: Icon }) => {
          const live = LIVE.includes(to);
          return (
            <NavLink
              key={to}
              to={live ? to : activePath}
              end
              className={() => (to === activePath ? 'active' : '')}
              onClick={(e) => !live && e.preventDefault()}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
