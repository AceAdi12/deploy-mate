import { useState } from 'react'

const incidents = [
  { title: 'HTTP 502 from upstream', service: 'api-gateway', environment: 'Production', time: '34 min ago', error: 'HTTP 502 from upstream while connecting to api-gateway.' },
  { title: 'Pod restart loop detected', service: 'worker-service', environment: 'Production', time: '1 hr ago', error: 'Pod restart loop detected in worker-service.' },
  { title: 'Database connection timeout', service: 'auth-service', environment: 'Staging', time: '3 hrs ago', error: 'Database connection timeout in auth-service.' },
]

function Assistant() {
  const [errorText, setErrorText] = useState('')
  const [service, setService] = useState('api-gateway')
  const [environment, setEnvironment] = useState('Production')
  const [analysis, setAnalysis] = useState('')

  const analyze = (event) => {
    event.preventDefault()
    if (!errorText.trim()) return
    setAnalysis(`This error may be caused by an upstream service being unavailable or taking too long to respond. Check the ${service} health, recent deployment changes, and service-to-service network access in ${environment}.`)
  }

  const selectIncident = (incident) => {
    setErrorText(incident.error)
    setService(incident.service)
    setEnvironment(incident.environment)
    setAnalysis('')
  }

  return (
    <section className="page content-wrap">
      <div className="page-heading"><div><p className="eyebrow">Troubleshooting workspace</p><h1>AI Error Assistant</h1><p>Investigate an error and get practical troubleshooting steps.</p></div></div>
      <div className="assistant-grid">
        <form className="panel assistant-form" onSubmit={analyze}>
          <div className="panel-heading"><div><h2>Describe the issue</h2><p>Paste an error message or select a recent incident to begin.</p></div></div>
          <label className="sr-only" htmlFor="error-log">Logs or error output</label>
          <textarea id="error-log" onChange={(event) => { setErrorText(event.target.value); setAnalysis('') }} placeholder="Paste logs or error output here..." value={errorText} />
          <fieldset className="context-fields"><legend>Context</legend><label>Service<select onChange={(event) => setService(event.target.value)} value={service}><option>api-gateway</option><option>web-client</option><option>worker-service</option><option>auth-service</option></select></label><label>Environment<select onChange={(event) => setEnvironment(event.target.value)} value={environment}><option>Production</option><option>Staging</option><option>Development</option></select></label></fieldset>
          <button className="button button-dark" disabled={!errorText.trim()} type="submit">Analyze error <span aria-hidden="true">↗</span></button>
          {analysis ? <div className="analysis-result" role="status"><h3>Suggested next steps</h3><p>{analysis}</p><p className="disclaimer">Review suggestions before applying changes to a live environment.</p></div> : <p className="form-hint">Review suggested actions before applying changes to a live environment.</p>}
        </form>
        <aside className="panel incidents-panel"><div className="panel-heading"><div><h2>Recent incidents</h2><p>Choose an incident to inspect</p></div></div><div className="incident-list">{incidents.map((incident) => <button className="incident-card" key={incident.title} onClick={() => selectIncident(incident)} type="button"><strong>{incident.title}</strong><span>{incident.service} · {incident.environment}</span><time>{incident.time}</time></button>)}</div></aside>
      </div>
    </section>
  )
}

export default Assistant
