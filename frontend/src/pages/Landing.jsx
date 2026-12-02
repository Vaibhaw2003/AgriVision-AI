import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Leaf, BarChart3, Cloud, BookOpen, LogOut } from 'lucide-react';
import Logo from '../components/Logo.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const features = [
  { icon: Leaf, title: 'AI Disease Detection', text: 'Identify crop diseases with high accuracy' },
  { icon: BarChart3, title: 'Crop Health Monitoring', text: 'Track crop condition over time' },
  { icon: Cloud, title: 'Weather Insights', text: 'Get weather updates and crop risk alerts' },
  { icon: BookOpen, title: 'Farming Advisory', text: 'Receive treatment and prevention guidance' },
];

export default function Landing() {
  const { user, logout } = useAuth();
  const dashboardPath = user?.role === 'admin' ? '/admin' : '/dashboard';

  return (
    <div className="landing">
      <header className="nav-top">
        <Logo />
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button type="button" className="lang">EN <ChevronDown size={14} /></button>
          {user ? (
            <>
              <Link to={dashboardPath} className="btn btn-primary btn-sm">Dashboard</Link>
              <button type="button" className="btn btn-ghost btn-sm" onClick={logout}>
                <LogOut size={14} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </header>

      <section className="hero" id="home">
        <div>
          <h1>
            AI-Powered<br />Crop Disease Detection<br />&amp; Crop Health Monitoring
          </h1>
          <p className="lead">
            Identify crop diseases from leaf images, monitor crop health, get weather-based risk
            insights, and receive expert farming guidance.
          </p>
          <div className="hero-cta">
            <Link to={user ? dashboardPath : '/signup'} className="btn btn-primary">
              Get Started <ArrowRight size={16} />
            </Link>
            <a href="#features" className="btn btn-outline">Learn More</a>
          </div>
        </div>
        <div className="hero-visual" role="img" aria-label="Farmer scanning a crop leaf with AgriVision AI" />
      </section>

      <section className="features" id="features">
        {features.map(({ icon: Icon, title, text }) => (
          <div className="feature" key={title}>
            <Icon size={30} />
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="landing-about" id="about">
        <h2>Smarter crop care, from field to forecast</h2>
        <p>AgriVision AI brings disease detection, weather insights, and practical advisory guidance into one workspace.</p>
      </section>

      <footer className="landing-contact" id="contact">
        <span>AgriVision AI</span>
        <a href="mailto:support@agrivision.ai">support@agrivision.ai</a>
      </footer>
    </div>
  );
}
