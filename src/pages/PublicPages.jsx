import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '../components/Button'
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Gamepad2,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserRound,
  X,
  Zap,
} from 'lucide-react'
import { kidsActivities } from '../data'
import { formatMoney, getLocalDate } from '../services/localStorage'
import { useClub } from '../context/useClub'

const featuredGameNames = ['EA SPORTS FC 27', 'GTA V', 'Mortal Kombat', 'Call of Duty', 'Forza Horizon', 'Minecraft']

function PageIntro({ eyebrow, title, description, children }) {
  return (
    <section className="standalone-intro page-width">
      <div className="eyebrow"><span className="eyebrow-dot" /> {eyebrow}</div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
      {children}
    </section>
  )
}

function Feedback({ message, kind = 'success' }) {
  if (!message) return null
  return <p className={`page-feedback ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>{message}</p>
}

export function HomePage() {
  const { zones, memberships, products } = useClub()
  const featuredZones = zones.slice(0, 3)
  const offer = memberships.find((membership) => membership.featured) ?? memberships[0]

  return (
    <main>
      <section className="hero-section">
        <div className="hero-photo" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-content page-width">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="eyebrow"><span className="eyebrow-dot" /> THE FUTURE OF PLAY IS HERE</div>
            <h1>ENTER THE<br /><span>NEXT LEVEL.</span></h1>
            <p className="hero-description">Plus qu’un gaming club. Ton terrain de jeu, ton équipe, tes règles. Prêt à lancer ta prochaine partie ?</p>
            <div className="hero-actions">
              <Button variant="neon-gradient" size="lg" to="/zones">Explorer les zones <ArrowRight size={17} /></Button>
              <Button variant="neon-cyan" size="lg" to="/booking">Réserver une session <CalendarDays size={16} /></Button>
            </div>
          </motion.div>
          <motion.div className="hero-floating-card" initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="live-indicator"><i /> NEXUS GAMING CLUB</div>
            <b>Play. Compete. Enjoy.</b>
            <span>Des univers gaming pour jouer comme tu aimes.</span>
            <Link to="/about">Découvrir le club <ArrowRight size={14} /></Link>
          </motion.div>
          <a className="hero-scroll" href="#featured"><span /> SCROLL TO EXPLORE <ArrowRight size={13} /></a>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Le club en chiffres">
        <div className="page-width metrics-grid">
          <Metric number="08" label="UNIVERS GAMING" icon={<Gamepad2 />} />
          <Metric number="100+" label="EXPÉRIENCES" icon={<Zap />} />
          <Metric number="500+" label="JOUEURS HEUREUX" icon={<UserRound />} />
          <Metric number="24/7" label="ESPRIT GAMING" icon={<Sparkles />} />
        </div>
      </section>

      <section className="section page-width home-featured" id="featured">
        <PageIntro eyebrow="TROUVE TON TERRAIN DE JEU" title={<>PLAY YOUR<br /><span>OWN WAY.</span></>} description="Un aperçu de nos univers. Chaque zone a sa page dédiée." />
        <div className="zones-grid">
          {featuredZones.map((zone, index) => <ZoneCard key={zone.id} zone={zone} index={index} />)}
        </div>
        <Button variant="outline" to="/zones" className="home-more-link">Voir les 8 gaming zones <ArrowRight size={15} /></Button>
      </section>

      <section className="featured-strip">
        <div className="page-width featured-content">
          <span className="featured-label">JEUX POPULAIRES</span>
          {featuredGameNames.map((name, index) => <span className="game-title" key={name}>{name}{index < featuredGameNames.length - 1 && <i className="featured-divider" />}</span>)}
        </div>
      </section>

      <section className="home-offer page-width">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> UN PASS POUR TON GAME</div>
          <h2>PLUS DE PLAY.<br /><span>PLUS D’AVANTAGES.</span></h2>
          <p>Choisis un abonnement et retrouve ses avantages dans ton espace client.</p>
          <Button variant="neon-purple" to="/memberships">Voir les abonnements <ArrowRight size={15} /></Button>
        </div>
        {offer && <div className="home-offer-card"><span className="card-kicker">LE PLUS CHOISI</span><h3>{offer.name}</h3><b>{formatMoney(offer.price)} <small>/ mois</small></b><p>{offer.description}</p><ul>{offer.perks.slice(0, 3).map((perk) => <li key={perk}><Check size={14} /> {perk}</li>)}</ul></div>}
      </section>

      <section className="section page-width" id="kids-preview">
        <div className="kids-teaser">
          <div className="kids-teaser-image">
            <img src="https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1200&q=85" alt="Atelier créatif de la Kids Zone" loading="lazy" />
            <span className="kids-teaser-sticker">PLAY<br />& GROW</span>
          </div>
          <div className="kids-teaser-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> LES PETITS ONT LEUR UNIVERS</div>
            <h2>BIG FUN.<br /><span>LITTLE PLAYERS.</span></h2>
            <p>Découvrez la Kids Zone et ses activités dédiées. Chaque univers possède sa propre page.</p>
            <Button to="/kids-zone" variant="solid-neon" className="kids-button">Explorer la Kids Zone <ArrowRight size={15} /></Button>
          </div>
        </div>
      </section>

      <section className="home-store-cta page-width">
        <div><ShoppingBag size={21} /><span><b>Besoin d’upgrader ton setup ?</b><small>{products.length} produits disponibles dans la boutique de démonstration.</small></span></div>
        <Button variant="neon-blue" to="/store">Visiter le gaming store <ArrowRight size={15} /></Button>
      </section>
    </main>
  )
}

function Metric({ number, label, icon }) {
  return <div className="metric-item"><span className="metric-icon">{icon}</span><div><b>{number}</b><span>{label}</span></div></div>
}

function ZoneCard({ zone, index = 0 }) {
  const { favorites, toggleFavorite, session } = useClub()
  const navigate = useNavigate()
  const favorite = favorites.includes(zone.id)
  const toggle = () => {
    if (session?.role !== 'Customer') {
      navigate('/login?redirect=/account')
      return
    }
    toggleFavorite(zone.id)
  }

  return (
    <motion.article className="zone-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}>
      <Link to={`/zones/${zone.id}`} className="zone-image-link" aria-label={`Découvrir ${zone.name}`}>
        <img src={zone.image} alt={zone.name} loading="lazy" />
        <span className="zone-image-shade" />
        <span className="zone-tag"><i /> {zone.tag ?? zone.category}</span>
        <span className="zone-icon">{zone.icon}</span>
      </Link>
      <Button type="button" variant="ghost" size="sm" radius="pill" iconOnly className={`favorite-button ${favorite ? 'is-favorite' : ''}`} aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'} aria-pressed={favorite} title={session ? 'Favoris' : 'Connecte-toi pour enregistrer tes favoris'} onClick={toggle}>
        <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
      </Button>
      <div className="zone-card-body">
        <span className="card-kicker">{zone.category}</span>
        <Link to={`/zones/${zone.id}`} className="card-title-link"><h3>{zone.name}</h3></Link>
        <p>{zone.description}</p>
        <div className="zone-card-bottom">
          <div className="zone-price"><b>{zone.rate > 0 ? formatMoney(zone.rate) : 'Sur place'}</b>{zone.rate > 0 && <span>/ heure</span>}</div>
          <Button className="round-arrow" variant="neon-cyan" size="sm" radius="pill" iconOnly to={`/zones/${zone.id}`} aria-label={`Découvrir ${zone.name}`}><ArrowRight size={17} /></Button>
        </div>
      </div>
    </motion.article>
  )
}

export function AboutPage() {
  const { zones } = useClub()
  return (
    <main className="standalone-page">
      <PageIntro eyebrow="À PROPOS DU CLUB" title={<>PLUS QU’UN CLUB.<br /><span>UNE COMMUNAUTÉ.</span></>} description="L’histoire, la mission et les installations de NEXUS GAMING CLUB." />
      <section className="page-width about-story">
        <div className="about-photo"><img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1400&q=85" alt="Salle gaming du Nexus" /></div>
        <div><div className="eyebrow"><span className="eyebrow-dot" /> NOTRE HISTOIRE</div><h2>FAIT POUR<br /><span>SE RETROUVER.</span></h2><p>NEXUS est né d’une idée simple : créer un lieu où le jeu rapproche les gens. Un espace pour découvrir, progresser, partager une partie ou simplement profiter d’un moment entre amis.</p><p>Cette version est un prototype de présentation. L’histoire et les installations réelles du club pourront être personnalisées.</p></div>
      </section>
      <section className="about-values page-width">
        <ValueCard icon={<Zap />} title="Notre mission" text="Rendre le gaming accessible, convivial et mémorable pour tous les joueurs." />
        <ValueCard icon={<Sparkles />} title="Notre vision" text="Devenir un lieu de rencontre où les univers numériques et les liens humains se rejoignent." />
        <ValueCard icon={<Heart />} title="Nos valeurs" text="Respect, esprit d’équipe, créativité, inclusion et plaisir de jouer." />
      </section>
      <section className="about-facilities page-width">
        <div><div className="eyebrow"><span className="eyebrow-dot" /> NOS INSTALLATIONS</div><h2>HUIT UNIVERS.<br /><span>UNE MÊME PASSION.</span></h2><p>Explore chaque activité et consulte ses détails sur sa page dédiée.</p><Button variant="neon-gradient" to="/zones">Voir les gaming zones <ArrowRight size={15} /></Button></div>
        <div className="facility-list">{zones.map((zone) => <Link to={`/zones/${zone.id}`} key={zone.id}><span>{zone.icon} {zone.name}</span><ArrowRight size={15} /></Link>)}</div>
      </section>
    </main>
  )
}

function ValueCard({ icon, title, text }) {
  return <article className="value-card"><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>
}

export function ZonesPage() {
  const { zones } = useClub()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Tout')
  const categories = ['Tout', ...new Set(zones.map((zone) => zone.category))]
  const visibleZones = zones.filter((zone) => (
    `${zone.name} ${zone.category} ${zone.description}`.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'Tout' || zone.category === category)
  ))

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="EXPLORE LES UNIVERS" title={<>GAMING<br /><span>ZONES.</span></>} description="Choisis ton terrain de jeu. Chaque espace a sa propre fiche avec équipement, jeux et tarif." />
      <section className="page-width catalog-controls">
        <label className="zone-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher une activité" aria-label="Rechercher une activité" /></label>
        <label className="filter-field">Catégorie
          <select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
        </label>
        <span className="result-count">{visibleZones.length} activité(s)</span>
      </section>
      <section className="page-width zones-grid standalone-zones-grid">
        {visibleZones.map((zone, index) => <ZoneCard key={zone.id} zone={zone} index={index} />)}
        {!visibleZones.length && <div className="admin-empty">Aucune activité ne correspond à ta recherche.</div>}
      </section>
    </main>
  )
}

export function ZoneDetailPage() {
  const { zoneId } = useParams()
  const { zones } = useClub()
  const zone = zones.find((item) => item.id === zoneId)
  if (!zone) return <NotFoundPage />

  return (
    <main className="detail-page page-width">
      <Link to="/zones" className="back-link"><ArrowLeft size={15} /> Toutes les zones</Link>
      <div className="detail-hero">
        <img src={zone.image} alt={zone.name} />
        <div className="detail-overlay" />
        <div className="detail-title">
          <span className="eyebrow"><span className="eyebrow-dot" /> {zone.category}</span>
          <h1>{zone.name}</h1>
          <p>{zone.description}</p>
          {zone.rate > 0 && <div className="detail-price">{formatMoney(zone.rate)} <span>/ heure</span></div>}
          {zone.id === 'store' ? <Button variant="neon-blue" size="lg" to="/store">Voir le catalogue <ArrowRight size={16} /></Button>
            : zone.id === 'cafe' ? <Button variant="neon-purple" size="lg" to="/cafe">Voir le menu <ArrowRight size={16} /></Button>
              : <Button variant="neon-cyan" size="lg" to={`/booking?zone=${zone.id}`}>Réserver cet espace <ArrowRight size={16} /></Button>}
        </div>
      </div>
      <div className="detail-content-grid">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> L’EXPÉRIENCE NEXUS</div>
          <h2>TON PROCHAIN<br /><span>GAME STARTS HERE.</span></h2>
          <p>{zone.detail}</p>
          {zone.specification && <p>{zone.specification}</p>}
        </div>
        <div className="equipment-panel">
          <h3>Dans ton espace</h3>
          {(zone.equipment ?? []).map((item) => <div className="equipment-row" key={item}><Check size={15} /> {item}</div>)}
          {zone.games?.length > 0 && <><h3 className="zone-detail-subtitle">{zone.id === 'vr' ? 'Expériences disponibles' : 'Jeux disponibles'}</h3>{zone.games.map((game) => <div className="equipment-row" key={game}><Gamepad2 size={15} /> {game}</div>)}</>}
          {zone.highScores?.length > 0 && <><h3 className="zone-detail-subtitle">Meilleurs scores · démo</h3>{zone.highScores.map((entry) => <div className="high-score-row" key={`${entry.player}-${entry.game}`}><span><b>{entry.player}</b><small>{entry.game}</small></span><strong>{entry.score}</strong></div>)}</>}
        </div>
      </div>
      <div className="detail-note"><ShieldCheck size={16} /> Tarif et disponibilités de démonstration à confirmer auprès du club.</div>
    </main>
  )
}

export function BookingPage() {
  const { zones, reservations, createReservation, session } = useClub()
  const [searchParams] = useSearchParams()
  const [zoneId, setZoneId] = useState(searchParams.get('zone') ?? zones.find((zone) => zone.rate > 0)?.id ?? '')
  const [date, setDate] = useState(getLocalDate())
  const [time, setTime] = useState('')
  const [duration, setDuration] = useState('1')
  const [feedback, setFeedback] = useState('')
  const [feedbackKind, setFeedbackKind] = useState('success')
  const zone = zones.find((item) => item.id === zoneId)
  const slots = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']
  const availableSlots = slots.filter((slot) => !reservations.some((reservation) => {
    if (reservation.zoneId !== zoneId || reservation.date !== date || reservation.status === 'Cancelled') return false
    const start = (value) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3, 5))
    return start(slot) < start(reservation.time) + reservation.duration * 60 &&
      start(slot) + Number(duration) * 60 > start(reservation.time)
  }))
  const total = (zone?.rate ?? 0) * Number(duration)

  const submit = (event) => {
    event.preventDefault()
    setFeedback('')
    if (session?.role !== 'Customer') {
      setFeedbackKind('error')
      setFeedback('Connecte-toi avec un compte client pour confirmer une réservation.')
      return
    }
    if (!time) {
      setFeedbackKind('error')
      setFeedback('Choisis une heure disponible.')
      return
    }
    try {
      const reservation = createReservation({ zoneId, date, time, duration: Number(duration) })
      setFeedbackKind('success')
      setFeedback(`Réservation confirmée : ${reservation.zoneName}, ${reservation.date} à ${reservation.time}.`)
    } catch (error) {
      setFeedbackKind('error')
      setFeedback(error.message)
    }
  }

  if (session?.role !== 'Customer') {
    return (
      <main className="standalone-page">
        <PageIntro eyebrow="BOOKING" title={<>RÉSERVE TON<br /><span>ESPACE.</span></>} description="Connecte-toi avec un compte client avant de réserver une session." />
        <div className="page-width access-card"><CalendarDays size={25} /><p>Ta réservation sera liée à ton espace client pour que tu puisses la retrouver et l’annuler.</p><Button variant="neon-gradient" to="/login?redirect=/booking">Connexion client <ArrowRight size={15} /></Button></div>
      </main>
    )
  }

  return (
    <main className="standalone-page booking-page">
      <PageIntro eyebrow="RÉSERVATION EN LIGNE" title={<>CHOISIS TON<br /><span>CRÉNEAU.</span></>} description="Sélectionne un espace, une date et une durée. Les créneaux occupés sont automatiquement bloqués." />
      <section className="page-width booking-layout">
        <form className="booking-form booking-page-form" onSubmit={submit}>
          <label className="field-label">Gaming zone
            <select value={zoneId} onChange={(event) => { setZoneId(event.target.value); setTime('') }}>
              {zones.filter((item) => item.rate > 0).map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
          <div className="form-two-col">
            <label className="field-label">Date
              <input type="date" min={getLocalDate()} value={date} onChange={(event) => { setDate(event.target.value); setTime('') }} required />
            </label>
            <label className="field-label">Durée
              <select value={duration} onChange={(event) => { setDuration(event.target.value); setTime('') }}>
                {[1, 2, 3].map((hours) => <option value={hours} key={hours}>{hours} heure{hours > 1 ? 's' : ''}</option>)}
              </select>
            </label>
          </div>
          <fieldset className="slot-fieldset">
            <legend>Heure de début</legend>
            <div className="slot-grid">
              {slots.map((slot) => {
                const disabled = !availableSlots.includes(slot)
                return <button type="button" className={time === slot ? 'slot-button selected' : 'slot-button'} key={slot} disabled={disabled} onClick={() => setTime(slot)}>{slot}</button>
              })}
            </div>
            {!availableSlots.length && <p className="form-error">Aucun créneau disponible. Essaie une autre date ou une durée plus courte.</p>}
          </fieldset>
          <Feedback message={feedback} kind={feedbackKind} />
          <Button type="submit" variant="success" fullWidth disabled={!zone || !availableSlots.length}>Confirmer la réservation <ArrowRight size={15} /></Button>
        </form>
        <aside className="booking-recap">
          <span className="card-kicker">RÉCAPITULATIF</span>
          <h2>{zone?.name ?? 'Choisis un espace'}</h2>
          <div><CalendarDays size={15} /><span>{date}</span></div>
          <div><Clock3 size={15} /><span>{time || 'Sélectionne une heure'} · {duration} h</span></div>
          <div className="booking-total"><span>Total estimé</span><b>{formatMoney(total)}</b></div>
          <p>Réservation de démonstration enregistrée dans ce navigateur. Aucun paiement n’est effectué.</p>
          {feedback && feedbackKind === 'success' && <Link className="text-link" to="/account">Voir mes réservations <ArrowRight size={14} /></Link>}
        </aside>
      </section>
    </main>
  )
}

export function StorePage() {
  const { products } = useClub()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Tout')
  const [sort, setSort] = useState('featured')
  const categories = ['Tout', ...new Set(products.map((item) => item.category))]
  const visibleProducts = useMemo(() => {
    const matching = products.filter((item) => (
      `${item.name} ${item.category} ${item.description ?? ''}`.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'Tout' || item.category === category)
    ))
    if (sort === 'price-asc') return [...matching].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...matching].sort((a, b) => b.price - a.price)
    return matching
  }, [products, search, category, sort])

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="NEXUS GEAR STORE" title={<>ÉQUIPE-TOI<br /><span>COMME UN PRO.</span></>} description="Recherche, filtre et découvre le gear. Les commandes de cette démonstration sont simulées." />
      <section className="page-width catalog-controls">
        <label className="zone-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Rechercher un produit" aria-label="Rechercher un produit" /></label>
        <label className="filter-field">Catégorie<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="filter-field">Trier<select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">À la une</option><option value="price-asc">Prix croissant</option><option value="price-desc">Prix décroissant</option></select></label>
        <span className="result-count">{visibleProducts.length} produit(s)</span>
      </section>
      <section className="page-width products-grid standalone-products">
        {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        {!visibleProducts.length && <div className="admin-empty">Aucun produit ne correspond à ces filtres.</div>}
      </section>
      <div className="page-width cart-shortcut"><Button to="/cart" variant="neon-blue"><ShoppingBag size={16} /> Voir mon panier <ArrowRight size={15} /></Button></div>
    </main>
  )
}

function ProductCard({ product }) {
  const { addToCart, favorites, toggleFavorite, session } = useClub()
  const navigate = useNavigate()
  const favorite = favorites.includes(product.id)
  const toggleProductFavorite = () => {
    if (session?.role !== 'Customer') {
      navigate('/login?redirect=/account')
      return
    }
    toggleFavorite(product.id)
  }
  return (
    <article className="product-card">
      <Link to={`/store/${product.id}`} className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
      </Link>
      <div className="product-card-actions">
        <Button type="button" variant="ghost" size="sm" radius="pill" iconOnly className={`favorite-button ${favorite ? 'is-favorite' : ''}`} onClick={toggleProductFavorite} aria-label={favorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}><Heart size={15} fill={favorite ? 'currentColor' : 'none'} /></Button>
        <Button type="button" variant="neon-cyan" size="sm" radius="pill" iconOnly className="product-add" onClick={() => addToCart(product.id)} aria-label={`Ajouter ${product.name} au panier`}><ShoppingBag size={16} /></Button>
      </div>
      <span className="card-kicker">{product.category}</span>
      <Link to={`/store/${product.id}`} className="card-title-link"><h3>{product.name}</h3></Link>
      <div className="product-price">{formatMoney(product.price)}</div>
    </article>
  )
}

export function ProductDetailPage() {
  const { productId } = useParams()
  const { products, addToCart, favorites, toggleFavorite, session } = useClub()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === productId)
  if (!product) return <NotFoundPage />
  const favorite = favorites.includes(product.id)

  return (
    <main className="page-width product-detail-page">
      <Link className="back-link" to="/store"><ArrowLeft size={15} /> Retour au store</Link>
      <div className="product-detail-layout">
        <div className="product-detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="product-detail-copy">
          <span className="card-kicker">{product.category}</span>
          <h1>{product.name}</h1>
          <p>{product.description ?? 'Un accessoire sélectionné pour compléter ton setup gaming.'}</p>
          <b className="product-detail-price">{formatMoney(product.price)}</b>
          <div className="product-detail-actions"><Button variant="neon-cyan" type="button" onClick={() => addToCart(product.id)}>Ajouter au panier <ShoppingBag size={15} /></Button><Button type="button" variant={favorite ? 'danger' : 'outline'} onClick={() => { if (session?.role !== 'Customer') { navigate('/login?redirect=/account'); return } toggleFavorite(product.id) }}><Heart size={15} fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Dans mes favoris' : 'Ajouter aux favoris'}</Button></div>
          <p className="form-disclaimer">Produit de démonstration. Aucun achat ou paiement réel n’est effectué.</p>
        </div>
      </div>
    </main>
  )
}

export function CartPage() {
  const { session, cartItems, cartTotal, setCartQuantity, clearCart, createOrder } = useClub()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState('')

  const checkout = () => {
    if (session?.role !== 'Customer') {
      navigate('/login?redirect=/cart')
      return
    }
    try {
      const order = createOrder()
      setFeedback(`Commande démo ${order.id.slice(0, 8)} créée. Aucun paiement effectué.`)
    } catch (error) {
      setFeedback(error.message)
    }
  }

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="TON PANIER" title={<>PRÊT À<br /><span>CHECK OUT?</span></>} description="Vérifie tes articles et les quantités avant de simuler la commande." />
      <section className="page-width cart-page-layout">
        <div className="cart-page-items">
          {!cartItems.length ? <div className="empty-panel"><ShoppingBag size={27} /><h2>Ton panier est vide.</h2><Button variant="neon-gradient" to="/store">Explorer le store <ArrowRight size={15} /></Button></div>
            : cartItems.map(({ product, quantity }) => (
              <article className="cart-page-item" key={product.id}>
                <img src={product.image} alt="" />
                <div><span className="card-kicker">{product.category}</span><h3>{product.name}</h3><b>{formatMoney(product.price)}</b></div>
                <div className="quantity-control"><button type="button" aria-label={`Diminuer ${product.name}`} onClick={() => setCartQuantity(product.id, quantity - 1)}>-</button><span>{quantity}</span><button type="button" aria-label={`Augmenter ${product.name}`} onClick={() => setCartQuantity(product.id, quantity + 1)}>+</button></div>
                <Button className="table-action" variant="danger" size="sm" type="button" onClick={() => setCartQuantity(product.id, 0)}>Retirer</Button>
              </article>
            ))}
        </div>
        <aside className="cart-summary-panel"><span className="card-kicker">RÉCAPITULATIF</span><h2>Ta commande</h2><div className="cart-total"><span>Sous-total</span><b>{formatMoney(cartTotal)}</b></div><div className="cart-total"><span>Livraison</span><b>À confirmer</b></div><div className="cart-total cart-grand-total"><span>Total estimé</span><b>{formatMoney(cartTotal)}</b></div><p>Commande de démonstration. Aucun paiement réel ne sera demandé.</p><Button variant="success" fullWidth type="button" onClick={checkout} disabled={!cartItems.length}>Simuler la commande <ArrowRight size={15} /></Button>{cartItems.length > 0 && <Button className="clear-cart" variant="danger" size="sm" type="button" onClick={clearCart}>Vider le panier</Button>}<Feedback message={feedback} /></aside>
      </section>
    </main>
  )
}

export function CafePage() {
  const { cafeMenu, addToCart } = useClub()
  const [category, setCategory] = useState('Tout')
  const categories = ['Tout', ...new Set(cafeMenu.map((item) => item.category))]
  const items = category === 'Tout' ? cafeMenu : cafeMenu.filter((item) => item.category === category)
  return (
    <main className="standalone-page">
      <PageIntro eyebrow="LEVEL UP CAFÉ" title={<>PAUSE MENU.<br /><span>RECHARGE TON GAME.</span></>} description="Boissons fraîches et snacks à ajouter au panier de démonstration." />
      <section className="page-width catalog-controls">
        <div className="category-pills">{categories.map((item) => <button key={item} type="button" className={category === item ? 'category-pill active' : 'category-pill'} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <Button to="/cart" variant="neon-blue"><ShoppingBag size={15} /> Voir le panier <ArrowRight size={14} /></Button>
      </section>
      <section className="page-width cafe-menu-grid">
        {items.map((item) => <article className="cafe-menu-card" key={item.id}><img src={item.image} alt={item.name} loading="lazy" /><div><span className="card-kicker">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><div className="cafe-menu-bottom"><b>{formatMoney(item.price)}</b><Button type="button" variant="neon-cyan" size="sm" radius="pill" iconOnly className="round-arrow" aria-label={`Ajouter ${item.name} au panier`} onClick={() => addToCart(item.id)}><ArrowRight size={16} /></Button></div></div></article>)}
      </section>
    </main>
  )
}

export function MembershipsPage() {
  const { memberships, currentMembership, selectMembership, session } = useClub()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState('')

  const choose = (id) => {
    if (session?.role !== 'Customer') {
      navigate('/login?redirect=/memberships')
      return
    }
    try {
      selectMembership(id)
      setFeedback('Ton choix est enregistré dans ton espace client.')
    } catch (error) {
      setFeedback(error.message)
    }
  }

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="NEXUS MEMBERSHIP" title={<>TON PASS.<br /><span>TON NIVEAU.</span></>} description="Compare les avantages et sélectionne ton abonnement de démonstration." />
      <section className="page-width plans-grid standalone-plans">
        {memberships.map((plan) => (
          <article className={`plan-card ${plan.featured ? 'plan-featured' : ''} ${currentMembership === plan.id ? 'plan-active' : ''}`} key={plan.id}>
            {plan.featured && <div className="plan-ribbon">LE PLUS CHOISI</div>}
            <span className="plan-icon"><Zap size={17} /></span>
            <h2>{plan.name}</h2><p>{plan.description}</p>
            <div className="plan-price"><b>{plan.price ? formatMoney(plan.price) : 'Gratuit'}</b>{plan.price > 0 && <span>/ mois</span>}</div>
            <ul>{plan.perks.map((perk) => <li key={perk}><Check size={14} /> {perk}</li>)}</ul>
            <Button type="button" variant={currentMembership === plan.id ? 'success' : plan.featured ? 'neon-purple' : 'outline'} className="plan-choose" onClick={() => choose(plan.id)}>{currentMembership === plan.id ? 'Pass sélectionné' : 'Choisir ce pass'} <ArrowRight size={14} /></Button>
          </article>
        ))}
      </section>
      <div className="page-width"><Feedback message={feedback} /></div>
      <p className="page-width form-disclaimer">Les adhésions et paiements ne sont pas activés : les choix sont enregistrés localement à titre de démonstration.</p>
    </main>
  )
}

export function TournamentsPage() {
  const { tournaments, tournamentEntries, joinTournament, session } = useClub()
  const navigate = useNavigate()
  const [feedback, setFeedback] = useState('')

  const join = (id) => {
    if (session?.role !== 'Customer') {
      navigate('/login?redirect=/tournaments')
      return
    }
    try {
      joinTournament(id)
      setFeedback('Inscription au tournoi enregistrée.')
    } catch (error) {
      setFeedback(error.message)
    }
  }

  const leaderboard = tournamentEntries.slice(0, 5)

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="NEXUS TOURNAMENTS" title={<>LA SCÈNE<br /><span>T’APPARTIENT.</span></>} description="Consulte les événements, les places disponibles et inscris-toi avec ton compte client." />
      <section className="page-width tournament-grid tournament-page-grid">
        {tournaments.map((event) => {
          const joined = tournamentEntries.some((entry) => entry.tournamentId === event.id && entry.userId === (session?.id ?? session?.email))
          const participants = tournamentEntries.filter((entry) => entry.tournamentId === event.id).length
          return (
            <article className="tournament-card" key={event.id}>
              <div className="tournament-image"><img src={event.image} alt="" loading="lazy" /><span className="tournament-game">{event.game}</span><span className="tournament-date"><b>{event.date.split(' ')[0]}</b><span>{event.date.split(' ')[1]}</span></span></div>
              <div className="tournament-body"><h2>{event.name}</h2><div className="tournament-meta"><span><Clock3 size={14} /> {event.time}</span><span><UserRound size={14} /> {participants}/{event.spots} inscrits</span></div><div className="prize-line"><Trophy size={14} /> Récompense : <b>{event.prize}</b></div><Button type="button" variant={joined ? 'success' : 'neon-purple'} className="tournament-join" disabled={joined || participants >= event.spots} onClick={() => join(event.id)}>{joined ? 'Inscrit' : participants >= event.spots ? 'Complet' : 'S’inscrire'} <ArrowRight size={14} /></Button></div>
            </article>
          )
        })}
      </section>
      <div className="page-width"><Feedback message={feedback} kind={feedback.startsWith('Connecte') || feedback.includes('déjà') ? 'error' : 'success'} /></div>
      <section className="page-width leaderboard-panel"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> CLASSEMENT</div><h2>JOUEURS <span>INSCRITS.</span></h2></div><p>Liste des inscriptions locales, sans résultats de match réels.</p></div>
        {leaderboard.length ? <div className="table-scroll"><table className="reservation-table"><thead><tr><th>NO.</th><th>JOUEUR</th><th>TOURNOI</th><th>INSCRIPTION</th></tr></thead><tbody>{leaderboard.map((entry, index) => <tr key={entry.id}><td>{index + 1}</td><td><b>{entry.email}</b></td><td>{tournaments.find((item) => item.id === entry.tournamentId)?.name}</td><td>Inscrit</td></tr>)}</tbody></table></div> : <div className="admin-empty"><Trophy size={22} /><b>Pas encore d’inscriptions.</b><span>Inscris-toi à un tournoi pour apparaître dans la liste.</span></div>}
      </section>
    </main>
  )
}

export function ContactPage() {
  const { settings, createMessage, session } = useClub()
  const [form, setForm] = useState({ name: session?.name ?? '', email: session?.email ?? '', subject: '', body: '' })
  const [feedback, setFeedback] = useState('')
  const [feedbackKind, setFeedbackKind] = useState('success')

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    try {
      createMessage(form)
      setFeedbackKind('success')
      setFeedback('Message enregistré. Il est visible dans Admin > Messages sur cet appareil.')
      setForm((current) => ({ ...current, subject: '', body: '' }))
    } catch (error) {
      setFeedbackKind('error')
      setFeedback(error.message)
    }
  }

  return (
    <main className="standalone-page">
      <PageIntro eyebrow="CONTACTE LE CLUB" title={<>ON EST LÀ<br /><span>POUR TOI.</span></>} description="Une question sur les espaces, les tournois ou les disponibilités ? Écris-nous." />
      <section className="page-width contact-layout">
        <div className="contact-details">
          <div className="contact-info-card"><MapPin size={19} /><div><b>Adresse</b><span>{settings.address}</span></div></div>
          <div className="contact-info-card"><UserRound size={19} /><div><b>Téléphone</b><span>{settings.contactPhone}</span></div></div>
          <div className="contact-info-card"><ShoppingBag size={19} /><div><b>E-mail</b><span>{settings.contactEmail}</span></div></div>
          <p className="form-disclaimer">Coordonnées de démonstration : remplace-les par les informations réelles du club.</p>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <label className="field-label">Nom<input value={form.name} onChange={(event) => update('name', event.target.value)} minLength="2" required /></label>
          <label className="field-label">E-mail<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} required /></label>
          <label className="field-label">Sujet<input value={form.subject} onChange={(event) => update('subject', event.target.value)} minLength="3" required /></label>
          <label className="field-label">Message<textarea value={form.body} onChange={(event) => update('body', event.target.value)} minLength="10" rows="5" required /></label>
          <Feedback message={feedback} kind={feedbackKind} />
          <Button variant="neon-cyan" type="submit">Envoyer le message <ArrowRight size={15} /></Button>
        </form>
      </section>
    </main>
  )
}

export function AccountPage() {
  const { session, logout, reservations, cancelReservation, currentMembership, memberships, orders, favorites, zones, products, toggleFavorite, tournamentEntries } = useClub()
  const [activeTab, setActiveTab] = useState('Profil')
  const [feedback, setFeedback] = useState('')
  if (session?.role !== 'Customer') return <Navigate to="/login?redirect=/account" replace />
  const myReservations = reservations.filter((item) => item.userId === session.id || item.email === session.email)
  const myOrders = orders.filter((item) => item.userId === session.id || item.email === session.email)
  const favoriteItems = [...zones, ...products].filter((item) => favorites.includes(item.id))
  const tabs = ['Profil', 'Réservations', 'Abonnement', 'Commandes', 'Favoris']

  return (
    <main className="standalone-page account-page">
      <PageIntro eyebrow="ESPACE JOUEUR" title={<>MY NEXUS<br /><span>ACCOUNT.</span></>} description="Retrouve tes réservations, tes commandes et tes préférences au même endroit." />
      <section className="page-width account-layout">
        <aside className="account-sidebar"><div className="account-avatar">{session.name.slice(0, 1).toUpperCase()}</div><b>{session.name}</b><span>{session.email}</span><nav>{tabs.map((tab) => <button key={tab} type="button" className={activeTab === tab ? 'active' : ''} onClick={() => { setActiveTab(tab); setFeedback('') }}>{tab}</button>)}</nav><Button className="account-logout" variant="danger" size="sm" type="button" onClick={logout}>Se déconnecter <X size={14} /></Button></aside>
        <div className="account-content">
          {activeTab === 'Profil' && <section className="account-panel"><span className="card-kicker">MON PROFIL</span><h2>Bonjour, {session.name}.</h2><p>Compte client de démonstration.</p><div className="profile-data"><div><span>Nom</span><b>{session.name}</b></div><div><span>E-mail</span><b>{session.email}</b></div><div><span>Rôle</span><b>Customer</b></div></div></section>}
          {activeTab === 'Réservations' && <section className="account-panel"><div className="account-panel-title"><div><span className="card-kicker">MES SESSIONS</span><h2>Réservations</h2></div><Button variant="neon-cyan" to="/booking">Nouvelle réservation</Button></div>{myReservations.length ? <div className="table-scroll"><table className="reservation-table"><thead><tr><th>ACTIVITÉ</th><th>DATE / HEURE</th><th>DURÉE</th><th>TOTAL</th><th>STATUT</th><th></th></tr></thead><tbody>{myReservations.map((reservation) => <tr key={reservation.id}><td><b>{reservation.zoneName}</b></td><td>{reservation.date}<small>{reservation.time}</small></td><td>{reservation.duration} h</td><td>{formatMoney(reservation.total)}</td><td>{reservation.status}</td><td>{['Pending', 'Confirmed'].includes(reservation.status) && reservation.date >= getLocalDate() && <Button type="button" variant="danger" size="sm" className="table-action" onClick={() => { try { cancelReservation(reservation.id); setFeedback('Réservation annulée.') } catch (error) { setFeedback(error.message) } }}>Annuler</Button>}</td></tr>)}</tbody></table></div> : <div className="admin-empty"><CalendarDays size={22} /><b>Pas encore de réservation.</b><Link to="/booking" className="text-link">Réserver une session <ArrowRight size={14} /></Link></div>}<Feedback message={feedback} /></section>}
          {activeTab === 'Abonnement' && <section className="account-panel"><span className="card-kicker">MON PASS</span><h2>{memberships.find((item) => item.id === currentMembership)?.name ?? 'Aucun abonnement sélectionné'}</h2><p>{memberships.find((item) => item.id === currentMembership)?.description ?? 'Choisis un abonnement pour retrouver ses avantages ici.'}</p><Button to="/memberships" variant="neon-purple">Voir les formules <ArrowRight size={14} /></Button></section>}
          {activeTab === 'Commandes' && <section className="account-panel"><span className="card-kicker">MES COMMANDES</span><h2>Historique</h2>{myOrders.length ? myOrders.map((order) => <div className="account-order" key={order.id}><div><b>Commande {order.id.slice(0, 8)}</b><small>{new Date(order.createdAt).toLocaleDateString('fr-FR')} · {order.status}</small></div><span>{formatMoney(order.total)}</span></div>) : <div className="admin-empty"><ShoppingBag size={22} /><b>Aucune commande.</b><Link to="/store" className="text-link">Découvrir le store <ArrowRight size={14} /></Link></div>}</section>}
          {activeTab === 'Favoris' && <section className="account-panel"><span className="card-kicker">MES FAVORIS</span><h2>À retrouver</h2>{favoriteItems.length ? favoriteItems.map((item) => <div className="account-order" key={item.id}><Link to={zones.some((zone) => zone.id === item.id) ? `/zones/${item.id}` : `/store/${item.id}`}>{item.icon ?? '🎧'} {item.name}</Link><Button type="button" variant="danger" size="sm" className="table-action" onClick={() => toggleFavorite(item.id)}>Retirer</Button></div>) : <div className="admin-empty"><Heart size={22} /><b>Aucun favori enregistré.</b><Link to="/zones" className="text-link">Explorer les zones <ArrowRight size={14} /></Link></div>}</section>}
          {tournamentEntries.length > 0 && <p className="account-footnote"><Trophy size={14} /> {tournamentEntries.filter((entry) => entry.userId === session.id).length} inscription(s) aux tournois.</p>}
        </div>
      </section>
    </main>
  )
}

export function LoginPage() {
  const { login, register, session } = useClub()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (session) return <Navigate to={session.role === 'Admin' ? '/admin' : '/account'} replace />
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = mode === 'login'
        ? await login(form.email, form.password)
        : await register(form)
      const requestedRedirect = searchParams.get('redirect')
      const redirect = requestedRedirect?.startsWith('/') && !requestedRedirect.startsWith('//')
        ? requestedRedirect
        : '/account'
      navigate(user.role === 'Admin' ? '/admin' : redirect || '/account', { replace: true })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="standalone-page auth-page">
      <div className="auth-page-card">
        <div className="modal-icon"><Gamepad2 size={20} /></div>
        <span className="card-kicker">NEXUS PLAYER ACCESS</span>
        <h1>{mode === 'login' ? 'Content de te revoir.' : 'Rejoins la team.'}</h1>
        <p>{mode === 'login' ? 'Connecte-toi pour retrouver ton espace joueur.' : 'Crée ton compte client pour sauvegarder tes sessions.'}</p>
        <div className="auth-mode-tabs"><button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setError('') }}>Connexion</button><button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => { setMode('register'); setError('') }}>Créer un compte</button></div>
        <form onSubmit={submit}>
          {mode === 'register' && <label className="field-label">Nom affiché<input autoComplete="name" value={form.name} onChange={(event) => update('name', event.target.value)} minLength="2" required /></label>}
          <label className="field-label">Adresse e-mail<input type="email" autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} required /></label>
          <label className="field-label">Mot de passe<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={(event) => update('password', event.target.value)} minLength={mode === 'register' ? 8 : 1} required /></label>
          <Feedback message={error} kind="error" />
          <Button variant="neon-gradient" fullWidth type="submit" loading={busy}>{busy ? 'Un instant…' : mode === 'login' ? 'Connexion' : 'Créer mon compte'} <ArrowRight size={15} /></Button>
        </form>
        <div className="demo-login"><b>Comptes de démonstration</b><span>Client : player@nexus.gg · nexus123</span><span>Admin : admin@nexus.gg · nexusadmin</span></div>
        <p className="form-disclaimer">Prototype frontend uniquement. Les comptes locaux ne remplacent pas une authentification sécurisée en production.</p>
      </div>
    </main>
  )
}

export function KidsZonePage() {
  const { createKidsVisitRequest } = useClub()
  const [form, setForm] = useState({ guardian: '', contact: '', date: getLocalDate(), children: '1' })
  const [feedback, setFeedback] = useState('')
  const [feedbackKind, setFeedbackKind] = useState('success')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submitVisitRequest = (event) => {
    event.preventDefault()
    try {
      createKidsVisitRequest(form)
      setFeedbackKind('success')
      setFeedback('Demande de visite enregistrée. Le club pourra confirmer les disponibilités.')
      setForm((current) => ({ ...current, guardian: '', contact: '', children: '1' }))
    } catch (error) {
      setFeedbackKind('error')
      setFeedback(error.message)
    }
  }

  return (
    <main className="kids-page">
      <section className="kids-hero">
        <img className="kids-hero-image" src="https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=2000&q=90" alt="Espace créatif de la Kids Zone" />
        <div className="kids-hero-overlay" />
        <div className="page-width kids-hero-content"><div className="kids-pill"><Sparkles size={13} /> THE LITTLE ADVENTURE CLUB</div><h1>SMALL SIZE.<br /><span>BIG ADVENTURES.</span></h1><p>Un monde de jeux, de couleurs et d’imagination pour les petits explorateurs.</p><div className="kids-hero-actions"><Button href="#kids-activities" variant="solid-neon" size="lg" className="kids-button">Découvrir les univers <ArrowRight size={16} /></Button></div><div className="kids-hero-note"><ShieldCheck size={15} /> Concept de démonstration, à confirmer avant visite.</div></div>
      </section>
      <section className="kids-intro page-width"><div className="eyebrow"><span className="eyebrow-dot" /> CHOISIS UNE ACTIVITÉ</div><div className="kids-intro-grid"><h2>CHAQUE ENVIE<br />A SON <span>UNIVERS.</span></h2><p>Les activités sont séparées en pages dédiées. Choisis une carte pour voir les détails, les points forts et préparer une visite.</p></div></section>
      <section className="kids-activities-section" id="kids-activities"><div className="page-width"><div className="kids-activities-grid">{kidsActivities.map((activity, index) => <KidsCard key={activity.id} activity={activity} index={index} />)}</div></div></section>
      <section className="kids-visit page-width"><div className="eyebrow"><span className="eyebrow-dot" /> POUR LES FAMILLES</div><h2>UNE SORTIE QUI<br /><span>FAIT GRANDIR.</span></h2><p>Activités, équipements et disponibilités de la Kids Zone sont présentés à titre de concept.</p><Button to="/contact" variant="solid-neon" size="lg" className="kids-button">Contacter le club <ArrowRight size={16} /></Button>
        <form className="kids-visit-form" onSubmit={submitVisitRequest}><h3>Demander une visite</h3><div className="form-two-col"><label className="field-label">Nom du parent<input value={form.guardian} onChange={(event) => update('guardian', event.target.value)} minLength="2" required /></label><label className="field-label">Téléphone ou e-mail<input value={form.contact} onChange={(event) => update('contact', event.target.value)} required /></label></div><div className="form-two-col"><label className="field-label">Date souhaitée<input type="date" min={getLocalDate()} value={form.date} onChange={(event) => update('date', event.target.value)} required /></label><label className="field-label">Nombre d’enfants<input type="number" min="1" max="20" value={form.children} onChange={(event) => update('children', event.target.value)} required /></label></div><Feedback message={feedback} kind={feedbackKind} /><Button variant="solid-neon" className="kids-button" type="submit">Envoyer la demande <ArrowRight size={15} /></Button><small>Demande de démonstration enregistrée dans ce navigateur, sans confirmation automatique.</small></form>
      </section>
    </main>
  )
}

function KidsCard({ activity, index }) {
  return <motion.article className="kids-activity-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.35, delay: index * 0.05 }}><Link to={`/kids-zone/${activity.id}`} className="kids-activity-link"><div className="kids-activity-image"><img src={activity.image} alt="" loading="lazy" /><span className="kids-activity-icon">{activity.icon}</span></div><div className="kids-activity-copy"><span className="card-kicker">{activity.category}</span><h3>{activity.name}</h3><p>{activity.description}</p><span className="kids-activity-more">Voir cette page <ArrowRight size={13} /></span></div></Link></motion.article>
}

export function KidsActivityPage() {
  const { activityId } = useParams()
  const activity = kidsActivities.find((item) => item.id === activityId)
  if (!activity) return <NotFoundPage />
  const moreActivities = kidsActivities.filter((item) => item.id !== activity.id).slice(0, 3)

  return (
    <main className="kids-page kids-detail-page">
      <div className="page-width kids-detail-wrap"><Link to="/kids-zone" className="back-link"><ArrowLeft size={15} /> Retour à la Kids Zone</Link>
        <section className="kids-detail-hero"><img src={activity.image} alt={activity.name} /><div className="kids-detail-overlay" /><div className="kids-detail-copy"><div className="kids-pill"><span>{activity.icon}</span> {activity.category}</div><h1>{activity.name}</h1><p>{activity.description}</p><Button to="/contact" variant="solid-neon" size="lg" className="kids-button">Demander des informations <ArrowRight size={16} /></Button></div><span className="kids-detail-index">NEXUS / KIDS / {activity.id.toUpperCase()}</span></section>
        <section className="kids-detail-info"><div className="kids-detail-description"><div className="eyebrow"><span className="eyebrow-dot" /> TON AVENTURE, À TON RYTHME</div><h2>{activity.name}<br /><span>CHEZ NEXUS.</span></h2><p>{activity.detail}</p></div><div className="kids-detail-highlights"><span className="card-kicker">AU PROGRAMME</span>{activity.highlights.map((item) => <div className="kids-highlight" key={item}><Check size={15} /> {item}</div>)}<p><ShieldCheck size={14} /> Équipements et conditions d’accès à confirmer.</p></div></section>
        <section className="other-kids-activities"><div className="other-kids-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> CONTINUE L’EXPLORATION</div><h2>UNE AUTRE <span>AVENTURE ?</span></h2></div><Link to="/kids-zone" className="text-link">Toutes les activités <ArrowRight size={14} /></Link></div><div className="other-kids-grid">{moreActivities.map((item) => <Link to={`/kids-zone/${item.id}`} className="other-kids-card" key={item.id}><img src={item.image} alt="" loading="lazy" /><span>{item.icon} {item.name}</span><ArrowRight size={14} /></Link>)}</div></section>
      </div>
    </main>
  )
}

export function NotFoundPage() {
  return <main className="not-found page-width"><span className="eyebrow"><span className="eyebrow-dot" /> ERREUR 404</span><h1>GAME<br /><span>OVER?</span></h1><p>Cette page n’existe pas. Retournons dans l’arène.</p><Button variant="neon-gradient" to="/">Retour à l’accueil <ArrowRight size={15} /></Button></main>
}
