import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">One clear view of every release</p>
        <h1>Simplify Your DevOps Workflow</h1>
        <p className="hero-copy">
          Monitor deployments, understand application logs, and troubleshoot errors with AI in one place.
        </p>
        <div className="hero-actions">
          <Link className="button button-dark" to="/dashboard">Get started</Link>
          <Link className="button button-outline" to="/dashboard">View dashboard</Link>
        </div>
      </div>
    </section>
  )
}

export default Hero
