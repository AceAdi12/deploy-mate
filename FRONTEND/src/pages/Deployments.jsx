import { useMemo, useState } from 'react'

const initialDeployments = [
  { service: 'api-gateway', environment: 'Production', commit: 'a81f2c9', status: 'Successful', triggered: 'Today, 10:42 AM' },
  { service: 'web-client', environment: 'Staging', commit: 'b92d7e1', status: 'Successful', triggered: 'Today, 10:18 AM' },
  { service: 'worker-service', environment: 'Production', commit: 'c13a8f4', status: 'Failed', triggered: 'Today, 09:54 AM' },
  { service: 'auth-service', environment: 'Development', commit: 'd44b2a0', status: 'Running', triggered: 'Yesterday' },
  { service: 'notification-api', environment: 'Production', commit: 'e05f3c2', status: 'Successful', triggered: 'Yesterday' },
  { service: 'billing-service', environment: 'Staging', commit: 'f638c11', status: 'Successful', triggered: 'Yesterday' },
  { service: 'search-indexer', environment: 'Development', commit: '90ac331', status: 'Failed', triggered: 'Yesterday' },
  { service: 'web-client', environment: 'Production', commit: '728de54', status: 'Successful', triggered: 'Mon, 4:21 PM' },
  { service: 'api-gateway', environment: 'Staging', commit: 'a10cddd', status: 'Successful', triggered: 'Mon, 3:08 PM' },
  { service: 'worker-service', environment: 'Development', commit: '38ef021', status: 'Running', triggered: 'Mon, 1:36 PM' },
  { service: 'auth-service', environment: 'Production', commit: '13cb81f', status: 'Successful', triggered: 'Mon, 11:12 AM' },
  { service: 'billing-service', environment: 'Production', commit: 'b92f6e1', status: 'Failed', triggered: 'Sun, 6:02 PM' },
]

const filters = ['All', 'Successful', 'Failed', 'Running']

function Deployments() {
  const [search, setSearch] = useState('')
  const [environment, setEnvironment] = useState('All environments')
  const [status, setStatus] = useState('All')
  const [page, setPage] = useState(0)
  const [showNotice, setShowNotice] = useState(false)
  const filtered = useMemo(() => initialDeployments.filter((item) => {
    const matchesSearch = `${item.service} ${item.commit}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (environment === 'All environments' || item.environment === environment) && (status === 'All' || item.status === status)
  }), [environment, search, status])
  const visible = filtered.slice(page * 5, page * 5 + 5)
  const changeStatus = (nextStatus) => { setStatus(nextStatus); setPage(0) }

  return (
    <section className="page content-wrap">
      <div className="page-heading deployments-heading"><div><p className="eyebrow">Release history</p><h1>Deployments</h1><p>Review releases and track their status across environments.</p></div><button className="button button-dark" onClick={() => setShowNotice(true)} type="button"><span aria-hidden="true">＋</span> New deployment</button></div>
      {showNotice && <div className="notice" role="status"><span>Backend integration is coming soon. You can review deployment history here.</span><button aria-label="Dismiss message" onClick={() => setShowNotice(false)} type="button">×</button></div>}
      <section className="panel deployments-panel">
        <div className="deployment-panel-top"><div><h2>All deployments</h2><p>{filtered.length} deployments</p></div><div aria-label="Filter by status" className="filter-tabs">{filters.map((filter) => <button aria-pressed={status === filter} className={status === filter ? 'selected' : ''} key={filter} onClick={() => changeStatus(filter)} type="button">{filter}</button>)}</div></div>
        <div className="deployment-controls"><label className="search-control"><span className="sr-only">Search services or commits</span><input onChange={(event) => { setSearch(event.target.value); setPage(0) }} placeholder="Search service or commit..." value={search} /></label><label><span className="sr-only">Filter by environment</span><select onChange={(event) => { setEnvironment(event.target.value); setPage(0) }} value={environment}><option>All environments</option><option>Production</option><option>Staging</option><option>Development</option></select></label></div>
        <div className="table-scroll"><table className="deployment-table"><thead><tr><th>Service</th><th>Environment</th><th>Commit</th><th>Status</th><th>Triggered</th><th>Action</th></tr></thead><tbody>{visible.map((item) => <tr key={`${item.service}-${item.commit}`}><td className="mono">{item.service}</td><td>{item.environment}</td><td className="mono commit">{item.commit}</td><td><span className={`status status-${item.status.toLowerCase()}`}>{item.status}</span></td><td>{item.triggered}</td><td><button className="text-button" onClick={() => setShowNotice(true)} type="button">View details <span aria-hidden="true">→</span></button></td></tr>)}{visible.length === 0 && <tr><td className="empty-row" colSpan="6">No deployments match these filters.</td></tr>}</tbody></table></div>
        <div className="pagination"><span>Showing {filtered.length ? page * 5 + 1 : 0}–{Math.min(page * 5 + visible.length, filtered.length)} of {filtered.length} deployments</span><div><button disabled={page === 0} onClick={() => setPage((current) => current - 1)} type="button">Previous</button><button disabled={(page + 1) * 5 >= filtered.length} onClick={() => setPage((current) => current + 1)} type="button">Next</button></div></div>
      </section>
    </section>
  )
}

export default Deployments
