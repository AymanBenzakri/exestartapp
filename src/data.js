export const zones = [
  {
    id: 'playstation',
    name: 'PlayStation Arena',
    category: 'CONSOLE GAMING',
    description: 'Les plus grands jeux, sur PS5 et écrans 4K. À toi de jouer.',
    detail:
      'Installe-toi dans un espace privé, équipé des dernières consoles PlayStation, de manettes pro et d’écrans 4K. Idéal pour les duels, les soirées entre amis et les grandes finales.',
    rate: 80,
    image:
      'https://images.unsplash.com/photo-1603481546238-487240415921?auto=format&fit=crop&w=1200&q=85',
    icon: '🎮',
    tag: 'LE PLUS POPULAIRE',
    equipment: ['PlayStation 5 et PS4', 'Écran 4K 55″', 'Manettes DualSense', 'Jusqu’à 4 joueurs'],
    games: ['EA SPORTS FC 27', 'Mortal Kombat 1', 'Gran Turismo 7', 'Call of Duty'],
  },
  {
    id: 'pc',
    name: 'PC Battle Station',
    category: 'PC GAMING',
    description: 'Du matériel de compétition pour jouer sans compromis.',
    detail:
      'Des PC haute performance prêts pour le jeu compétitif : fluidité, précision et confort dans un espace pensé pour les longues sessions.',
    rate: 100,
    image:
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=85',
    icon: '⌨️',
    tag: '240 HZ',
    equipment: ['PC gaming RTX', 'Écran 240 Hz', 'Clavier mécanique', 'Casque surround'],
    specification: 'PC gaming haute performance avec carte graphique RTX, écran 240 Hz, clavier mécanique et casque surround. Configuration exacte à confirmer sur place.',
    games: ['Valorant', 'Counter-Strike 2', 'Fortnite', 'Apex Legends', 'League of Legends'],
  },
  {
    id: 'racing',
    name: 'Velocity Racing',
    category: 'SIMULATEUR',
    description: 'Prends le volant. Le circuit t’attend.',
    detail:
      'Un cockpit de course immersif avec volant à retour de force, pédalier et siège baquet. Sens chaque virage comme si tu y étais.',
    rate: 140,
    image:
      'https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1200&q=85',
    icon: '🏎️',
    tag: 'IMMERSIF',
    equipment: ['Volant à retour de force', 'Pédalier pro', 'Siège baquet', 'Écran panoramique'],
    games: ['Forza Horizon 5', 'Assetto Corsa', 'F1'],
  },
  {
    id: 'vr',
    name: 'Nexus VR Lab',
    category: 'RÉALITÉ VIRTUELLE',
    description: 'Change de dimension avec des expériences VR immersives.',
    detail:
      'Explore de nouveaux mondes en réalité virtuelle. Notre équipe t’accompagne pour choisir ton expérience et t’équiper.',
    rate: 120,
    image:
      'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=85',
    icon: '🥽',
    tag: 'NOUVEAU',
    equipment: ['Casque VR autonome', 'Zone de jeu sécurisée', 'Sélection d’expériences', 'Briefing inclus'],
    games: ['Beat Saber', 'Job Simulator', 'The Lab'],
  },
  {
    id: 'arcade',
    name: 'Retro Arcade',
    category: 'ARCADE',
    description: 'Les classiques, les défis et les meilleurs scores.',
    detail:
      'Retrouve les jeux qui ont marqué les générations et bats les records du club dans une ambiance arcade néon.',
    rate: 60,
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=85',
    icon: '🕹️',
    tag: 'CLASSIQUE',
    equipment: ['Bornes arcade', 'Jeux rétro', 'Mode multijoueur', 'Classement du club'],
    games: ['Pac-Man', 'Street Fighter II', 'Metal Slug', 'Time Crisis'],
    highScores: [
      { player: 'PixelFox', game: 'Pac-Man', score: '32 450 pts' },
      { player: 'Nova', game: 'Street Fighter II', score: '12 victoires' },
      { player: 'Rex', game: 'Metal Slug', score: '28 100 pts' },
    ],
  },
  {
    id: 'billiards',
    name: 'The Cue Lounge',
    category: 'BILLARD',
    description: 'Une table pro, une partie entre amis, à toi de choisir.',
    detail:
      'Des tables entretenues et un espace convivial pour jouer tranquillement ou organiser un match entre amis.',
    rate: 90,
    image:
      'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=1200&q=85',
    icon: '🎱',
    tag: 'ENTRE AMIS',
    equipment: ['Table professionnelle', 'Queues et accessoires', 'Jusqu’à 4 joueurs', 'Tournois du club'],
  },
  {
    id: 'cafe',
    name: 'Level Up Café',
    category: 'CAFÉ & DÉTENTE',
    description: 'Recharge tes batteries entre deux parties.',
    detail:
      'Une pause bien méritée dans un espace détente où tu peux te retrouver autour de boissons fraîches et de snacks.',
    rate: 50,
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85',
    icon: '☕',
    tag: 'CHILL ZONE',
    equipment: ['Espace détente', 'Boissons fraîches', 'Snacks', 'Wi-Fi haut débit'],
  },
  {
    id: 'store',
    name: 'Nexus Gear Store',
    category: 'BOUTIQUE',
    description: 'Le gear qu’il te faut pour passer au niveau supérieur.',
    detail:
      'Découvre une sélection d’accessoires gaming. Les commandes de cette démonstration sont simulées et ne donnent lieu à aucun paiement.',
    rate: 0,
    image:
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1200&q=85',
    icon: '🎧',
    tag: 'GEAR UP',
    equipment: ['Manettes', 'Casques', 'Claviers mécaniques', 'Accessoires gaming'],
  },
]

