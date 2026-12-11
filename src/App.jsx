import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";

import Dashboard from "./pages/Dashboard";
import SectionPage from "./pages/SectionPage";
import Members from "./pages/Members";
import Teams from "./pages/Teams";
import Login from "./pages/Login";
import Register from "./pages/Register";

import {
  ArrowRight,
  Menu,
  Trophy,
  Users,
  CalendarDays,
  Activity,
  Play,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

import "./App.css";

// FEATURES
const features = [
  {
    icon: Users,
    title: "Club Management",
    description:
      "Manage members, coaches, teams and registrations from one central platform.",
  },
  {
    icon: CalendarDays,
    title: "Smart Scheduling",
    description:
      "Organise training sessions, matches and club events without the chaos.",
  },
  {
    icon: Activity,
    title: "Performance Tracking",
    description:
      "Monitor attendance, player development and team performance.",
  },
  {
    icon: MessageCircle,
    title: "Team Communication",
    description:
      "Keep players, coaches and parents connected with timely updates.",
  },
];

const sports = [
  "Football",
  "Basketball",
  "Cricket",
  "Tennis",
  "Badminton",
];

// NAVBAR
function Navbar() {
  return (
    <nav className="navbar">
      <a href="/" className="logo">
        <span className="logo-icon">
          <Trophy size={21} />
        </span>
        SPORT<span>SPHERE</span>
      </a>

      <div className="nav-links">
        <a href="#features">Features</a>
        <a href="#sports">Sports</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-actions">
        <a href="/login" className="login-link">
          Log in
        </a>

        <a href="/register" className="nav-button">
          Get Started <ArrowRight size={16} />
        </a>
      </div>

      <button className="mobile-menu" aria-label="Open menu">
        <Menu />
      </button>
    </nav>
  );
}

// HERO
function Hero() {
  return (
    <section className="hero">
      <div className="hero-image" />

      <div className="hero-content">
        <motion.div
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="live-dot" />
          THE FUTURE OF SPORTS MANAGEMENT
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Built for the
          <br />
          <span>love of the game.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          One platform. Every player. Every team.
          <br />
          Manage your sports club, develop talent and bring
          your community closer together.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <a href="/register" className="primary-button">
            Explore SportSphere <ArrowRight size={18} />
          </a>

          <a href="#features" className="secondary-button">
            <Play size={16} /> Discover Features
          </a>
        </motion.div>

        <div className="hero-trust">
          <ShieldCheck size={17} />
          <span>
            Everything your sports club needs, in one place.
          </span>
        </div>
      </div>

      <div className="hero-bottom">
        <span>01 / 03</span>

        <div className="hero-progress">
          <div />
        </div>

        <span>SPORTS. COMMUNITY. PERFORMANCE.</span>
      </div>
    </section>
  );
}

// STATS
function Stats() {
  const stats = [
    { number: "01", label: "Centralised Platform" },
    { number: "24/7", label: "Club Accessibility" },
    { number: "360°", label: "Club Management" },
    { number: "∞", label: "Room to Grow" },
  ];

  return (
    <section className="stats-section">
      {stats.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <h2>{stat.number}</h2>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}

// FEATURES
function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-heading">
        <div>
          <span className="section-tag">
            ONE PLATFORM. TOTAL CONTROL.
          </span>

          <h2>
            Everything your club.
            <br />
            <span>Needs to move forward.</span>
          </h2>
        </div>

        <p>
          Less time managing the details.
          <br />
          More time developing the game.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              className="feature-card"
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <div className="feature-icon">
                <Icon size={24} />
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

              <a href="/register" className="feature-link">
                Explore <ArrowRight size={16} />
              </a>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

// SPORTS
function Sports() {
  return (
    <section className="sports-section" id="sports">
      <div className="sports-heading">
        <span className="section-tag">
          ONE COMMUNITY. MANY GAMES.
        </span>

        <h2>Every sport has a place here.</h2>
      </div>

      <div className="sports-list">
        {sports.map((sport, index) => (
          <div className="sport-item" key={sport}>
            <span>0{index + 1}</span>
            <h3>{sport}</h3>
            <ArrowRight size={20} />
          </div>
        ))}
      </div>
    </section>
  );
}

// CALL TO ACTION
function CTA() {
  return (
    <section className="cta-section" id="contact">
      <div className="cta-content">
        <span className="section-tag">
          YOUR CLUB. YOUR GAME.
        </span>

        <h2>
          Ready to take your
          <br />
          club <span>further?</span>
        </h2>

        <p>
          Bring your players, coaches and community together
          with SportSphere.
        </p>

        <a href="/register" className="primary-button">
          Get Started <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

// FOOTER
function Footer() {
  return (
    <footer className="footer" id="about">
      <a href="/" className="logo">
        <Trophy size={20} />
        SPORT<span>SPHERE</span>
      </a>

      <p>Built for the love of the game.</p>

      <span>© 2026 SportSphere. All rights reserved.</span>
    </footer>
  );
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LANDING PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar />

              <main>
                <Hero />
                <Stats />
                <Features />
                <Sports />
                <CTA />
              </main>

              <Footer />
            </>
          }
        />

        {/* AUTHENTICATION */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* DASHBOARD MODULES */}
        <Route path="/dashboard/members" element={<Members />} />
        <Route path="/dashboard/teams" element={<Teams />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        {/* OTHER MODULES */}
        <Route
          path="/dashboard/:section"
          element={<SectionPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;