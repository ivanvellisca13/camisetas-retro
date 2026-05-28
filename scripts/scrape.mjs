import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const CATEGORIES = [
  { id: '4096075', label: 'La Liga' },
  { id: '4973196', label: 'Premier League' },
  { id: '4973198', label: 'Serie A' },
  { id: '4973201', label: 'Bundesliga' },
  { id: '4974093', label: 'Ligue 1' },
  { id: '4973197', label: 'Eredivisie' },
  { id: '4974113', label: 'Selecciones' },
  { id: '5063963', label: 'Selecciones' },  // World Cup 2026
  { id: '4974100', label: 'Retro' },
  { id: '5029530', label: 'Chandal y Entrenamiento' },
  { id: '4536617', label: 'Niños' },
]

// Devuelve true si el producto pertenece a una temporada anterior a la actual (25/26)
function isRetroSeason(name) {
  const match = name.match(/\b(\d{2})[-/]\d{2,4}\b/)
  if (!match) return false
  const startYear = parseInt(match[1], 10)
  return startYear < 25 || startYear >= 50
}

function getPrice(name) {
  const n = name.toLowerCase()
  // Camiseta niños (tallas 16-28) → 15€
  if (n.includes('kids') || n.includes('youth') || n.includes('kit kids')) return '15€'
  // Chandal completo (arriba + abajo) → 60€
  if (n.includes('tracksuit') && (n.includes('pants') || n.includes('full') || n.includes('bottom'))) return '60€'
  if ((n.includes('jacket') || n.includes('hoodie')) && n.includes('pants')) return '60€'
  // Chandal solo parte de arriba → 45€
  if (n.includes('tracksuit') || n.includes('jacket') || n.includes('hoodie')) return '45€'
  // Cortavientos
  if (n.includes('windbreaker') && n.includes('pants')) return '38€'
  if (n.includes('windbreaker')) return '35€'
  // Camiseta retro (por nombre o por temporada anterior) → 25€
  if (n.includes('retro') || isRetroSeason(name)) return '25€'
  // Camiseta normal → 20€
  return '20€'
}

const sleep = ms => new Promise(r => setTimeout(r, ms))

function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
      }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return fetchHTML(res.headers.location).then(resolve).catch(reject)
      }
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => resolve(data))
    })
    req.on('error', reject)
    req.setTimeout(15000, () => { req.destroy(); reject(new Error('Timeout')) })
  })
}

function parseAlbums(html) {
  const albums = []
  const pattern = /class="album__main"\s+title="([^"]+)"\s+href="\/albums\/(\d+)[^"]*"[\s\S]{0,500}?data-src="(https:\/\/photo\.yupoo\.com\/kinggroupbrazil\/[^"]+)"/g
  let match
  while ((match = pattern.exec(html)) !== null) {
    const image = match[3].replace('/small.', '/medium.').replace('/small.', '/medium.')
    albums.push({ title: match[1], id: match[2], image })
  }
  return albums
}

async function scrapeCategory(id, label) {
  const products = []
  const seen = new Set()
  let page = 1

  while (true) {
    const url = `https://kinggroupbrazil.x.yupoo.com/categories/${id}?page=${page}`
    process.stdout.write(`  Pág ${page}...`)

    try {
      const html = await fetchHTML(url)
      const albums = parseAlbums(html)

      if (albums.length === 0) { console.log(' vacía, fin.'); break }

      let added = 0
      for (const a of albums) {
        if (seen.has(a.id)) continue
        seen.add(a.id)
        products.push({
          id: a.id,
          name: a.title,
          price: getPrice(a.title),
          category: label,
          image: a.image,
          description: `Consulta tallas y colores disponibles por WhatsApp.`,
        })
        added++
      }
      console.log(` +${added} (total: ${products.length})`)
      if (albums.length < 48) break
      page++
      await sleep(600)
    } catch (err) {
      console.log(` Error: ${err.message}`)
      break
    }
  }
  return products
}

async function main() {
  console.log('🔍 Scraping Yupoo de kinggroupbrazil...\n')
  const all = []
  const seenIds = new Set()

  for (const cat of CATEGORIES) {
    console.log(`\n📂 ${cat.label} (cat ${cat.id})`)
    const products = await scrapeCategory(cat.id, cat.label)
    for (const p of products) {
      if (!seenIds.has(p.id)) { seenIds.add(p.id); all.push(p) }
    }
    await sleep(1000)
  }

  console.log(`\n✅ Total: ${all.length} productos`)
  const outDir = path.join(__dirname, '..', 'data')
  fs.mkdirSync(outDir, { recursive: true })
  const outPath = path.join(outDir, 'products.json')
  fs.writeFileSync(outPath, JSON.stringify(all, null, 2))
  console.log(`💾 Guardado en ${outPath}`)
}

main().catch(console.error)
