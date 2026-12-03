import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  BarChart3,
  CalendarDays,
  CircleDollarSign,
  Gamepad2,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  Pencil,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import { Button } from '../components/Button'
import { useClub } from '../context/useClub'
import { createId, formatMoney, getLocalDate } from '../services/localStorage'

const navigation = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/reservations', label: 'Réservations', icon: CalendarDays },
  { to: '/admin/zones', label: 'Gaming zones', icon: Gamepad2 },
  { to: '/admin/customers', label: 'Clients', icon: Users },
  { to: '/admin/memberships', label: 'Abonnements', icon: ShieldCheck },
  { to: '/admin/tournaments', label: 'Tournois', icon: Trophy },
  { to: '/admin/products', label: 'Produits', icon: Package },
  { to: '/admin/orders', label: 'Commandes', icon: ShoppingBag },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/analytics', label: 'Analytique', icon: BarChart3 },
  { to: '/admin/settings', label: 'Paramètres', icon: Settings },
]

export function AdminGuard() {
  const { session } = useClub()
  if (session?.role !== 'Admin') return <Navigate to="/admin/login" replace />
  return <Outlet />
}

export function AdminLoginPage() {
  const { session, login, logout } = useClub()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@nexus.gg')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (session?.role === 'Admin') return <Navigate to="/admin" replace />
  if (session?.role === 'Customer') return <Navigate to="/" replace />

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = await login(email, password)
      if (user.role !== 'Admin') {
        logout()
        setError('Ce compte ne possède pas les droits administrateur.')
        return
      }
      navigate('/admin', { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" onSubmit={submit}>
        <Link className="back-link" to="/"><ArrowLeft size={15} /> Retour au site</Link>
        <div className="admin-login-logo"><Gamepad2 size={22} /></div>
        <span className="eyebrow"><span className="eyebrow-dot" /> ESPACE SÉCURISÉ DE DÉMONSTRATION</span>
        <h1>Administration</h1>
        <p>Connecte-toi avec le compte administrateur de démonstration.</p>
        <label className="field-label">E-mail<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
        <label className="field-label">Mot de passe<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <Button variant="neon-gradient" fullWidth type="submit" loading={busy}>{busy ? 'Connexion…' : 'Accéder à l’administration'}</Button>
        <small>Démo : admin@nexus.gg · nexusadmin. Authentification locale uniquement, non adaptée à la production.</small>
      </form>
    </main>
  )
}

export function AdminLayout() {
  const { session, logout } = useClub()
  const navigate = useNavigate()
  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <Link className="brand admin-brand" to="/admin">
          <span className="brand-mark"><Gamepad2 size={19} /></span>
          <span className="brand-copy"><b>NEXUS</b><small>ADMINISTRATION</small></span>
        </Link>
        <span className="sidebar-label">GESTION DU CLUB</span>
        <nav aria-label="Navigation administration">
          {navigation.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `admin-sidebar-link${isActive ? ' active' : ''}`}>
              <Icon size={15} /> {label}
            </NavLink>
          ))}
        </nav>
        <Link className="admin-sidebar-link admin-back-link" to="/"><ArrowLeft size={15} /> Voir le site</Link>
        <div className="admin-profile">
          <span className="admin-avatar">{session?.name?.slice(0, 1).toUpperCase()}</span>
          <span><b>{session?.name}</b><small>Administrateur</small></span>
          <Button type="button" variant="danger" size="sm" radius="pill" iconOnly aria-label="Se déconnecter" title="Se déconnecter" onClick={() => { logout(); navigate('/admin/login') }}><LogOut size={15} /></Button>
        </div>
      </aside>
      <main className="admin-content">
        <Outlet />
        <p className="admin-security-note">Espace de démonstration local · Ne pas utiliser pour gérer des données réelles.</p>
      </main>
    </div>
  )
}

function PageHeader({ eyebrow = 'NEXUS / ADMIN', title, description, action }) {
  return (
    <header className="admin-page-header">
      <div><span className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action}
    </header>
  )
}

function StatCard({ icon: Icon, label, value, note }) {
  return <article className="admin-stat"><span className="admin-stat-icon"><Icon size={17} /></span><span className="admin-stat-label">{label}</span><b>{value}</b><small>{note}</small></article>
}

function DataTable({ rows, columns, onEdit, onDelete, getId = (row) => row.id, protectedIds = [] }) {
  if (!rows.length) return <div className="admin-empty"><Search size={23} /><b>Aucun résultat</b><span>Modifie la recherche ou ajoute un nouvel élément.</span></div>
  return (
    <div className="table-scroll admin-data-scroll">
      <table className="reservation-table admin-data-table">
        <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}{(onEdit || onDelete) && <th>Actions</th>}</tr></thead>
        <tbody>{rows.map((row) => <tr key={getId(row)}>{columns.map((column) => <td key={column.key}>{column.render ? column.render(row) : row[column.key] ?? '—'}</td>)}{(onEdit || onDelete) && <td className="admin-row-actions">{onEdit && <Button type="button" variant="neon-blue" size="sm" radius="rounded" iconOnly aria-label="Modifier" title="Modifier" onClick={() => onEdit(row)}><Pencil size={14} /></Button>}{onDelete && <Button type="button" variant="danger" size="sm" radius="rounded" iconOnly aria-label="Supprimer" title={protectedIds.includes(getId(row)) ? 'Compte protégé' : 'Supprimer'} disabled={protectedIds.includes(getId(row))} onClick={() => onDelete(row)}><Trash2 size={14} /></Button>}</td>}</tr>)}</tbody>
      </table>
    </div>
  )
}

