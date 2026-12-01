import { Bell, ChevronDown } from 'lucide-react';

export default function Topbar({ title, subtitle, user = 'Ramesh Kumar', initial = 'R', admin = false, children }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="topbar-right">
        {children}
        {(user || admin) && <Bell size={20} color="#44564a" />}
        {user && (
          <div className="avatar">
            <span className="dot">{initial}</span>
            {user}
            {admin && <ChevronDown size={14} />}
          </div>
        )}
      </div>
    </header>
  );
}
