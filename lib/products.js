import productsData from '../data/products.json'

function getPrice(name) {
  const n = name.toLowerCase()
  // Cortavientos (antes que 'jacket')
  if (n.includes('windbreaker') && (n.includes('pants') || n.includes('set'))) return '38€'
  if (n.includes('windbreaker')) return '35€'
  // Chandal completo → 60€
  if (n.includes('tracksuit') && (n.includes('pants') || n.includes('full') || n.includes('bottom') || n.includes('set'))) return '60€'
  if ((n.includes('jacket') || n.includes('hoodie')) && n.includes('pants')) return '60€'
  // Chandal parte de arriba → 45€
  if (n.includes('tracksuit') || n.includes('jacket') || n.includes('hoodie') || n.includes('half zip') || n.includes('long zip') || n.includes('trench coat')) return '45€'
  // Camiseta retro → 25€
  if (n.includes('retro')) return '25€'
  // Camiseta normal → 20€
  return '20€'
}

const LIGA_TEAMS = {
  'La Liga': ['real madrid', 'barcelona', 'atletico', 'sevilla', 'valencia', 'betis',
    'villarreal', 'athletic', 'osasuna', 'getafe', 'mallorca', 'girona', 'rayo',
    'celta', 'alaves', 'las palmas', 'espanyol', 'leganes', 'valladolid', 'real sociedad',
    'granada', 'cadiz', 'deportivo', 'zaragoza', 'tenerife', 'sporting gijon',
    'malaga', 'elche', 'albacete', 'racing santander', 'racing de santander',
    'cordoba', 'oviedo', 'huesca', 'almeria', 'bilbao', 'levante', 'mirandes',
    'eibar', 'ponferradina', 'lugo', 'san sebastian', 'sporting de gijon', 'gijon',
    'recreativo', 'ceuta', 'burgos', 'hercules', 'santander', 'logrones',
    'alcorcon', 'fuenlabrada', 'pontevedra', 'ferrol', 'carthago'],
  'Premier League': ['manchester united', 'manchester city', 'man utd', 'man city', 'm-u',
    'liverpool', 'arsenal', 'chelsea', 'tottenham', 'spurs', 'newcastle', 'aston villa',
    'west ham', 'everton', 'brighton', 'nottingham', 'fulham', 'brentford',
    'crystal palace', 'wolves', 'bournemouth', 'leicester', 'southampton', 'ipswich',
    'luton', 'leeds', 'sunderland', 'sheffield', 'burnley', 'middlesbrough', 'blackburn'],
  'Serie A': ['juventus', 'ac milan', 'inter milan', 'inter ', 'napoli', 'as roma',
    ' roma ', 'lazio', 'atalanta', 'fiorentina', 'bologna', 'torino', 'udinese', 'parma',
    'sampdoria', 'como', 'genoa', 'cagliari', 'verona', 'empoli', 'monza', 'venezia',
    'lecce', 'frosinone', 'salernitana'],
  'Bundesliga': ['bayern', 'borussia', 'dortmund', 'bvb', 'rb leipzig', 'leverkusen',
    'frankfurt', 'stuttgart', 'gladbach', 'hoffenheim', 'freiburg', 'mainz',
    'werder', 'union berlin', 'schalke', 'hamburg', 'bochum', 'st. pauli', 'pauli',
    'augsburg', 'wolfsburg', 'hertha', 'koln', 'nuremberg'],
  'Ligue 1': ['psg', 'paris saint-germain', 'paris sg', 'marseille', 'lyon', 'monaco',
    'nice', 'rennes', 'lille', 'lens', 'nantes', 'montpellier', 'strasbourg',
    'bordeaux', 'saint-etienne', 'reims', 'toulouse', 'brest', 'clermont', 'metz'],
  'Eredivisie': ['ajax', 'psv', 'feyenoord', 'az alkmaar', 'utrecht', 'twente', 'az ', 'vitesse'],
  'Selecciones': ['spain', 'españa', 'france', 'germany', 'brasil', 'brazil', 'argentina',
    'portugal', 'italy', 'england', 'netherlands', 'belgium', 'croatia', 'morocco',
    'japan', 'usa', 'mexico', 'colombia', 'uruguay', 'senegal', 'nigeria', 'algeria',
    'egypt', 'south korea', 'iran', 'australia', 'ghana', 'ivory coast', 'cameroon', 'camarons',
    'world cup', 'mundial', 'peru', 'chile', 'ecuador', 'paraguay', 'venezuela',
    'denmark', 'sweden', 'norway', 'switzerland', 'austria', 'ukraine', 'poland',
    'turkey', 'greece', 'scotland', 'ireland', 'wales', 'czech', 'slovakia',
    'hungary', 'romania', 'serbia', 'albania', 'georgia', 'al nassr', 'al hilal',
    'saudi', 'qatar', 'kuwait', 'uae', 'boca juniors', 'river plate', 'flamengo',
    'palmeiras', 'corinthians', 'sao paulo', 'santos', 'america', 'guadalajara',
    'chivas', 'tigres', 'monterrey', 'club america', 'panama', 'jamaica', 'mali',
    'costa rica', 'honduras', 'el salvador', 'galatasaray', 'galata', 'fenerbahce',
    'besiktas', 'porto', 'benfica', 'sporting cp', 'celtic', 'rangers',
    'anderlecht', 'brugge', 'salzburg', 'shakhtar', 'inter miami', 'los angeles',
    'new york', 'toronto', 'atlanta', 'seattle', 'portland',
    'south africa', 'new zealand', 'canada', 'bolivia', 'curacao', 'palestine',
    'uzbekistan', 'guatemala', 'columbia', 'china', 'cabo verde', 'cape verde',
    'turkiye', 'springbok', 'saudi arabia', 'trinidad', 'ivory'],
}

function normalize(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function getLeague(name) {
  const n = normalize(name)
  if (n.includes('retro')) return 'Retro'
  for (const [liga, teams] of Object.entries(LIGA_TEAMS)) {
    if (teams.some(t => n.includes(normalize(t)))) return liga
  }
  return 'Camisetas de Fútbol'
}

function isOuterwear(name) {
  const n = name.toLowerCase()
  return n.includes('windbreaker') || n.includes('jacket') ||
         n.includes('hoodie') || n.includes('trench coat') ||
         n.includes('coat') || n.includes('anorak')
}

export function getProducts() {
  return productsData.map(p => {
    const price = getPrice(p.name)
    if (p.category === 'Camisetas de Fútbol') {
      if (isOuterwear(p.name)) return { ...p, price, category: 'Cortavientos' }
      return { ...p, price, category: getLeague(p.name) }
    }
    return { ...p, price }
  })
}

export function getCategories(products) {
  const ORDER = ['La Liga', 'Premier League', 'Serie A', 'Bundesliga', 'Ligue 1',
    'Eredivisie', 'Selecciones', 'Retro', 'Camisetas de Fútbol', 'Chandal y Entrenamiento']
  const cats = [...new Set(products.map(p => p.category).filter(Boolean))]
  cats.sort((a, b) => {
    const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b)
    if (ia === -1 && ib === -1) return a.localeCompare(b)
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  })
  return ['Todos', ...cats]
}
