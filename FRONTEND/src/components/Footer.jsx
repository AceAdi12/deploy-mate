import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" to="/">DeployMate</Link>
        <p>Clearer releases. Calmer on-call.</p>
        <nav aria-label="Footer navigation" className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/deployments">Deployments</Link>
          <Link to="/ai-assistant">AI Assistant</Link>
          <Link to="/login">Login</Link>
        </nav>
        <span className="copyright">© 2027 DeployMate</span>
      </div>
    </footer>
  )
}

export default Footer
