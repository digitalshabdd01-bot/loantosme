import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Activity, ArrowRight, Bell, CheckCircle, ChevronLeft, ChevronRight, ClipboardList, Eye, EyeOff, FileText, House, Landmark, Layers3, LayoutDashboard, LockKeyhole, LogOut, Menu, Search, Settings, ShieldCheck, UserRound, Users, X } from 'lucide-react'
import Logo from '../../Componenet/Logo/Logo'
import { adminRequest } from './adminApi'
import './Admin.css'

const sections = [
  ['Dashboard', 'dashboard', LayoutDashboard], ['Customers', 'customers', Users],
  ['Loan Applications', 'applications', ClipboardList], ['Loan Products', 'products', Layers3],
  ['Lenders / Banks', 'lenders', Landmark], ['Reports', 'reports', FileText],
  ['Notifications', 'notifications', Bell], ['Content Management', 'content', FileText],
  ['Settings', 'settings', Settings], ['Activity Logs', 'activity', Activity],
]
const formatNumber = value => Number(value ?? 0).toLocaleString('en-IN')
const formatDate = value => value ? new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
const initials = name => (name || 'Admin').trim().split(/\s+/).slice(0, 2).map(s => s[0]?.toUpperCase()).join('')

export default function AdminPortal() {
  const [admin, setAdmin] = useState(undefined)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const generation = useRef(0)
  const navigate = useNavigate()
  const location = useLocation()
  const onExpired = useCallback(() => { generation.current += 1; setAdmin(null); setError(''); navigate('/admin/login', { replace: true }) }, [navigate])

  useEffect(() => {
    const controller = new AbortController()
    const current = ++generation.current
    adminRequest('/me', { signal: controller.signal }).then(data => {
      if (generation.current === current) { setAdmin(data.admin); setError('') }
    }).catch(err => {
      if (generation.current !== current || err.name === 'AbortError') return
      setAdmin(null)
      setError(err.status === 401 ? '' : err.message)
    })
    return () => controller.abort()
  }, [attempt])

  useEffect(() => {
    if (!admin) return
    let pending = false
    const controller = new AbortController()
    const verify = async () => {
      if (pending) return
      pending = true
      const current = generation.current
      try { await adminRequest('/me', { signal: controller.signal }) }
      catch (err) { if (err.status === 401 && generation.current === current) onExpired() }
      finally { pending = false }
    }
    const timer = window.setInterval(verify, 60000)
    window.addEventListener('focus', verify)
    return () => { controller.abort(); window.clearInterval(timer); window.removeEventListener('focus', verify) }
  }, [admin, onExpired])

  if (admin === undefined) return <div className="ap-loading">Checking admin session…</div>
  const isLogin = /^\/admin\/login\/?$/i.test(location.pathname)
  if (!admin && !isLogin) return <Navigate to="/admin/login" replace />
  if (admin && isLogin) return <Navigate to="/admin/dashboard" replace />
  if (!admin) return <AdminLogin initialError={error} onRetry={() => { setAdmin(undefined); setAttempt(n => n + 1) }} onLogin={value => { generation.current += 1; setAdmin(value); setError(''); navigate('/admin/dashboard', { replace: true }) }} />
  return <AdminLayout admin={admin} onExpired={onExpired} />
}

function AdminLogin({ initialError, onRetry, onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(initialError)
  async function submit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true); setError('')
    try { const result = await adminRequest('/login', { method: 'POST', body: { email, password } }); onLogin(result.admin) }
    catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  return <main className="ap-login">
    <div className="ap-login-brand"><Logo /><span>ADMINISTRATION</span><h1>Manage your platform with confidence.</h1><p>Restricted access for authorized administrators.</p><ShieldCheck size={56} aria-hidden="true" /></div>
    <div className="ap-login-panel"><form onSubmit={submit} className="ap-form">
      <span className="ap-login-lock"><LockKeyhole size={25} /></span><h2>Admin sign in</h2><p>Enter your administrator credentials.</p>
      {error && <div className="ap-error" role="alert">{error}{initialError && <button type="button" onClick={onRetry}>Retry connection</button>}</div>}
      <label htmlFor="ap-email">Email address</label><input id="ap-email" type="email" required maxLength={254} autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} placeholder="Admin email" />
      <label htmlFor="ap-password">Password</label><div className="ap-password"><input id="ap-password" type={show ? 'text' : 'password'} required autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" /><button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(v => !v)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
      <button className="ap-primary" disabled={busy} type="submit">{busy ? 'Signing in…' : 'Sign in'}<ArrowRight size={18} /></button><Link className="ap-back" to="/">Return to website</Link>
    </form></div>
  </main>
}