function AdminDashboard() {
  const { reservations, zones, customerProfiles, orders, messages, tournaments, tournamentEntries } = useClub()
  const activeReservations = reservations.filter((item) => ['Pending', 'Confirmed'].includes(item.status))
  const revenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0)
  const recent = [...reservations].sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? '')).slice(0, 5)
  return (
    <>
      <PageHeader title="Dashboard" description="Vue d’ensemble des opérations du club." />
      <section className="admin-stats">
        <StatCard icon={CalendarDays} label="RÉSERVATIONS ACTIVES" value={activeReservations.length} note="En attente ou confirmées" />
        <StatCard icon={Users} label="CLIENTS" value={customerProfiles.filter((item) => item.role === 'Customer').length} note="Comptes enregistrés" />
        <StatCard icon={CircleDollarSign} label="COMMANDES" value={formatMoney(revenue)} note={`${orders.length} commande(s) enregistrée(s)`} />
        <StatCard icon={Gamepad2} label="ZONES ACTIVES" value={zones.length} note="Espaces et activités" />
      </section>
      <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Réservations récentes</h2><p>Dernières demandes enregistrées sur ce navigateur.</p></div><Link className="text-link" to="/admin/reservations">Tout voir <ArrowLeft size={13} /></Link></div>
        <DataTable rows={recent} columns={[
          { key: 'zoneName', label: 'ACTIVITÉ' },
          { key: 'date', label: 'DATE' },
          { key: 'time', label: 'HEURE' },
          { key: 'email', label: 'CLIENT' },
          { key: 'status', label: 'STATUT', render: (row) => <StatusBadge status={row.status} /> },
        ]} />
      </section>
      <section className="admin-overview-grid">
        <div className="admin-panel"><div className="admin-panel-heading"><div><h2>À traiter</h2><p>Éléments nécessitant une attention.</p></div></div><div className="admin-overview-list"><Link to="/admin/messages"><Mail size={16} /> Messages <b>{messages.filter((item) => item.status === 'New').length}</b></Link><Link to="/admin/tournaments"><Trophy size={16} /> Inscriptions aux tournois <b>{tournamentEntries.length}</b></Link><Link to="/admin/zones"><Gamepad2 size={16} /> Zones du club <b>{zones.length}</b></Link><Link to="/admin/tournaments">Tournois actifs <b>{tournaments.length}</b></Link></div></div>
        <div className="admin-panel admin-demo-panel"><ShieldCheck size={23} /><b>Mode démonstration</b><p>Les données sont stockées dans le LocalStorage de ce navigateur. Ce panneau n’est pas connecté à un serveur.</p></div>
      </section>
    </>
  )
}

function StatusBadge({ status }) {
  return <span className={`admin-status status-${String(status ?? '').toLowerCase()}`}>{status ?? '—'}</span>
}

