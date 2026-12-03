import { useMemo } from 'react'
import { cafeMenu, memberships as initialMemberships, products as initialProducts, tournaments as initialTournaments, zones as initialZones } from '../data'
import { createId, getLocalDate, usePersistentState } from '../services/localStorage'
import { ClubContext } from './ClubContextValue'

const demoAccounts = [
  { email: 'admin@nexus.gg', password: 'nexusadmin', id: 'demo-admin', name: 'Nexus Admin', role: 'Admin' },
  { email: 'player@nexus.gg', password: 'nexus123', id: 'demo-player', name: 'Alex Morgan', role: 'Customer' },
]

const defaultCatalog = [
  ...initialProducts.map((item) => ({ ...item, kind: 'store' })),
  ...cafeMenu,
]
const defaultUsers = demoAccounts.map(({ password: _password, ...profile }) => profile)

const validSession = (value) => (
  value === null ||
  (value && typeof value.email === 'string' && ['Customer', 'Admin'].includes(value.role))
)
const validReservations = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  typeof item.zoneId === 'string' &&
  typeof item.zoneName === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
  /^\d{2}:\d{2}$/.test(item.time) &&
  Number.isInteger(item.duration) &&
  item.duration > 0 &&
  Number.isFinite(item.total) &&
  ['Pending', 'Confirmed', 'Cancelled', 'Completed'].includes(item.status)
))
const validCatalog = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  typeof item.name === 'string' &&
  typeof item.category === 'string' &&
  Number.isFinite(item.price) &&
  ['store', 'cafe'].includes(item.kind)
))
const validZones = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  typeof item.name === 'string' &&
  typeof item.category === 'string' &&
  Number.isFinite(item.rate)
))
const validUsers = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  typeof item.email === 'string' &&
  typeof item.name === 'string' &&
  ['Customer', 'Admin'].includes(item.role) &&
  (item.passwordHash === undefined || typeof item.passwordHash === 'string') &&
  (item.salt === undefined || typeof item.salt === 'string')
))
const validCart = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  Number.isInteger(item.quantity) &&
  item.quantity > 0
))
const validStrings = (value) => Array.isArray(value) && value.every((item) => typeof item === 'string')
const validFavoritesMap = (value) => Boolean(value && typeof value === 'object' && !Array.isArray(value) &&
  Object.values(value).every(validStrings))
const validRecords = (value) => Array.isArray(value) && value.every((item) => item && typeof item.id === 'string')
const validMembershipSelections = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.userId === 'string' &&
  typeof item.membershipId === 'string'
))
const validKidsVisitRequests = (value) => Array.isArray(value) && value.every((item) => (
  item &&
  typeof item.id === 'string' &&
  typeof item.guardian === 'string' &&
  typeof item.contact === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
  Number.isInteger(item.children) &&
  item.children > 0
))

function readLegacyState(key, validate, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    const value = JSON.parse(raw)
    if (!validate(value)) {
      console.error(`Anciennes données locales invalides pour « ${key} »; elles ne seront pas migrées.`)
      return fallback
    }
    return value
  } catch (error) {
    console.error(`Impossible de migrer les anciennes données locales « ${key} ».`, error)
    return fallback
  }
}

function bytesToHex(bytes) {
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function hashPassword(password, salt) {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Le navigateur ne permet pas de créer une session de démonstration sécurisée.')
  }
  const digest = await globalThis.crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(`${salt}:${password}`),
  )
  return bytesToHex(digest)
}

async function createSalt() {
  if (!globalThis.crypto?.getRandomValues) {
    throw new Error('Le navigateur ne permet pas de créer une session de démonstration sécurisée.')
  }
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16))
  return bytesToHex(bytes)
}

