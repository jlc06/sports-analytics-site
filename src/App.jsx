import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const projects = [
    {
      title: "NBA Player Prop Projection Model",
      description:
        "A machine learning workflow for forecasting points, rebounds, and assists using rolling averages, opponent context, and recent-form features."
    },
    {
      title: "College Basketball Matchup Analysis",
      description:
        "A data-driven look at team strength, tempo, efficiency, and matchup factors to better understand game outcomes."
    },
    {
      title: "Shot Chart & Trends Visualization",
      description:
        "Visual breakdowns of scoring zones, shot profiles, and player tendencies using basketball data and custom plots."
    }
  ]

  const posts = [
    {
      title: "How I think about recent form in basketball models",
      description:
        "A short writeup on balancing season-long signal with rolling windows and avoiding leakage."
    },
    {
      title: "What makes a sports analytics post worth sharing",
      description:
        "Why one clear chart, one focused question, and one useful takeaway goes a long way."
    },
    {
      title: "Model output vs basketball reality",
      description:
        "A reminder that good analysis lives at the intersection of stats and actual game context."
    }
  ]

  return (
    <div className="site">
      <header className="navbar">
        <div className="brand">John Clarke Analytics</div>
        <nav className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#analysis">Analysis</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Sports analytics portfolio</p>
          <h1>Projects, models, and analysis built to be shared.</h1>
          <p className="hero-subtext">
            A home for my sports analytics work, including predictive modeling,
            visual analysis, and data-driven writing focused primarily on basketball.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Connect</a>
          </div>
        </div>

        <div className="hero-card">
          <p className="card-label">Featured focus</p>
          <h3>Can recent form predict next-game production?</h3>
          <p>
            Example work: combining rolling game logs, matchup context, and
            season-to-date metrics to forecast NBA player performance.
          </p>
        </div>
      </section>

      <section id="projects" className="section">
        <p className="section-label">Projects</p>
        <h2>Featured Work</h2>
        <div className="card-grid">
          {projects.map((project) => (
            <div className="card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="card-link">Project link coming soon →</span>
            </div>
          ))}
        </div>
      </section>

      <section id="analysis" className="section alt-section">
        <p className="section-label">Analysis</p>
        <h2>Recent Notes</h2>
        <div className="card-grid">
          {posts.map((post) => (
            <div className="card alt-card" key={post.title}>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <span className="card-link">Read more →</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section">
        <p className="section-label">About</p>
        <h2>What this site is for</h2>
        <div className="about-box">
          <p>
            I'm a data analyst with experience in predictive modeling, machine learning,
            and analytics engineering. My work focuses on sports analytics — particularly
            basketball — where I build models, analyze performance trends, and translate
            data into clear insights.
          </p>
          <p>
            This site showcases my sports analytics projects, including predictive models,
            data visualizations, and written analysis designed to communicate complex
            ideas in a simple and accessible way.
          </p>
        </div>
      </section>

      <section id="contact" className="section alt-section">
        <p className="section-label">Contact</p>
        <h2>Find me here</h2>
        <div className="contact-links">
          <a href="https://github.com/jlc06" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/john-clarke-471297138" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:john.l.clarke95@gmail.com">Email</a>
        </div>
      </section>
    </div>
  )
}

export default App
