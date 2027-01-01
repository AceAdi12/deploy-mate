const metrics = [
  { label: 'Active deployments', value: '12', detail: 'Across 3 environments' },
  { label: 'Healthy services', value: '08 / 09', detail: '1 service needs attention' },
  { label: 'Failed builds', value: '02', detail: 'In the last 24 hours' },
  { label: 'Mean deploy time', value: '4m 32s', detail: '18% faster than last week' },
]

const services = [
  ['Production', 'api-gateway', 'Healthy', '2 min ago'],
  ['Staging', 'web-client', 'Healthy', '18 min ago'],
  ['Production', 'worker-service', 'Degraded', '34 min ago'],
  ['Development', 'auth-service', 'Healthy', '1 hr ago'],
]

const activity = [
  ['Deployment completed', 'web-client · staging', '18 min ago'],
  ['Build failed', 'worker-service · production', '34 min ago'],
  ['Service recovered', 'auth-service · production', '1 hr ago'],
  ['Deployment started', 'api-gateway · production', '2 hrs ago'],
]

function Dashboard() {
  return (
    <section className="page content-wrap">
      <div className="page-heading">
        <div><p className="eyebrow">Your workspace</p><h1>Dashboard</h1><p>A quick view of deployments, services, and recent activity.</p></div>
        <span className="live-pill"><i /> All systems monitored</span>
      </div>
      <div className="metric-grid">
        {metrics.map((metric) => <article className="metric-card" key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><span>{metric.detail}</span></article>)}
      </div>
      <div className="dashboard-grid">
        <section className="panel health-panel">
          <div className="panel-heading"><div><h2>Deployment health</h2><p>Latest pipeline status by environment</p></div><span className="panel-kicker">Updated just now</span></div>
          <div className="table-scroll"><table><thead><tr><th>Environment</th><th>Service</th><th>Status</th><th>Updated</th></tr></thead><tbody>{services.map(([environment, service, status, updated]) => <tr key={service}><td>{environment}</td><td className="mono">{service}</td><td><span className={`status status-${status.toLowerCase()}`}>{status}</span></td><td>{updated}</td></tr>)}</tbody></table></div>
        </section>
        <section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>What changed across your services</p></div></div><ol className="activity-list">{activity.map(([title, detail, time]) => <li key={title}><span className="activity-dot" /><div><strong>{title}</strong><p>{detail}</p><time>{time}</time></div></li>)}</ol></section>
      </div>
    </section>
  )
}

export default Dashboard