function AdminLayout({ admin, onExpired }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  async function logout() {
    if (busy) return
    setBusy(true); setError('')
    try { await adminRequest('/logout', { method: 'POST' }); onExpired() }
    catch (err) { setError(err.message); setBusy(false) }
  }
  const search = event => { event.preventDefault(); if (query.trim()) navigate('/admin/customers?q=' + encodeURIComponent(query.trim().slice(0, 100))) }
  return <div className="ap-layout">
    <aside className={'ap-sidebar' + (open ? ' ap-open' : '')} id="ap-navigation">
      <Link to="/admin/dashboard" className="ap-brand"><Logo /><small>Admin Panel</small></Link>
      <nav aria-label="Admin navigation">{sections.map(([label, slug, Icon]) => <NavLink key={slug} to={'/admin/' + slug} onClick={() => setOpen(false)}><Icon size={19} /><span>{label}</span></NavLink>)}</nav>
      <div className="ap-sidebar-bottom"><Link to="/"><House size={18} /> Visit website</Link><button type="button" onClick={logout} disabled={busy}><LogOut size={19} />{busy ? 'Signing out…' : 'Log out'}</button></div>
    </aside>
    <div className="ap-workspace">
      <header className="ap-header"><div className="ap-header-start"><button className="ap-menu" type="button" aria-controls="ap-navigation" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={23} /> : <Menu size={23} />}</button><strong>Administration</strong></div><form className="ap-global-search" onSubmit={search}><Search size={19} /><input aria-label="Search customers" placeholder="Search customers…" value={query} onChange={e => setQuery(e.target.value)} maxLength={100} /></form><div className="ap-header-profile"><span className="ap-avatar">{initials(admin.fullName)}</span><span><strong>{admin.fullName}</strong><small>Platform Admin</small></span></div></header>
      <main className="ap-main">
        {error && <div className="ap-error" role="alert">{error}</div>}
        <Routes>
          <Route path="dashboard" element={<Overview admin={admin} onExpired={onExpired} />} />
          <Route path="customers" element={<Customers onExpired={onExpired} />} />
          <Route path="activity" element={<ActivityLog onExpired={onExpired} />} />
          <Route path="settings" element={<section className="ap-panel"><h1>Account Settings</h1><p>Administrator: {admin.fullName}</p><p>Email: {admin.email}</p><p>Only authorized administrators can access this workspace.</p><button type="button" className="ap-primary" onClick={logout} disabled={busy}>Sign out <LogOut size={18} /></button></section>} />
          {sections.filter(([,slug]) => !['dashboard','customers','activity','settings'].includes(slug)).map(([label,slug,Icon]) => <Route key={slug} path={slug} element={<section className="ap-panel ap-empty"><Icon size={38} /><h1>{label}</h1><p>This module is planned for a later phase. No records or financial statistics are available yet.</p><Link to="/admin/dashboard" className="ap-link">Back to dashboard <ArrowRight size={16} /></Link></section>} />)}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  </div>
}

function useAdminData(path, onExpired, revision = 0) {
  const [state, setState] = useState({ path: '', loading: true, data: null, error: '' })
  useEffect(() => {
    const controller = new AbortController()
    let active = true
    adminRequest(path, { signal: controller.signal }).then(data => {
      if (active) setState({ path, loading: false, data, error: '' })
    }).catch(err => {
      if (!active || err.name === 'AbortError') return
      if (err.status === 401) onExpired()
      else setState({ path, loading: false, data: null, error: err.message })
    })
    return () => { active = false; controller.abort() }
  }, [path, revision, onExpired])
  return state.path === path ? state : { loading: true, data: null, error: '' }
}

function Status({ status }) { return <span className={'ap-status ' + (status === 'active' ? 'ap-active' : 'ap-inactive')}>{status === 'active' ? 'Active' : 'Inactive'}</span> }