function assertText(value, label) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${label} est obligatoire.`)
  }
}

export function ClubProvider({ children }) {
  const legacyFavorites = useMemo(() => {
    const saved = readLegacyState('nexus-favorites', validStrings, [])
    return saved.length ? { 'demo-player': saved } : {}
  }, [])
  const legacyMembershipSelections = useMemo(() => {
    const saved = readLegacyState('nexus-membership', (value) => value === null || typeof value === 'string', null)
    return saved && initialMemberships.some((item) => item.id === saved)
      ? [{ userId: 'demo-player', membershipId: saved }]
      : []
  }, [])
  const legacyTournamentEntries = useMemo(() => {
    const saved = readLegacyState('nexus-events', validStrings, [])
    return saved.map((tournamentId) => ({
      id: `legacy-${tournamentId}-demo-player`,
      tournamentId,
      userId: 'demo-player',
      email: 'player@nexus.gg',
      joinedAt: new Date().toISOString(),
    }))
  }, [])
  const [session, setSession] = usePersistentState('nexus-session', null, validSession)
  const [users, setUsers] = usePersistentState('nexus-users', defaultUsers, validUsers)
  const [storedZones, setZones] = usePersistentState('nexus-zones-v2', initialZones, validZones)
  const zones = useMemo(() => storedZones.map((zone) => {
    const defaults = initialZones.find((item) => item.id === zone.id)
    if (!defaults) return zone
    return {
      ...defaults,
      ...zone,
      equipment: zone.equipment ?? defaults.equipment,
      games: zone.games ?? defaults.games,
      highScores: zone.highScores ?? defaults.highScores,
      specification: zone.specification ?? defaults.specification,
    }
  }), [storedZones])
  const [catalog, setCatalog] = usePersistentState('nexus-catalog-v2', defaultCatalog, validCatalog)
  const [reservations, setReservations] = usePersistentState('nexus-reservations', [], validReservations)
  const [cart, setCart] = usePersistentState('nexus-cart', [], validCart)
  const [favoritesByUser, setFavoritesByUser] = usePersistentState('nexus-favorites-v2', legacyFavorites, validFavoritesMap)
  const [orders, setOrders] = usePersistentState('nexus-orders', [], validRecords)
  const [memberships, setMemberships] = usePersistentState('nexus-memberships-v2', initialMemberships, validRecords)
  const [membershipSelections, setMembershipSelections] = usePersistentState('nexus-membership-selections', legacyMembershipSelections, validMembershipSelections)
  const [tournaments, setTournaments] = usePersistentState('nexus-tournaments-v2', initialTournaments, validRecords)
  const [tournamentEntries, setTournamentEntries] = usePersistentState('nexus-tournament-entries', legacyTournamentEntries, validRecords)
  const [messages, setMessages] = usePersistentState('nexus-messages', [], validRecords)
  const [kidsVisitRequests, setKidsVisitRequests] = usePersistentState('nexus-kids-visits', [], validKidsVisitRequests)
  const [settings, setSettings] = usePersistentState('nexus-settings', {
    clubName: 'NEXUS GAMING CLUB',
    contactEmail: 'hello@nexus.gg',
    contactPhone: '+212 600 000 000',
    address: 'Casablanca, Maroc',
  }, (value) => Boolean(value && typeof value === 'object' && typeof value.clubName === 'string'))
  const currentUserId = session?.id ?? session?.email ?? null
  const favorites = currentUserId ? favoritesByUser[currentUserId] ?? [] : []
  const currentMembership = membershipSelections.find((entry) => entry.userId === currentUserId)?.membershipId ?? null

  const login = async (emailValue, password) => {
    const email = emailValue.trim().toLowerCase()
    const demo = demoAccounts.find((account) => account.email === email && account.password === password)
    if (demo) {
      const { password: _password, ...defaultProfile } = demo
      const savedProfile = users.find((item) => item.id === demo.id)
      const profile = savedProfile ?? defaultProfile
      setSession(profile)
      return profile
    }

    const account = users.find((item) => item.email.toLowerCase() === email)
    if (!account?.passwordHash || !account.salt) {
      throw new Error('E-mail ou mot de passe incorrect.')
    }
    const passwordHash = await hashPassword(password, account.salt)
    if (passwordHash !== account.passwordHash) {
      throw new Error('E-mail ou mot de passe incorrect.')
    }
    const profile = { id: account.id, email: account.email, name: account.name, role: account.role }
    setSession(profile)
    return profile
  }

  const register = async ({ name, email: emailValue, password }) => {
    assertText(name, 'Le nom')
    assertText(emailValue, 'L’adresse e-mail')
    if (typeof password !== 'string') throw new Error('Le mot de passe est obligatoire.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue.trim())) {
      throw new Error('Entre une adresse e-mail valide.')
    }
    if (password.length < 8) {
      throw new Error('Le mot de passe doit contenir au moins 8 caractères.')
    }

    const email = emailValue.trim().toLowerCase()
    if (demoAccounts.some((account) => account.email === email)) {
      throw new Error('Cette adresse e-mail est réservée à un compte de démonstration.')
    }
    const existing = users.find((item) => item.email.toLowerCase() === email)
    if (existing?.passwordHash) {
      throw new Error('Un compte existe déjà avec cette adresse e-mail.')
    }

    const salt = await createSalt()
    const passwordHash = await hashPassword(password, salt)
    const account = existing
      ? { ...existing, name: name.trim(), salt, passwordHash }
      : { id: createId(), name: name.trim(), email, role: 'Customer', salt, passwordHash }
    setUsers((current) => existing
      ? current.map((item) => item.id === existing.id ? account : item)
      : [account, ...current])
    const profile = { id: account.id, name: account.name, email: account.email, role: account.role }
    setSession(profile)
    return profile
  }

  const logout = () => setSession(null)

  const getCatalogItem = (itemId) => catalog.find((item) => item.id === itemId)

  const addToCart = (itemId) => {
    if (!getCatalogItem(itemId)) throw new Error('Cet article n’est plus disponible.')
    setCart((current) => {
      const line = current.find((item) => item.id === itemId)
      return line
        ? current.map((item) => item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { id: itemId, quantity: 1 }]
    })
  }

  const setCartQuantity = (itemId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 0) throw new Error('La quantité demandée est invalide.')
    setCart((current) => quantity === 0
      ? current.filter((item) => item.id !== itemId)
      : current.map((item) => item.id === itemId ? { ...item, quantity } : item))
  }

  const clearCart = () => setCart([])
  const cartItems = cart.map((line) => ({ ...line, product: getCatalogItem(line.id) })).filter((line) => line.product)
  const cartTotal = cartItems.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
  const cartCount = cartItems.reduce((sum, line) => sum + line.quantity, 0)

  const toggleFavorite = (itemId) => {
    if (session?.role !== 'Customer') throw new Error('Connecte-toi avec un compte client pour gérer tes favoris.')
    const exists = catalog.some((item) => item.id === itemId) || zones.some((item) => item.id === itemId)
    if (!exists) throw new Error('Impossible d’ajouter cet élément aux favoris.')
    setFavoritesByUser((current) => {
      const currentFavorites = current[currentUserId] ?? []
      return {
        ...current,
        [currentUserId]: currentFavorites.includes(itemId)
          ? currentFavorites.filter((id) => id !== itemId)
          : [...currentFavorites, itemId],
      }
    })
  }

  const createOrder = () => {
    if (session?.role !== 'Customer') throw new Error('Connecte-toi avec un compte client pour confirmer la commande.')
    if (!cartItems.length) throw new Error('Ton panier est vide.')
    const order = {
      id: createId(),
      userId: currentUserId,
      email: session.email,
      items: cartItems.map(({ product, quantity }) => ({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity,
      })),
      total: cartTotal,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    }
    setOrders((current) => [order, ...current])
    clearCart()
    return order
  }

  const createReservation = ({ zoneId, date, time, duration }) => {
    if (session?.role !== 'Customer') throw new Error('Connecte-toi avec un compte client pour réserver.')
    const zone = zones.find((item) => item.id === zoneId)
    if (!zone || zone.rate <= 0) throw new Error('Choisis une activité réservable.')
    if (date < getLocalDate()) throw new Error('Choisis une date à partir d’aujourd’hui.')
    if (!/^\d{2}:\d{2}$/.test(time) || !Number.isInteger(Number(duration)) || Number(duration) < 1) {
      throw new Error('Vérifie l’heure et la durée de la session.')
    }
    const startMinutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
    const endMinutes = startMinutes + Number(duration) * 60
    const conflict = reservations.some((reservation) => {
      if (reservation.zoneId !== zone.id || reservation.date !== date || reservation.status === 'Cancelled') return false
      const oldStart = Number(reservation.time.slice(0, 2)) * 60 + Number(reservation.time.slice(3, 5))
      const oldEnd = oldStart + Number(reservation.duration) * 60
      return startMinutes < oldEnd && endMinutes > oldStart
    })
    if (conflict) throw new Error('Ce créneau chevauche une réservation existante.')
    const reservation = {
      id: createId(),
      userId: currentUserId,
      email: session.email,
      zoneId: zone.id,
      zoneName: zone.name,
      date,
      time,
      duration: Number(duration),
      total: zone.rate * Number(duration),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    }
    setReservations((current) => [reservation, ...current])
    return reservation
  }

  const cancelReservation = (reservationId) => {
    const reservation = reservations.find((item) => item.id === reservationId)
    if (!reservation || !['Pending', 'Confirmed'].includes(reservation.status)) {
      throw new Error('Cette réservation ne peut plus être annulée.')
    }
    if (reservation.userId && reservation.userId !== currentUserId && session?.role !== 'Admin') {
      throw new Error('Tu ne peux pas annuler cette réservation.')
    }
    if (reservation.date < getLocalDate()) throw new Error('Une réservation passée ne peut pas être annulée.')
    setReservations((current) => current.map((item) => item.id === reservationId
      ? { ...item, status: 'Cancelled' }
      : item))
  }

  const selectMembership = (membershipId) => {
    if (session?.role !== 'Customer') throw new Error('Connecte-toi avec un compte client pour choisir un abonnement.')
    if (!memberships.some((item) => item.id === membershipId)) throw new Error('Cet abonnement n’existe pas.')
    setMembershipSelections((current) => [
      { userId: currentUserId, membershipId, selectedAt: new Date().toISOString() },
      ...current.filter((item) => item.userId !== currentUserId),
    ])
  }

  const joinTournament = (tournamentId) => {
    if (session?.role !== 'Customer') throw new Error('Connecte-toi avec un compte client pour rejoindre un tournoi.')
    const event = tournaments.find((item) => item.id === tournamentId)
    if (!event) throw new Error('Ce tournoi n’existe pas.')
    if (tournamentEntries.some((entry) => entry.tournamentId === tournamentId && entry.userId === currentUserId)) {
      throw new Error('Tu es déjà inscrit à ce tournoi.')
    }
    const participants = tournamentEntries.filter((entry) => entry.tournamentId === tournamentId).length
    if (participants >= event.spots) throw new Error('Il n’y a plus de places disponibles.')
    setTournamentEntries((current) => [...current, {
      id: createId(),
      tournamentId,
      userId: currentUserId,
      email: session.email,
      joinedAt: new Date().toISOString(),
    }])
  }

  const createMessage = (message) => {
    assertText(message.name, 'Le nom')
    assertText(message.email, 'L’adresse e-mail')
    assertText(message.subject, 'Le sujet')
    assertText(message.body, 'Le message')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email.trim())) {
      throw new Error('Entre une adresse e-mail valide.')
    }
    const record = { id: createId(), ...message, createdAt: new Date().toISOString(), status: 'New' }
    setMessages((current) => [record, ...current])
    return record
  }

  const createKidsVisitRequest = ({ guardian, contact, date, children }) => {
    assertText(guardian, 'Le nom du parent')
    assertText(contact, 'Le téléphone ou e-mail')
    const contactValue = contact.trim()
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue)
    const validPhone = /^\+?[\d\s().-]{6,}$/.test(contactValue) && contactValue.replace(/\D/g, '').length >= 6
    if (!validEmail && !validPhone) throw new Error('Entre un numéro de téléphone ou une adresse e-mail valide.')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < getLocalDate()) {
      throw new Error('Choisis une date de visite à partir d’aujourd’hui.')
    }
    if (!Number.isInteger(Number(children)) || Number(children) < 1 || Number(children) > 20) {
      throw new Error('Le nombre d’enfants doit être compris entre 1 et 20.')
    }
    const request = {
      id: createId(),
      guardian: guardian.trim(),
      contact: contact.trim(),
      date,
      children: Number(children),
      status: 'New',
      createdAt: new Date().toISOString(),
    }
    setKidsVisitRequests((current) => [request, ...current])
    return request
  }

  const customerProfiles = useMemo(() => [
    ...users.map(({ passwordHash: _hash, salt: _salt, ...profile }) => profile),
  ], [users])

  const value = {
    session,
    setSession,
    login,
    register,
    logout,
    users,
    setUsers,
    customerProfiles,
    zones,
    setZones,
    catalog,
    setCatalog,
    products: catalog.filter((item) => item.kind === 'store'),
    cafeMenu: catalog.filter((item) => item.kind === 'cafe'),
    memberships,
    setMemberships,
    currentMembership,
    membershipSelections,
    setMembershipSelections,
    selectMembership,
    tournaments,
    setTournaments,
    tournamentEntries,
    setTournamentEntries,
    joinTournament,
    reservations,
    setReservations,
    createReservation,
    cancelReservation,
    cart,
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    setCartQuantity,
    clearCart,
    createOrder,
    orders,
    setOrders,
    favorites,
    toggleFavorite,
    messages,
    setMessages,
    createMessage,
    kidsVisitRequests,
    setKidsVisitRequests,
    createKidsVisitRequest,
    settings,
    setSettings,
  }

  return <ClubContext.Provider value={value}>{children}</ClubContext.Provider>
}
