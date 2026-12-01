import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Leaf, BarChart3, Cloud, BookOpen } from 'lucide-react';
import Logo from '../components/Logo.jsx';

const features = [
  { icon: Leaf, title: 'AI Disease Detection', text: 'Identify crop diseases with high accuracy' },
  { icon: BarChart3, title: 'Crop Health Monitoring', text: 'Track crop condition over time' },
  { icon: Cloud, title: 'Weather Insights', text: 'Get weather updates and crop risk alerts' },
  { icon: BookOpen, title: 'Farming Advisory', text: 'Receive treatment and prevention guidance' },
];

export default function Landing() {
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
          <button className="lang">EN <ChevronDown size={14} /></button>
          <Link to="/dashboard" className="btn btn-ghost btn-sm">Login</Link>
          <Link to="/dashboard" className="btn btn-primary btn-sm">Sign Up</Link>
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
            <Link to="/dashboard" className="btn btn-primary">Get Started <ArrowRight size={16} /></Link>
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
    </div>
  );
}
