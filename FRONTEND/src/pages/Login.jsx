import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="login-page">
      <img alt="DeployMate" className="login-logo" src="/deploymate-logo.png" />
      <div className="login-card">
        <p className="eyebrow">Good to have you back</p>
        <h1>Welcome back!</h1>
        <p className="login-subtitle">Please enter your details to sign in.</p>
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
          <label className="sr-only" htmlFor="email">Email</label>
          <input autoComplete="email" id="email" name="email" placeholder="Enter your email" required type="email" />
          <label className="sr-only" htmlFor="password">Password</label>
          <input autoComplete="current-password" id="password" name="password" placeholder="Enter your password" required type="password" />
          <div className="forgot-row"><button className="text-button" onClick={() => setSubmitted(true)} type="button">Forgot password?</button></div>
          <button className="button button-dark login-submit" type="submit">Sign In</button>
          {submitted && <p className="login-message" role="status">Sign-in will be available when account services are connected.</p>}
        </form>
        <div className="or-divider"><span />or continue with<span /></div>
        <div className="google-button-wrap">
          <button aria-label="Sign in with Google" className="google-button" onClick={() => setSubmitted(true)} type="button">
            <img alt="" src="/google-signin-dark.png" />
          </button>
        </div>
        <p className="signup-copy">Don't have an account? <Link to="/login">Sign up</Link></p>
      </div>
    </section>
  )
}

export default Login
