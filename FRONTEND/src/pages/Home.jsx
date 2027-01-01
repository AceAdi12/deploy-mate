import FeatureCard from '../components/FeatureCard.jsx'
import Hero from '../components/Hero.jsx'
import { Link } from 'react-router-dom'

const features = [
  { title: 'Deployment Monitoring', description: 'Track deployment status and spot failed releases across environments.' },
  { title: 'Application Log Analysis', description: 'Search application logs and find the entries that explain a failure.' },
  { title: 'AI Error Assistant', description: 'Get AI-generated explanations and suggested next steps when errors occur.' },
  { title: 'CI/CD Configuration Assistant', description: 'Generate and understand basic CI/CD workflow configurations.' },
]

function Home() {
  return (
    <>
      <Hero />
      <section className="home-features content-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Built for the moments that matter</p>
            <h2>Features</h2>
          </div>
          <p>Track releases, investigate errors, and find your next step.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature, index) => <FeatureCard key={feature.title} index={index + 1} {...feature} />)}
        </div>
      </section>
      <section className="home-cta">
        <div className="content-wrap cta-inner">
          <div>
            <p className="eyebrow">Stay ahead of the next incident</p>
            <h2>Ready to try DeployMate?</h2>
            <p>See your deployments, logs, and errors in one dashboard.</p>
          </div>
          <Link className="button button-dark" to="/dashboard">Explore the dashboard <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default Home
