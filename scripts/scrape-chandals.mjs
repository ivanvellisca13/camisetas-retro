import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const CHANDAL_CATS = [
  { id: '5029530', label: 'Chandal y Entrenamiento' },
  { id: '4151629', label: 'Chandal y Entrenamiento' },
]

function getPrice(name) {
  const n = name.toLowerCase()
  if (n.includes('tracksuit') && (n.includes('pants') || n.includes('full') || n.includes('bottom') || n.includes('set'))) return '60€'
  if ((n.includes('jacket') || n.includes('hoodie')) && n.includes('pants')) return '60€'
  if (n.includes('tracksuit') || n.includes('jacket') || n.includes('hoodie')) return '45€'
  if (n.includes('windbreaker') && (n.includes('pants') || n.includes('set'))) return '38€'
  if (n.includes('windbreaker')) return '35€'
  return '45€'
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
    const image = match[3].replace('/small.', '/medium.')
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
          description: 'Consulta tallas y colores disponibles por WhatsApp.',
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
  console.log('🧥 Scraping chandals de kinggroupbrazil...\n')

  const outPath = path.join(__dirname, '..', 'data', 'products.json')
  const allProducts = JSON.parse(fs.readFileSync(outPath, 'utf8'))

  // Remove existing chandal entries
  const sinChandals = allProducts.filter(p => p.category !== 'Chandal y Entrenamiento')
  console.log(`Eliminadas ${allProducts.length - sinChandals.length} entradas antiguas de chandals\n`)

  const nuevos = []
  const seenIds = new Set(sinChandals.map(p => p.id))

  for (const cat of CHANDAL_CATS) {
    console.log(`\n📂 Categoría ${cat.id}`)
    const products = await scrapeCategory(cat.id, cat.label)
    for (const p of products) {
      if (!seenIds.has(p.id)) {
        seenIds.add(p.id)
        nuevos.push(p)
      }
    }
    await sleep(1000)
  }

  const final = [...sinChandals, ...nuevos]
  fs.writeFileSync(outPath, JSON.stringify(final, null, 2))
  console.log(`\n✅ Total chandals nuevos: ${nuevos.length}`)
  console.log(`💾 Total productos: ${final.length} → guardado en ${outPath}`)
}

main().catch(console.error)