export const products = [
  {
    id: 'headset',
    name: 'Pulse Wireless Headset',
    category: 'AUDIO',
    price: 890,
    image:
      'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85',
    badge: 'BEST SELLER',
  },
  {
    id: 'controller',
    name: 'Phantom Pro Controller',
    category: 'MANETTES',
    price: 690,
    image:
      'https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=900&q=85',
    badge: 'NOUVEAU',
  },
  {
    id: 'keyboard',
    name: 'Mecha 75 Keyboard',
    category: 'CLAVIERS',
    price: 1090,
    image:
      'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85',
    badge: '',
  },
  {
    id: 'mouse',
    name: 'Phantom X Gaming Mouse',
    category: 'ACCESSOIRES',
    price: 490,
    image:
      'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85',
    badge: '',
  },
]

export const cafeMenu = [
  {
    id: 'cafe-iced-latte',
    name: 'Iced Level-Up Latte',
    category: 'BOISSONS',
    description: 'Café glacé, lait et une touche vanillée.',
    price: 35,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
  {
    id: 'cafe-mocha',
    name: 'Nexus Mocha',
    category: 'BOISSONS',
    description: 'Espresso, chocolat et lait onctueux.',
    price: 40,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
  {
    id: 'cafe-lemonade',
    name: 'Pixel Lemonade',
    category: 'BOISSONS',
    description: 'Limonade fraîche maison.',
    price: 25,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd7?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
  {
    id: 'cafe-fries',
    name: 'Combo Respawn',
    category: 'SNACKS',
    description: 'Frites croustillantes et sauce au choix.',
    price: 45,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
  {
    id: 'cafe-wrap',
    name: 'GG Chicken Wrap',
    category: 'SNACKS',
    description: 'Wrap au poulet, salade et sauce légère.',
    price: 65,
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
  {
    id: 'cafe-cookie',
    name: 'Critical Hit Cookie',
    category: 'DOUCEURS',
    description: 'Cookie généreux aux pépites de chocolat.',
    price: 20,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85',
    kind: 'cafe',
  },
]

export const memberships = [
  {
    id: 'basic',
    name: 'Starter',
    price: 0,
    description: 'Pour découvrir le club à ton rythme.',
    perks: ['Accès aux espaces gaming', 'Tarifs standards', 'Points de fidélité'],
  },
  {
    id: 'premium',
    name: 'Pro Player',
    price: 190,
    description: 'Pour celles et ceux qui jouent souvent.',
    perks: ['-10 % sur les sessions', 'Réservation prioritaire', 'Points bonus'],
    featured: true,
  },
  {
    id: 'vip',
    name: 'Elite',
    price: 390,
    description: 'L’expérience Nexus sans limites.',
    perks: ['-20 % sur les sessions', 'Accès prioritaire', 'Récompenses exclusives'],
  },
]

export const tournaments = [
  {
    id: 'fc-night',
    name: 'Nexus FC Night',
    game: 'FC 27',
    date: '12 DÉC',
    time: '18:30',
    spots: 16,
    prize: 'Bon d’achat club',
    image:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'apex-open',
    name: 'Apex Open',
    game: 'Apex Legends',
    date: '18 DÉC',
    time: '19:00',
    spots: 24,
    prize: 'Gear gaming',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'mk-clash',
    name: 'Mortal Kombat Clash',
    game: 'Mortal Kombat',
    date: '21 DÉC',
    time: '17:00',
    spots: 16,
    prize: 'Entrées offertes',
    image:
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85',
  },
]

export const kidsActivities = [
  {
    id: 'slides',
    name: 'Mini toboggans',
    category: 'BOUGE & RIGOLE',
    description: 'Des petits parcours pour grimper, glisser et recommencer.',
    detail:
      'Un espace de motricité avec des mini-parcours et des toboggans adaptés au concept Kids Zone. Les équipements réels et leurs règles d’utilisation devront être confirmés sur place.',
    highlights: ['Mini parcours à explorer', 'Toboggans pour s’amuser', 'Pause accompagnée entre les jeux'],
    image:
      'https://images.unsplash.com/photo-1564429238817-393bd4286b2d?auto=format&fit=crop&w=1000&q=85',
    icon: '🛝',
  },
  {
    id: 'ball-pit',
    name: 'Piscine à balles',
    category: 'PLONGE DANS LE JEU',
    description: 'Un espace coloré pour sauter, jouer et s’inventer des histoires.',
    detail:
      'Une piscine à balles colorée pensée comme un coin de jeu libre, où les enfants peuvent inventer leurs propres aventures sous la présence de leur accompagnant.',
    highlights: ['Jeu libre et imagination', 'Univers coloré', 'Activité à partager en famille'],
    image:
      'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1000&q=85',
    icon: '🔵',
  },
  {
    id: 'games',
    name: 'Jeux pour enfants',
    category: 'JEUX & DÉCOUVERTES',
    description: 'Des jeux adaptés pour découvrir, partager et s’amuser ensemble.',
    detail:
      'Des jeux ludiques pour manipuler, explorer et jouer ensemble. La sélection pourra évoluer selon les envies des familles et les équipements disponibles.',
    highlights: ['Jeux de découverte', 'Jeux à partager', 'Activités calmes ou dynamiques'],
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85',
    icon: '🧸',
  },
  {
    id: 'workshops',
    name: 'Ateliers créatifs',
    category: 'TRAVAUX MANUELS',
    description: 'Construire, dessiner et laisser libre cours à son imagination.',
    detail:
      'Un coin créatif pour dessiner, construire et bricoler. Les ateliers et matériaux proposés seront définis selon les séances et la disponibilité.',
    highlights: ['Dessin et coloriage', 'Construction et bricolage', 'Petites créations à emporter'],
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85',
    icon: '🎨',
  },
  {
    id: 'stories',
    name: 'Histoires & contes',
    category: 'PETIT MOMENT CALME',
    description: 'Des histoires à écouter et des mondes merveilleux à imaginer.',
    detail:
      'Un espace tranquille pour écouter des histoires, feuilleter des livres et inventer des mondes. Un moment plus calme au milieu des jeux.',
    highlights: ['Histoires et contes', 'Coin lecture', 'Pause calme en famille'],
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=85',
    icon: '📚',
  },
]
