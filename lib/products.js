import productsData from '../data/products.json'

const EXTRA_TALLA_PRICES = { '2XL': 2, '3XL': 3, '4XL': 4 }

// Devuelve true si el producto pertenece a una temporada anterior a la actual (25/26)
function isRetroSeason(name) {
  const match = name.match(/\b(\d{2})[-\/]\d{2,4}\b/)
  if (!match) return false
  const startYear = parseInt(match[1], 10)
  // Años 00-24 → temporadas 2000/01 a 2024/25 → retro
  // Años 50-99 → temporadas históricas (1950s-1990s) → retro
  // Años 25-26+ → temporada actual o futura → no retro
  return startYear < 25 || startYear >= 50
}

function getPrice(name, category) {
  const n = name.toLowerCase()

  if (category === 'Niños' || n.includes('kids') || n.includes('youth')) return '15€'

  if (n.includes('windbreaker') && (n.includes('pants') || n.includes('set'))) return '38€'
  if (n.includes('windbreaker')) return '35€'

  if (n.includes('tracksuit') && (n.includes('pants') || n.includes('full') || n.includes('bottom') || n.includes('set'))) return '60€'
  if ((n.includes('jacket') || n.includes('hoodie')) && n.includes('pants')) return '60€'

  if (n.includes('tracksuit') || n.includes('jacket') || n.includes('hoodie') || n.includes('half zip') || n.includes('long zip') || n.includes('trench coat')) return '45€'

  if (n.includes('retro') || isRetroSeason(name)) return '25€'

  return '20€'
}

const LIGA_TEAMS = {
  'La Liga': ['real madrid', 'barcelona', 'atletico', 'sevilla', 'valencia', 'betis',
    'villarreal', 'athletic', 'osasuna', 'getafe', 'mallorca', 'girona', 'rayo',
    'celta', 'alaves', 'las palmas', 'espanyol', 'leganes', 'valladolid', 'real sociedad',
    'granada', 'cadiz', 'deportivo', 'zaragoza', 'tenerife', 'sporting gijon',
    'malaga', 'elche', 'albacete', 'racing santander', 'oviedo', 'huesca', 'almeria',
    'bilbao', 'levante', 'eibar', 'burgos', 'alcorcon', 'fuenlabrada'],
  'Premier League': ['manchester united', 'manchester city', 'man utd', 'man city', 'm-u',
    'liverpool', 'arsenal', 'chelsea', 'tottenham', 'spurs', 'newcastle', 'aston villa',
    'west ham', 'everton', 'brighton', 'nottingham', 'fulham', 'brentford',
    'crystal palace', 'wolves', 'bournemouth', 'leicester', 'southampton', 'ipswich',
    'leeds', 'sunderland', 'sheffield', 'burnley'],
  'Serie A': ['juventus', 'ac milan', 'inter milan', 'inter ', 'napoli', 'as roma',
    ' roma ', 'lazio', 'atalanta', 'fiorentina', 'bologna', 'torino', 'udinese', 'parma',
    'como', 'genoa', 'cagliari', 'verona', 'empoli', 'monza', 'venezia', 'lecce'],
  'Bundesliga': ['bayern', 'borussia', 'dortmund', 'bvb', 'rb leipzig', 'leverkusen',
    'frankfurt', 'stuttgart', 'gladbach', 'hoffenheim', 'freiburg', 'mainz',
    'werder', 'union berlin', 'schalke', 'hamburg', 'bochum', 'st. pauli',
    'augsburg', 'wolfsburg'],
  'Ligue 1': ['psg', 'paris saint-germain', 'paris sg', 'marseille', 'lyon', 'monaco',
    'nice', 'rennes', 'lille', 'lens', 'nantes', 'montpellier', 'strasbourg',
    'saint-etienne', 'reims', 'toulouse', 'brest'],
  'Eredivisie': ['ajax', 'psv', 'feyenoord', 'az alkmaar', 'utrecht', 'twente', 'vitesse'],
  'Selecciones': ['spain', 'españa', 'france', 'germany', 'brasil', 'brazil', 'argentina',
    'portugal', 'italy', 'england', 'netherlands', 'belgium', 'croatia', 'morocco',
    'japan', 'usa', 'mexico', 'colombia', 'uruguay', 'senegal', 'nigeria', 'algeria',
    'egypt', 'south korea', 'australia', 'ghana', 'cameroon', 'world cup', 'mundial',
    'peru', 'chile', 'ecuador', 'paraguay', 'venezuela', 'denmark', 'sweden', 'norway',
    'switzerland', 'austria', 'ukraine', 'poland', 'turkey', 'greece', 'scotland',
    'ireland', 'wales', 'czech', 'hungary', 'romania', 'serbia', 'albania', 'georgia',
    'al nassr', 'al hilal', 'saudi', 'boca juniors', 'river plate', 'flamengo',
    'palmeiras', 'corinthians', 'sao paulo', 'santos', 'chivas', 'tigres', 'monterrey',
    'club america', 'galatasaray', 'fenerbahce', 'besiktas', 'porto', 'benfica',
    'sporting cp', 'celtic', 'rangers', 'inter miami', 'new zealand', 'canada',
    'panama', 'costa rica', 'springbok', 'palestine', 'china'],
}

function normalize(s) {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function getLeague(name) {
  const n = normalize(name)
  if (n.includes('retro') || isRetroSeason(name)) return 'Retro'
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

const JERSEY_LEAGUES = ['La Liga', 'Premier League', 'Serie A', 'Bundesliga', 'Ligue 1', 'Eredivisie', 'Selecciones', 'Retro', 'Camisetas de Fútbol']

export function getProducts() {
  const jerseys = productsData.map(p => {
    const price = getPrice(p.name, p.category)

    if (p.category === 'Niños') return { ...p, price }

    // Cualquier producto de liga que sea cortavientos/chandal → mover a Cortavientos
    if (JERSEY_LEAGUES.includes(p.category) && isOuterwear(p.name)) {
      return { ...p, price, category: 'Cortavientos' }
    }

    if (p.category === 'Camisetas de Fútbol') {
      return { ...p, price, category: getLeague(p.name) }
    }

    // Si es una camiseta de liga con temporada anterior → moverla a Retro
    if (JERSEY_LEAGUES.includes(p.category) && isRetroSeason(p.name)) {
      return { ...p, price, category: 'Retro' }
    }

    return { ...p, price }
  })

  return jerseys
}

export { EXTRA_TALLA_PRICES }