const definitions = {
  reservations: {
    title: 'Réservations',
    description: 'Consulte et gère les créneaux réservés par les clients.',
    useData: (club) => [club.reservations, club.setReservations],
    search: (row) => `${row.zoneName} ${row.email} ${row.date} ${row.status}`,
    columns: [
      { key: 'zoneName', label: 'ACTIVITÉ' }, { key: 'date', label: 'DATE' }, { key: 'time', label: 'HEURE' },
      { key: 'duration', label: 'DURÉE', render: (row) => `${row.duration} h` },
      { key: 'email', label: 'CLIENT' }, { key: 'total', label: 'TOTAL', render: (row) => formatMoney(row.total) },
      { key: 'status', label: 'STATUT', render: (row) => <StatusBadge status={row.status} /> },
    ],
    filterKey: 'status',
    fields: [
      { key: 'zoneId', label: 'Gaming zone', type: 'select', required: true, options: 'zones' },
      { key: 'email', label: 'E-mail client', type: 'email', required: true },
      { key: 'date', label: 'Date', type: 'date', required: true, min: 'today' },
      { key: 'time', label: 'Heure', type: 'time', required: true },
      { key: 'duration', label: 'Durée (heures)', type: 'number', required: true, min: 1, max: 12 },
      { key: 'status', label: 'Statut', type: 'select', required: true, options: ['Pending', 'Confirmed', 'Cancelled', 'Completed'] },
    ],
  },
  zones: {
    title: 'Gaming zones',
    description: 'Gère les huit activités et leurs détails affichés sur le site.',
    useData: (club) => [club.zones, club.setZones],
    search: (row) => `${row.name} ${row.category} ${row.description}`,
    columns: [
      { key: 'name', label: 'ZONE' }, { key: 'category', label: 'CATÉGORIE' },
      { key: 'rate', label: 'TARIF / H', render: (row) => row.rate > 0 ? formatMoney(row.rate) : 'Non réservable' },
    ],
    filterKey: 'category',
    fields: [
      { key: 'name', label: 'Nom', required: true }, { key: 'category', label: 'Catégorie', required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'detail', label: 'Détails', type: 'textarea' }, { key: 'rate', label: 'Tarif par heure', type: 'number', min: 0, required: true },
      { key: 'image', label: 'URL image', type: 'url' }, { key: 'tag', label: 'Badge' },
      { key: 'equipment', label: 'Équipements (séparés par virgule)', type: 'list' },
      { key: 'games', label: 'Jeux / expériences (séparés par virgule)', type: 'list' },
    ],
  },
  customers: {
    title: 'Clients',
    description: 'Consulte et mets à jour les profils clients locaux.',
    useData: (club) => [club.customerProfiles.filter((item) => item.role === 'Customer'), club.setUsers],
    search: (row) => `${row.name} ${row.email}`,
    columns: [
      { key: 'name', label: 'NOM' }, { key: 'email', label: 'E-MAIL' },
      { key: 'role', label: 'RÔLE' }, { key: 'id', label: 'IDENTIFIANT' },
    ],
    fields: [
      { key: 'name', label: 'Nom complet', required: true }, { key: 'email', label: 'E-mail', type: 'email', required: true },
    ],
    defaults: { role: 'Customer' },
    protectDemo: true,
  },
  memberships: {
    title: 'Abonnements',
    description: 'Gère les forfaits proposés sur la page des memberships.',
    useData: (club) => [club.memberships, club.setMemberships],
    search: (row) => `${row.name} ${row.description}`,
    columns: [
      { key: 'name', label: 'FORMULE' }, { key: 'price', label: 'PRIX / MOIS', render: (row) => formatMoney(row.price) },
      { key: 'perks', label: 'AVANTAGES', render: (row) => (row.perks ?? []).join(' · ') },
    ],
    fields: [
      { key: 'name', label: 'Nom', required: true }, { key: 'price', label: 'Prix mensuel', type: 'number', min: 0, required: true },
      { key: 'description', label: 'Description', type: 'textarea', required: true },
      { key: 'perks', label: 'Avantages (un par ligne)', type: 'list-lines', required: true },
      { key: 'featured', label: 'Mettre en avant', type: 'checkbox' },
    ],
  },
  tournaments: {
    title: 'Tournois',
    description: 'Modifie les tournois et les places disponibles.',
    useData: (club) => [club.tournaments, club.setTournaments],
    search: (row) => `${row.name} ${row.game} ${row.date}`,
    columns: [
      { key: 'name', label: 'TOURNOI' }, { key: 'game', label: 'JEU' }, { key: 'date', label: 'DATE' },
      { key: 'spots', label: 'PLACES' }, { key: 'prize', label: 'RÉCOMPENSE' },
    ],
    fields: [
      { key: 'name', label: 'Nom', required: true }, { key: 'game', label: 'Jeu', required: true },
      { key: 'date', label: 'Date affichée', required: true }, { key: 'time', label: 'Heure', type: 'time', required: true },
      { key: 'spots', label: 'Nombre de places', type: 'number', min: 1, required: true },
      { key: 'prize', label: 'Récompense', required: true }, { key: 'image', label: 'URL image', type: 'url' },
    ],
  },
  products: {
    title: 'Produits & café',
    description: 'Gère les articles du store et du menu café. Ils partagent le panier client.',
    useData: (club) => [club.catalog, club.setCatalog],
    search: (row) => `${row.name} ${row.category} ${row.description}`,
    columns: [
      { key: 'name', label: 'ARTICLE' }, { key: 'kind', label: 'TYPE', render: (row) => row.kind === 'cafe' ? 'Café' : 'Store' },
      { key: 'category', label: 'CATÉGORIE' }, { key: 'price', label: 'PRIX', render: (row) => formatMoney(row.price) },
    ],
    filterKey: 'kind',
    fields: [
      { key: 'name', label: 'Nom', required: true }, { key: 'kind', label: 'Type', type: 'select', options: ['store', 'cafe'], required: true },
      { key: 'category', label: 'Catégorie', required: true }, { key: 'price', label: 'Prix', type: 'number', min: 0, required: true },
      { key: 'description', label: 'Description', type: 'textarea' }, { key: 'image', label: 'URL image', type: 'url' },
      { key: 'badge', label: 'Badge' },
    ],
  },
  orders: {
    title: 'Commandes',
    description: 'Consulte et mets à jour le statut des commandes simulées.',
    useData: (club) => [club.orders, club.setOrders],
    search: (row) => `${row.id} ${row.email} ${row.status}`,
    columns: [
      { key: 'id', label: 'COMMANDE', render: (row) => row.id.slice(0, 8) }, { key: 'email', label: 'CLIENT' },
      { key: 'createdAt', label: 'DATE', render: (row) => row.createdAt ? new Date(row.createdAt).toLocaleDateString('fr-FR') : '—' },
      { key: 'items', label: 'ARTICLES', render: (row) => (row.items ?? []).reduce((sum, item) => sum + item.quantity, 0) },
      { key: 'total', label: 'TOTAL', render: (row) => formatMoney(row.total) },
      { key: 'status', label: 'STATUT', render: (row) => <StatusBadge status={row.status} /> },
    ],
    filterKey: 'status',
    fields: [
      { key: 'email', label: 'E-mail client', type: 'email', required: true },
      { key: 'total', label: 'Total', type: 'number', min: 0, required: true },
      { key: 'status', label: 'Statut', type: 'select', options: ['Confirmed', 'Processing', 'Shipped', 'Cancelled'], required: true },
    ],
    defaults: { items: [] },
  },
}

function emptyFieldValue(field) {
  if (field.type === 'checkbox') return false
  if (field.type === 'select') return field.options === 'zones' ? '' : field.options[0]
  return ''
}

