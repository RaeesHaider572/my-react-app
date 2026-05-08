import { useState, useEffect } from "react";
import "./App.css";

const roles = ["Developer", "Designer", "Creator", "Builder", "Dreamer"];

function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 400);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <div className="bg-grid" />
      <div className="glow glow-1" />
      <div className="glow glow-2" />

      <nav className="nav">
        <span className="logo">⬡ MyApp</span>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="hero">
        <div className="badge">✦ Open to opportunities</div>
        <h1 className="headline">
          Hello, I'm a
          <br />
          <span className={`role ${visible ? "fade-in" : "fade-out"}`}>
            {roles[roleIndex]}
          </span>
        </h1>
        <p className="subtext">
          Building delightful digital experiences with clean code
          <br /> and bold design — one pixel at a time.
        </p>
        <div className="cta-group">
          <button className="btn-primary" onClick={() => setCount(c => c + 1)}>
            Say Hello {count > 0 && <span className="counter">{count}</span>}
          </button>
          <button className="btn-ghost">View Work →</button>
        </div>
      </main>

      <section className="cards" id="work">
        {[
          { icon: "◈", title: "React Apps", desc: "Fast, modern UIs with React & Vite" },
          { icon: "◇", title: "UI Design", desc: "Clean, accessible, and memorable" },
          { icon: "◉", title: "Deployment", desc: "CI/CD pipelines with Vercel & GitHub" },
        ].map((card) => (
          <div className="card" key={card.title}>
            <div className="card-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </section>

      <footer className="footer">
        <span>Built with React + Vite · Deployed on Vercel</span>
      </footer>
    </div>
  );
}

export default App;