function Overview({ admin, onExpired }) {
  const { loading, error, data } = useAdminData('/dashboard', onExpired)
  if (loading) return <div className="ap-panel">Loading dashboard…</div>
  if (error) return <div className="ap-error" role="alert">{error}</div>
  const { stats, recent, months } = data
  const kpis = [['Total Customers', stats.total, Users, 'mint'], ['Active Accounts', stats.active, CheckCircle, 'blue'], ['Inactive Accounts', stats.inactive, UserRound, 'rose'], ['New This Month', stats.newThisMonth, Activity, 'gold']]
  const maximum = Math.max(1, ...months.map(m => m.count))
  return <>
    <div className="ap-heading"><div><h1>Welcome back, {admin.fullName.split(' ')[0]}!</h1><p>Here's what's happening on your platform today.</p></div><Link to="/admin/customers" className="ap-primary">Manage customers <ArrowRight size={17} /></Link></div>
    <div className="ap-kpis">{kpis.map(([label,value,Icon,tone]) => <article key={label} className={'ap-kpi ap-' + tone}><span><Icon size={23} /></span><div><p>{label}</p><strong>{formatNumber(value)}</strong><small>Customer accounts</small></div></article>)}</div>
    <div className="ap-analytics">
      <section className="ap-panel"><h2>Customer Registration Trend</h2><p className="ap-muted">Last six calendar months</p><div className="ap-chart" role="img" aria-label={months.map(m => m.month + ': ' + m.count).join(', ')}>{months.map(m => <div key={m.month} className="ap-bar-col"><span>{m.count}</span><div className="ap-bar-track"><div style={{ height: (m.count / maximum * 100) + '%' }} /></div><small>{new Date(m.month + '-01T00:00:00Z').toLocaleDateString('en-IN', { month: 'short', timeZone: 'UTC' })}</small></div>)}</div></section>
      <section className="ap-panel"><h2>Accounts by Status</h2><div className="ap-donut" style={{ background: stats.total ? 'conic-gradient(#087645 0 ' + (stats.active / stats.total * 100) + '%, #d88999 0 100%)' : '#e4ebe8' }}><div><strong>{formatNumber(stats.total)}</strong><small>Total customers</small></div></div><div className="ap-legend"><span>Active <b>{formatNumber(stats.active)}</b></span><span>Inactive <b>{formatNumber(stats.inactive)}</b></span></div></section>
      <section className="ap-panel"><h2>Quick Actions</h2><div className="ap-quick"><Link to="/admin/customers"><Users size={23} /> Customers</Link><Link to="/admin/activity"><Activity size={23} /> Activity logs</Link><Link to="/admin/settings"><Settings size={23} /> Settings</Link><Link to="/"><House size={23} /> Website</Link></div></section>
    </div>
    <div className="ap-bottom-grid"><section className="ap-panel"><div className="ap-panel-heading"><h2>Recent Registrations</h2><Link to="/admin/customers" className="ap-link">View all <ArrowRight size={15} /></Link></div>{recent.length ? <div className="ap-recent">{recent.map(c => <div key={c._id}><span className="ap-avatar">{initials(c.fullName)}</span><div><strong>{c.fullName}</strong><small>{c.email}</small></div><Status status={c.accountStatus} /><time>{formatDate(c.createdAt)}</time></div>)}</div> : <p>No customer registrations yet.</p>}</section><section className="ap-panel"><h2>Loan Operations</h2><p className="ap-muted">Loan application tracking is not connected yet.</p><div className="ap-planned">{['Loan Applications','Approved Loans','Disbursed Amount','Pending Tasks'].map(label => <div key={label}><span>{label}</span><small>Coming soon</small></div>)}</div></section></div>
  </>
}