function AdminResourcePage({ resource }) {
  const club = useClub()
  const definition = definitions[resource]
  const [rows, setRows] = definition.useData(club)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState({})
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const filterValues = useMemo(() => {
    if (!definition.filterKey) return []
    return [...new Set(rows.map((row) => row[definition.filterKey]).filter(Boolean))]
  }, [definition.filterKey, rows])
  const visibleRows = rows.filter((row) => (
    definition.search(row).toLowerCase().includes(search.trim().toLowerCase()) &&
    (filter === 'all' || row[definition.filterKey] === filter)
  ))
  const demoIds = definition.protectDemo ? ['demo-admin', 'demo-player'] : []

  const openForm = (row = null) => {
    setEditing(row)
    setFormOpen(true)
    setError('')
    setNotice('')
    const initial = {}
    definition.fields.forEach((field) => {
      const existing = row?.[field.key]
      initial[field.key] = existing === undefined
        ? emptyFieldValue(field)
        : field.type === 'list' ? existing.join(', ')
          : field.type === 'list-lines' ? existing.join('\n')
            : existing
    })
    setForm(initial)
  }
  const closeForm = () => {
    setEditing(null)
    setFormOpen(false)
  }
  useEffect(() => {
    if (!formOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeForm()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [formOpen])

  const save = (event) => {
    event.preventDefault()
    setError('')
    try {
      const normalized = {}
      definition.fields.forEach((field) => {
        const value = form[field.key]
        if (field.required && !String(value ?? '').trim()) throw new Error(`${field.label} est obligatoire.`)
        if (field.type === 'number') {
          const number = Number(value)
          if (!Number.isFinite(number) || number < Number(field.min ?? 0) || (field.max && number > field.max)) {
            throw new Error(`Vérifie la valeur du champ « ${field.label} ».`)
          }
          normalized[field.key] = number
        } else if (field.type === 'list') {
          normalized[field.key] = String(value).split(',').map((item) => item.trim()).filter(Boolean)
        } else if (field.type === 'list-lines') {
          normalized[field.key] = String(value).split('\n').map((item) => item.trim()).filter(Boolean)
        } else {
          normalized[field.key] = field.type === 'checkbox' ? Boolean(value) : value
        }
      })
      if (resource === 'customers') {
        normalized.email = normalized.email.trim().toLowerCase()
        const duplicate = club.customerProfiles.some((item) => item.email.toLowerCase() === normalized.email && item.id !== editing?.id)
        if (duplicate) throw new Error('Un compte utilise déjà cette adresse e-mail.')
      }
      const updated = editing
        ? { ...editing, ...normalized }
        : { id: createId(), ...definition.defaults, ...normalized }

      if (resource === 'reservations') {
        const zone = club.zones.find((item) => item.id === normalized.zoneId)
        if (!zone || zone.rate <= 0) throw new Error('Choisis une zone réservable.')
        const start = Number(normalized.time.slice(0, 2)) * 60 + Number(normalized.time.slice(3, 5))
        const end = start + normalized.duration * 60
        const conflict = rows.some((item) => item.id !== editing?.id && item.zoneId === zone.id && item.date === normalized.date && item.status !== 'Cancelled' && start < (Number(item.time.slice(0, 2)) * 60 + Number(item.time.slice(3, 5)) + item.duration * 60) && end > Number(item.time.slice(0, 2)) * 60 + Number(item.time.slice(3, 5)))
        if (conflict && normalized.status !== 'Cancelled') throw new Error('Ce créneau chevauche une autre réservation.')
        updated.zoneName = zone.name
        updated.total = zone.rate * normalized.duration
        updated.userId = club.customerProfiles.find((item) => item.email.toLowerCase() === normalized.email.trim().toLowerCase())?.id ?? null
        updated.createdAt = editing?.createdAt ?? new Date().toISOString()
      }
      if (resource === 'tournaments' && editing) {
        const participants = club.tournamentEntries.filter((entry) => entry.tournamentId === editing.id).length
        if (normalized.spots < participants) throw new Error('Le nombre de places ne peut pas être inférieur aux inscriptions existantes.')
      }
      if (resource === 'customers') {
        setRows((current) => editing
          ? current.map((item) => item.id === editing.id ? { ...item, ...updated } : item)
          : [...current, updated])
      } else {
        setRows((current) => editing
          ? current.map((item) => item.id === editing.id ? updated : item)
          : [updated, ...current])
      }
      closeForm()
      setNotice(editing ? 'Modifications enregistrées.' : 'Élément ajouté.')
    } catch (saveError) {
      setError(saveError.message)
    }
  }

  const remove = (row) => {
    if (demoIds.includes(row.id)) return
    if (!window.confirm(`Supprimer « ${row.name ?? row.zoneName ?? row.id} » ? Cette action est définitive.`)) return
    setRows((current) => current.filter((item) => item.id !== row.id))
    if (resource === 'tournaments') {
      club.setTournamentEntries((current) => current.filter((entry) => entry.tournamentId !== row.id))
    }
    if (resource === 'memberships') {
      club.setMembershipSelections((current) => current.filter((selection) => selection.membershipId !== row.id))
    }
    setNotice('Élément supprimé.')
  }

  const renderField = (field) => {
    const value = form[field.key] ?? emptyFieldValue(field)
    const change = (nextValue) => setForm((current) => ({ ...current, [field.key]: nextValue }))
    const common = { id: field.key, required: field.required, value, onChange: (event) => change(event.target.value) }
    if (field.type === 'checkbox') return <label className="admin-checkbox" key={field.key}><input type="checkbox" checked={Boolean(value)} onChange={(event) => change(event.target.checked)} /> {field.label}</label>
    if (field.type === 'textarea' || field.type === 'list-lines') return <label className="field-label" key={field.key}>{field.label}<textarea {...common} rows={field.type === 'list-lines' ? 4 : 3} /></label>
    if (field.type === 'select') {
      const options = field.options === 'zones'
        ? club.zones.filter((zone) => zone.rate > 0).map((zone) => ({ value: zone.id, label: zone.name }))
        : field.options.map((option) => ({ value: option, label: option }))
      return <label className="field-label" key={field.key}>{field.label}<select {...common}><option value="">Choisir…</option>{options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
    }
    return <label className="field-label" key={field.key}>{field.label}<input {...common} type={field.type ?? 'text'} min={field.min === 'today' ? getLocalDate() : field.min} max={field.max} step={field.type === 'number' ? 'any' : undefined} /></label>
  }

  return (
    <>
      <PageHeader title={definition.title} description={definition.description} action={<Button variant="neon-cyan" type="button" onClick={() => openForm()}><Plus size={15} /> Ajouter</Button>} />
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <section className="admin-panel">
        <div className="admin-toolbar">
          <label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Rechercher ${definition.title.toLowerCase()}…`} aria-label={`Rechercher ${definition.title}`} /></label>
          {definition.filterKey && <label className="filter-field">Filtrer<select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">Tous</option>{filterValues.map((value) => <option key={value} value={value}>{value === 'store' ? 'Store' : value === 'cafe' ? 'Café' : value}</option>)}</select></label>}
          <span className="result-count">{visibleRows.length} résultat(s)</span>
        </div>
        <DataTable rows={visibleRows} columns={definition.columns} onEdit={openForm} onDelete={remove} protectedIds={demoIds} />
      </section>
      {resource === 'memberships' && <MembershipAssignmentsPanel />}
      {resource === 'tournaments' && <TournamentEntriesPanel />}
      {formOpen && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm() }}>
        <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-form-title">
          <header><div><span className="eyebrow"><span className="eyebrow-dot" /> GESTION DES DONNÉES</span><h2 id="admin-form-title">{editing ? 'Modifier' : 'Ajouter'} · {definition.title}</h2></div><Button type="button" variant="ghost" size="sm" radius="pill" iconOnly aria-label="Fermer" onClick={closeForm}><X size={18} /></Button></header>
          <form onSubmit={save}><div className="admin-form-grid">{definition.fields.map(renderField)}</div>{error && <p className="form-error" role="alert">{error}</p>}<footer><Button type="button" variant="outline" onClick={closeForm}>Annuler</Button><Button type="submit" variant="success">Enregistrer</Button></footer></form>
        </section>
      </div>}
    </>
  )
}

function MembershipAssignmentsPanel() {
  const { customerProfiles, memberships, membershipSelections, setMembershipSelections } = useClub()
  const [formOpen, setFormOpen] = useState(false)
  const [userId, setUserId] = useState('')
  const [membershipId, setMembershipId] = useState(memberships[0]?.id ?? '')
  const [error, setError] = useState('')
  const rows = membershipSelections.map((selection) => ({
    ...selection,
    id: selection.userId,
    customer: customerProfiles.find((profile) => profile.id === selection.userId),
  })).filter((selection) => selection.customer)
  const assign = (event) => {
    event.preventDefault()
    const customer = customerProfiles.find((profile) => profile.id === userId && profile.role === 'Customer')
    if (!customer || !memberships.some((membership) => membership.id === membershipId)) {
      setError('Choisis un client et une formule existants.')
      return
    }
    setMembershipSelections((current) => [
      { userId, membershipId, selectedAt: new Date().toISOString() },
      ...current.filter((selection) => selection.userId !== userId),
    ])
    setFormOpen(false)
    setError('')
  }
  const remove = (row) => {
    if (!window.confirm(`Retirer l’abonnement de ${row.customer.name} ?`)) return
    setMembershipSelections((current) => current.filter((selection) => selection.userId !== row.userId))
  }
  const changePlan = (userIdValue, selectedMembership) => {
    setMembershipSelections((current) => current.map((selection) => selection.userId === userIdValue
      ? { ...selection, membershipId: selectedMembership }
      : selection))
  }
  return (
    <section className="admin-panel admin-association-panel">
      <div className="admin-panel-heading"><div><h2>Abonnements clients</h2><p>Formules choisies par les clients sur le site.</p></div><Button variant="neon-blue" type="button" onClick={() => { setUserId(customerProfiles.find((profile) => profile.role === 'Customer')?.id ?? ''); setFormOpen(true); setError('') }}><Plus size={14} /> Attribuer une formule</Button></div>
      <DataTable rows={rows} columns={[
        { key: 'customer', label: 'CLIENT', render: (row) => <span>{row.customer.name}<small className="table-subtext">{row.customer.email}</small></span> },
        { key: 'membershipId', label: 'FORMULE', render: (row) => <select aria-label={`Formule de ${row.customer.name}`} value={row.membershipId} onChange={(event) => changePlan(row.userId, event.target.value)}>{memberships.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}</select> },
        { key: 'selectedAt', label: 'DATE DE CHOIX', render: (row) => row.selectedAt ? new Date(row.selectedAt).toLocaleDateString('fr-FR') : '—' },
      ]} onDelete={remove} getId={(row) => row.userId} />
      {formOpen && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false) }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="membership-assignment-title"><header><div><span className="eyebrow"><span className="eyebrow-dot" /> ATTRIBUTION CLIENT</span><h2 id="membership-assignment-title">Attribuer une formule</h2></div><Button type="button" variant="ghost" size="sm" radius="pill" iconOnly aria-label="Fermer" onClick={() => setFormOpen(false)}><X size={18} /></Button></header><form onSubmit={assign}><div className="admin-form-grid"><label className="field-label">Client<select value={userId} onChange={(event) => setUserId(event.target.value)} required><option value="">Choisir un client…</option>{customerProfiles.filter((profile) => profile.role === 'Customer').map((profile) => <option key={profile.id} value={profile.id}>{profile.name} · {profile.email}</option>)}</select></label><label className="field-label">Formule<select value={membershipId} onChange={(event) => setMembershipId(event.target.value)} required>{memberships.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}</select></label></div>{error && <p className="form-error" role="alert">{error}</p>}<footer><Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Annuler</Button><Button type="submit" variant="success">Attribuer</Button></footer></form></section></div>}
    </section>
  )
}

function TournamentEntriesPanel() {
  const { customerProfiles, tournaments, tournamentEntries, setTournamentEntries } = useClub()
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ tournamentId: tournaments[0]?.id ?? '', userId: '' })
  const [error, setError] = useState('')
  const entries = tournamentEntries.map((entry) => ({
    ...entry,
    tournamentName: tournaments.find((event) => event.id === entry.tournamentId)?.name ?? 'Tournoi supprimé',
  })).filter((entry) => `${entry.email} ${entry.tournamentName}`.toLowerCase().includes(search.trim().toLowerCase()))
  const openForm = (entry = null) => {
    setEditing(entry)
    setForm(entry ? { tournamentId: entry.tournamentId, userId: entry.userId } : { tournamentId: tournaments[0]?.id ?? '', userId: '' })
    setError('')
    setFormOpen(true)
  }
  const save = (event) => {
    event.preventDefault()
    const tournament = tournaments.find((item) => item.id === form.tournamentId)
    const customer = customerProfiles.find((item) => item.id === form.userId && item.role === 'Customer')
    if (!tournament || !customer) {
      setError('Choisis un tournoi et un client existants.')
      return
    }
    const duplicate = tournamentEntries.some((entry) => entry.tournamentId === tournament.id && entry.userId === customer.id && entry.id !== editing?.id)
    const participants = tournamentEntries.filter((entry) => entry.tournamentId === tournament.id && entry.id !== editing?.id).length
    if (duplicate) {
      setError('Ce client est déjà inscrit à ce tournoi.')
      return
    }
    if (participants >= tournament.spots) {
      setError('Ce tournoi affiche complet.')
      return
    }
    const record = {
      ...(editing ?? { id: createId(), joinedAt: new Date().toISOString() }),
      tournamentId: tournament.id,
      userId: customer.id,
      email: customer.email,
    }
    setTournamentEntries((current) => editing
      ? current.map((entry) => entry.id === editing.id ? record : entry)
      : [...current, record])
    setFormOpen(false)
  }
  const remove = (entry) => {
    if (!window.confirm(`Retirer ${entry.email} du tournoi « ${entry.tournamentName} » ?`)) return
    setTournamentEntries((current) => current.filter((item) => item.id !== entry.id))
  }
  return (
    <section className="admin-panel admin-association-panel">
      <div className="admin-panel-heading"><div><h2>Inscriptions & participants</h2><p>Les inscriptions sont partagées avec le site et le classement public.</p></div><Button variant="neon-blue" type="button" onClick={() => openForm()}><Plus size={14} /> Inscrire un client</Button></div>
      <div className="admin-toolbar"><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un participant…" /></label><span className="result-count">{entries.length} inscription(s)</span></div>
      <DataTable rows={entries} columns={[
        { key: 'tournamentName', label: 'TOURNOI' }, { key: 'email', label: 'PARTICIPANT' },
        { key: 'joinedAt', label: 'INSCRIPTION', render: (row) => row.joinedAt ? new Date(row.joinedAt).toLocaleDateString('fr-FR') : '—' },
      ]} onEdit={openForm} onDelete={remove} />
      {formOpen && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setFormOpen(false) }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="tournament-entry-title"><header><div><span className="eyebrow"><span className="eyebrow-dot" /> PARTICIPANTS</span><h2 id="tournament-entry-title">{editing ? 'Modifier une inscription' : 'Inscrire un client'}</h2></div><Button type="button" variant="ghost" size="sm" radius="pill" iconOnly aria-label="Fermer" onClick={() => setFormOpen(false)}><X size={18} /></Button></header><form onSubmit={save}><div className="admin-form-grid"><label className="field-label">Tournoi<select value={form.tournamentId} onChange={(event) => setForm((current) => ({ ...current, tournamentId: event.target.value }))} required><option value="">Choisir un tournoi…</option>{tournaments.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label className="field-label">Client<select value={form.userId} onChange={(event) => setForm((current) => ({ ...current, userId: event.target.value }))} required><option value="">Choisir un client…</option>{customerProfiles.filter((profile) => profile.role === 'Customer').map((profile) => <option key={profile.id} value={profile.id}>{profile.name} · {profile.email}</option>)}</select></label></div>{error && <p className="form-error" role="alert">{error}</p>}<footer><Button type="button" variant="outline" onClick={() => setFormOpen(false)}>Annuler</Button><Button type="submit" variant="success">Enregistrer</Button></footer></form></section></div>}
    </section>
  )
}

function AdminMessagesPage() {
  const { messages, setMessages, kidsVisitRequests, setKidsVisitRequests } = useClub()
  const [search, setSearch] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ messageType: 'Contact', name: '', email: '', subject: '', body: '', date: getLocalDate(), children: '1', status: 'New' })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const allMessages = [
    ...messages.map((item) => ({ ...item, messageType: 'Contact' })),
    ...kidsVisitRequests.map((item) => ({ ...item, name: item.guardian, email: item.contact, subject: 'Demande Kids Zone', body: `${item.children} enfant(s), visite prévue le ${item.date}`, messageType: 'Kids Zone' })),
  ].filter((item) => `${item.name} ${item.email} ${item.subject} ${item.body}`.toLowerCase().includes(search.trim().toLowerCase()))
  const remove = (item) => {
    if (!window.confirm('Supprimer ce message ?')) return
    if (item.messageType === 'Contact') setMessages((current) => current.filter((entry) => entry.id !== item.id))
    else setKidsVisitRequests((current) => current.filter((entry) => entry.id !== item.id))
  }
  const updateStatus = (item, status) => {
    const setter = item.messageType === 'Contact' ? setMessages : setKidsVisitRequests
    setter((current) => current.map((entry) => entry.id === item.id ? { ...entry, status } : entry))
  }
  const openForm = (item = null) => {
    setEditing(item)
    setError('')
    setNotice('')
    setForm(item
      ? item.messageType === 'Contact'
        ? { messageType: 'Contact', name: item.name, email: item.email, subject: item.subject, body: item.body, status: item.status ?? 'New' }
        : { messageType: 'Kids Zone', guardian: item.guardian, contact: item.contact, date: item.date, children: String(item.children), status: item.status ?? 'New' }
      : { messageType: 'Contact', name: '', email: '', subject: '', body: '', date: getLocalDate(), children: '1', status: 'New' })
    setFormOpen(true)
  }
  const closeForm = () => {
    setEditing(null)
    setFormOpen(false)
  }
  useEffect(() => {
    if (!formOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeForm()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [formOpen])
  const save = (event) => {
    event.preventDefault()
    setError('')
    try {
      if (form.messageType === 'Contact') {
        if (![form.name, form.subject, form.body].every((value) => value.trim())) throw new Error('Tous les champs du message sont obligatoires.')
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) throw new Error('Entre une adresse e-mail valide.')
        const record = {
          ...(editing ?? { id: createId(), createdAt: new Date().toISOString() }),
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          subject: form.subject.trim(),
          body: form.body.trim(),
          status: form.status,
        }
        setMessages((current) => editing
          ? current.map((item) => item.id === editing.id ? record : item)
          : [record, ...current])
      } else {
        const children = Number(form.children)
        const contact = form.contact?.trim() ?? ''
        const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
        const validPhone = /^\+?[\d\s().-]{6,}$/.test(contact) && contact.replace(/\D/g, '').length >= 6
        if (!form.guardian?.trim() || (!validEmail && !validPhone) || !/^\d{4}-\d{2}-\d{2}$/.test(form.date) || form.date < getLocalDate() || !Number.isInteger(children) || children < 1 || children > 20) {
          throw new Error('Vérifie le nom, le contact, la date et le nombre d’enfants.')
        }
        const record = {
          ...(editing ?? { id: createId(), createdAt: new Date().toISOString() }),
          guardian: form.guardian.trim(),
          contact: form.contact.trim(),
          date: form.date,
          children,
          status: form.status,
        }
        setKidsVisitRequests((current) => editing
          ? current.map((item) => item.id === editing.id ? record : item)
          : [record, ...current])
      }
      closeForm()
      setNotice(editing ? 'Message modifié.' : 'Message ajouté.')
    } catch (saveError) {
      setError(saveError.message)
    }
  }
  const change = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  return (
    <>
      <PageHeader title="Messages" description="Messages de contact et demandes de visite Kids Zone." action={<Button variant="neon-cyan" type="button" onClick={() => openForm()}><Plus size={15} /> Ajouter</Button>} />
      {notice && <p className="admin-notice" role="status">{notice}</p>}
      <section className="admin-panel">
        <div className="admin-toolbar"><label className="admin-search"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un message…" /></label><span className="result-count">{allMessages.length} message(s)</span></div>
        <DataTable rows={allMessages} columns={[
          { key: 'messageType', label: 'TYPE' }, { key: 'name', label: 'CONTACT' },
          { key: 'subject', label: 'SUJET' }, { key: 'body', label: 'MESSAGE', render: (row) => <span className="admin-message-preview">{row.body}</span> },
          { key: 'status', label: 'STATUT', render: (row) => <select aria-label={`Statut de ${row.subject}`} value={row.status ?? 'New'} onChange={(event) => updateStatus(row, event.target.value)}><option value="New">Nouveau</option><option value="Read">Lu</option><option value="Pending">En attente</option><option value="Resolved">Traité</option> </select> },
        ]} onEdit={openForm} onDelete={remove} />
      </section>
      {formOpen && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeForm() }}>
        <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="admin-message-title">
          <header><div><span className="eyebrow"><span className="eyebrow-dot" /> BOÎTE DE RÉCEPTION</span><h2 id="admin-message-title">{editing ? 'Modifier le message' : 'Ajouter un message'}</h2></div><Button type="button" variant="ghost" size="sm" radius="pill" iconOnly aria-label="Fermer" onClick={closeForm}><X size={18} /></Button></header>
          <form onSubmit={save}>
            {!editing && <label className="field-label">Type de message<select value={form.messageType} onChange={(event) => change('messageType', event.target.value)}><option value="Contact">Contact</option><option value="Kids Zone">Demande Kids Zone</option></select></label>}
            <div className="admin-form-grid">
              {form.messageType === 'Contact'
                ? <><label className="field-label">Nom<input value={form.name} onChange={(event) => change('name', event.target.value)} minLength="2" required /></label><label className="field-label">E-mail<input type="email" value={form.email} onChange={(event) => change('email', event.target.value)} required /></label><label className="field-label">Sujet<input value={form.subject} onChange={(event) => change('subject', event.target.value)} minLength="3" required /></label><label className="field-label">Statut<select value={form.status} onChange={(event) => change('status', event.target.value)}><option value="New">Nouveau</option><option value="Read">Lu</option><option value="Resolved">Traité</option></select></label><label className="field-label">Message<textarea value={form.body} onChange={(event) => change('body', event.target.value)} rows={4} minLength="10" required /></label></>
                : <><label className="field-label">Nom du parent<input value={form.guardian ?? ''} onChange={(event) => change('guardian', event.target.value)} minLength="2" required /></label><label className="field-label">Téléphone ou e-mail<input value={form.contact ?? ''} onChange={(event) => change('contact', event.target.value)} required /></label><label className="field-label">Date souhaitée<input type="date" min={getLocalDate()} value={form.date ?? getLocalDate()} onChange={(event) => change('date', event.target.value)} required /></label><label className="field-label">Nombre d’enfants<input type="number" min="1" max="20" value={form.children ?? '1'} onChange={(event) => change('children', event.target.value)} required /></label><label className="field-label">Statut<select value={form.status} onChange={(event) => change('status', event.target.value)}><option value="New">Nouveau</option><option value="Pending">En attente</option><option value="Resolved">Traité</option></select></label></>}
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <footer><Button type="button" variant="outline" onClick={closeForm}>Annuler</Button><Button type="submit" variant="success">Enregistrer</Button></footer>
          </form>
        </section>
      </div>}
    </>
  )
}

function AdminAnalyticsPage() {
  const { reservations, orders, memberships, tournamentEntries, tournaments } = useClub()
  const reservationRevenue = reservations.filter((item) => item.status !== 'Cancelled').reduce((sum, item) => sum + item.total, 0)
  const orderRevenue = orders.reduce((sum, item) => sum + (Number(item.total) || 0), 0)
  const tournamentCounts = tournaments.map((event) => ({
    ...event,
    count: tournamentEntries.filter((entry) => entry.tournamentId === event.id).length,
  }))
  return (
    <>
      <PageHeader title="Analytique" description="Indicateurs calculés à partir des données locales de démonstration." />
      <section className="admin-stats">
        <StatCard icon={CalendarDays} label="RÉSERVATIONS" value={reservations.length} note={`${reservations.filter((item) => item.status === 'Confirmed').length} confirmée(s)`} />
        <StatCard icon={CircleDollarSign} label="VALEUR RÉSERVATIONS" value={formatMoney(reservationRevenue)} note="Hors réservations annulées" />
        <StatCard icon={ShoppingBag} label="VENTES STORE & CAFÉ" value={formatMoney(orderRevenue)} note={`${orders.length} commande(s)`} />
        <StatCard icon={ShieldCheck} label="FORMULES" value={memberships.length} note="Abonnements disponibles" />
      </section>
      <section className="admin-panel"><div className="admin-panel-heading"><div><h2>Participation aux tournois</h2><p>Nombre d’inscriptions par événement.</p></div></div><DataTable rows={tournamentCounts} columns={[{ key: 'name', label: 'TOURNOI' }, { key: 'game', label: 'JEU' }, { key: 'count', label: 'INSCRITS' }, { key: 'spots', label: 'PLACES' }]} /></section>
      <section className="admin-panel admin-note-panel"><b>Limites des statistiques</b><p>Les montants sont des totaux indicatifs des réservations et commandes enregistrées localement. Aucun paiement réel ni service analytique n’est connecté.</p></section>
    </>
  )
}

function AdminSettingsPage() {
  const { settings, setSettings } = useClub()
  const [saved, setSaved] = useState(false)
  const update = (key, value) => {
    setSettings((current) => ({ ...current, [key]: value }))
    setSaved(false)
  }
  return (
    <>
      <PageHeader title="Paramètres" description="Informations affichées sur les pages publiques." />
      <section className="admin-panel admin-settings-panel">
        <form onSubmit={(event) => { event.preventDefault(); setSaved(true) }}>
          <label className="field-label">Nom du club<input value={settings.clubName} onChange={(event) => update('clubName', event.target.value)} required /></label>
          <label className="field-label">E-mail de contact<input type="email" value={settings.contactEmail} onChange={(event) => update('contactEmail', event.target.value)} required /></label>
          <label className="field-label">Téléphone<input value={settings.contactPhone} onChange={(event) => update('contactPhone', event.target.value)} required /></label>
          <label className="field-label">Adresse<input value={settings.address} onChange={(event) => update('address', event.target.value)} required /></label>
          {saved && <p className="admin-notice" role="status">Paramètres enregistrés.</p>}
          <Button variant="success" type="submit">Enregistrer les paramètres</Button>
        </form>
      </section>
    </>
  )
}

export function AdminRoutePage({ resource }) {
  if (resource === 'dashboard') return <AdminDashboard />
  if (resource === 'messages') return <AdminMessagesPage />
  if (resource === 'analytics') return <AdminAnalyticsPage />
  if (resource === 'settings') return <AdminSettingsPage />
  return <AdminResourcePage resource={resource} />
}