function Customers({ onExpired }) {
  const location = useLocation()
  const navigate = useNavigate()
  const params = new URLSearchParams(location.search)
  const q = params.get('q') || ''
  const status = params.get('status') || 'all'
  const page = Number(params.get('page') || '1')
  const [revision, setRevision] = useState(0)
  const [busy, setBusy] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(null)
  const { data, loading, error: fetchError } = useAdminData('/customers?' + new URLSearchParams({ search: q, status, page: String(page) }), onExpired, revision)
  const filter = (next) => navigate('/admin/customers?' + new URLSearchParams({ q, status, page: '1', ...next }), { replace: true })
  async function changeStatus(customer) {
    const next = customer.accountStatus === 'active' ? 'inactive' : 'active'
    if (busy || !window.confirm((next === 'inactive' ? 'Deactivate' : 'Activate') + ' this customer account? Existing sessions will be invalidated.')) return
    setBusy(customer._id); setError(''); setMessage('')
    try {
      await adminRequest('/customers/' + customer._id + '/status', { method: 'PATCH', body: { status: next } })
      setSelected(null); setRevision(n => n + 1); setMessage('Customer account updated.')
    } catch (err) { if (err.status === 401) onExpired(); else setError(err.message) }
    finally { setBusy('') }
  }
  return <>
    <div className="ap-heading"><div><h1>Customers</h1><p>View and manage registered customer accounts.</p></div></div>
    <section className="ap-panel"><div className="ap-filters"><label className="ap-search-field"><Search size={18} /><input aria-label="Filter customers" value={q} maxLength={100} onChange={e => filter({ q: e.target.value })} placeholder="Name, email, mobile or ID" /></label><select aria-label="Account status" value={status} onChange={e => filter({ status: e.target.value })}><option value="all">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select><button type="button" className="ap-secondary" onClick={() => setRevision(n => n + 1)}>Refresh</button></div>
      {(error || fetchError) && <div className="ap-error" role="alert">{error || fetchError}</div>}{message && <p className="ap-success" role="status">{message}</p>}
      {loading ? <p>Loading customers…</p> : data && <>
      <div className="ap-table-wrap"><table><thead><tr><th>Customer</th><th>Mobile</th><th>Registered</th><th>Status</th><th>Action</th></tr></thead><tbody>{data.customers.map(c => <tr key={c._id}><td><div className="ap-table-person"><span className="ap-avatar">{initials(c.fullName)}</span><div><strong>{c.fullName}</strong><small>{c.email}</small></div></div></td><td>{c.mobileNumber}</td><td>{formatDate(c.createdAt)}</td><td><Status status={c.accountStatus} /></td><td><div className="ap-table-actions"><button type="button" className="ap-secondary" onClick={() => setSelected(c)}>View</button><button type="button" className="ap-secondary" disabled={Boolean(busy)} onClick={() => changeStatus(c)}>{busy === c._id ? 'Saving…' : c.accountStatus === 'active' ? 'Deactivate' : 'Activate'}</button></div></td></tr>)}</tbody></table>{!data.customers.length && <p className="ap-no-results">No customers match these filters.</p>}</div>
      <div className="ap-pagination"><span>{formatNumber(data.total)} customers · Page {data.page} of {data.pages}</span><div><button type="button" aria-label="Previous page" disabled={data.page <= 1} onClick={() => filter({ page: String(data.page - 1) })}><ChevronLeft size={18} /></button><button type="button" aria-label="Next page" disabled={data.page >= data.pages} onClick={() => filter({ page: String(data.page + 1) })}><ChevronRight size={18} /></button></div></div></>}
    </section>
    {selected && <section className="ap-panel ap-customer-detail"><div className="ap-panel-heading"><h2>Customer details</h2><button type="button" className="ap-secondary" onClick={() => setSelected(null)} aria-label="Close customer details"><X size={18} /></button></div><dl><dt>Customer ID</dt><dd>{selected._id}</dd><dt>Full name</dt><dd>{selected.fullName}</dd><dt>Email</dt><dd>{selected.email}</dd><dt>Mobile</dt><dd>{selected.mobileNumber}</dd><dt>Registered</dt><dd>{formatDate(selected.createdAt)}</dd><dt>Email verified</dt><dd>{selected.isEmailVerified ? 'Yes' : 'No'}</dd><dt>Status</dt><dd><Status status={selected.accountStatus} /></dd></dl></section>}
  </>
}

function ActivityLog({ onExpired }) {
  const { data, loading, error } = useAdminData('/activity', onExpired)
  return <section className="ap-panel"><h1>Activity Logs</h1><p className="ap-muted">Latest 50 recorded customer status changes.</p>{loading ? <p>Loading activity…</p> : error ? <p className="ap-error" role="alert">{error}</p> : <div className="ap-table-wrap"><table><thead><tr><th>Administrator</th><th>Action</th><th>Customer ID</th><th>Date</th></tr></thead><tbody>{data.logs.map(log => <tr key={log._id}><td>{log.admin?.fullName || 'Administrator'}</td><td>{log.action === 'customer.activated' ? 'Customer activated' : 'Customer deactivated'}</td><td>{log.customer}</td><td>{formatDate(log.createdAt)}</td></tr>)}</tbody></table>{!data.logs.length && <p className="ap-no-results">No status changes recorded.</p>}</div>}</section>
}
