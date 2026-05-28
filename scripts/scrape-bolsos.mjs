import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

// TODO: Añade aquí las cuentas Yupoo que vendan bolsos
// Ejemplo: { host: 'CUENTA_BOLSOS.x.yupoo.com', maxPages: 20, maxCats: 200, skipOtras: false }
const BAG_ACCOUNTS = [
  { host: '3293950449.x.yupoo.com', maxPages: 20, maxCats: 200, skipOtras: false },
]

function getBrand(name) {
  if (/louis\s?vuitton|\blv\b/i.test(name)) return 'Louis Vuitton'
  if (/\bgucci\b/i.test(name)) return 'Gucci'
  if (/\bchanel\b/i.test(name)) return 'Chanel'
  if (/herm[eè]s/i.test(name)) return 'Hermès'
  if (/\bprada\b/i.test(name)) return 'Prada'
  if (/\bdior\b/i.test(name)) return 'Dior'
  if (/balenciaga/i.test(name)) return 'Balenciaga'
  if (/\bfendi\b/i.test(name)) return 'Fendi'
  if (/bottega\s?veneta/i.test(name)) return 'Bottega Veneta'
  if (/burberry/i.test(name)) return 'Burberry'
  if (/givenchy/i.test(name)) return 'Givenchy'
  if (/c[eé]line/i.test(name)) return 'Céline'
  if (/saint\s?laurent|\bYSL\b/i.test(name)) return 'Saint Laurent'
  if (/\bcoach\b/i.test(name)) return 'Coach'
  if (/michael\s?kors|\bmk\b/i.test(name)) return 'Michael Kors'
  return 'Otras marcas'
}

const JUNK_NAMES = /weidian|whatsapp|wechat|discord|mulebuy|oopbuy|allchinabuy|oppbuy|telegram|instagram|twitter|facebook|youtube|tiktok/i

// Para tiendas dedicadas de bolsos: solo descartar lo que claramente NO es un bolso.
// Usar whitelist solo como ayuda, no como filtro estricto.
const IS_BAG = /\b(bag|bags|backpack|tote|handbag|purse|wallet|clutch|pouch|satchel|briefcase|bolso|cartera|bolsa|baguette|hobo|bucket|shoulder|crossbody|flap)\b/i
const IS_BAG_BRAND = /\b(louis\s?vuitton|\blv\b|gucci|chanel|herm[eè]s|prada|dior|balenciaga|fendi|bottega|burberry|givenchy|c[eé]line|saint\s?laurent|\bysl\b|coach|michael\s?kors|\bmk\b|goyard|loewe|chloe|delvaux|valentino|miu\s?miu|versace)\b/i
const NOT_BAG = /\b(shoe|shoes|sneaker|sneakers|boot|boots|trainer|trainers|watch|watches|reloj|relojes|jacket|hoodie|shirt|pants|jeans|dress|socks|hat|cap|sunglasses|glasses|belt|perfume)\b/i

function isJunkProduct(title) {
  if (JUNK_NAMES.test(title)) return true
  if (NOT_BAG.test(title)) return true   // claramente no es un bolso
  if (IS_BAG.test(title)) return false   // tiene palabra de bolso → pasa
  if (IS_BAG_BRAND.test(title)) return false  // es marca de lujo → probablemente bolso
  return false  // tienda dedicada: dar el beneficio de la duda
}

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
  const pattern = /class="album__main"\s+title="([^"]+)"\s+href="\/albums\/(\d+)[^"]*"[\s\S]{0,600}?data-src="(https:\/\/photo\.yupoo\.com\/[^"]+)"/g
  let match
  while ((match = pattern.exec(html)) !== null) {
    const image = match[3].replace('/small.', '/medium.')
    albums.push({ title: match[1], id: match[2], image })
  }
  return albums
}

async function getCategories(host) {
  try {
    const html = await fetchHTML(`https://${host}/categories`)
    const catIds = []
    const pattern = /href="\/categories\/(\d+)[^"]*"/g
    let m
    while ((m = pattern.exec(html)) !== null) {
      catIds.push(m[1])
    }
    return [...new Set(catIds)]
  } catch {
    return []
  }
}

async function scrapePagedUrl(baseUrl, seen, maxPages = 999, skipOtras = false) {
  const products = []
  let page = 1

  while (page <= maxPages) {
    const url = `${baseUrl}${baseUrl.includes('?') ? '&' : '?'}page=${page}`
    process.stdout.write(`    pág ${page}...`)

    try {
      const html = await fetchHTML(url)
      const albums = parseAlbums(html)

      if (albums.length === 0) { console.log(' vacía, fin.'); break }

      let added = 0
      for (const a of albums) {
        if (seen.has(a.id)) continue
        seen.add(a.id)
        if (isJunkProduct(a.title)) continue
        const brand = getBrand(a.title)
        if (skipOtras && brand === 'Otras marcas') continue
        products.push({
          id: `bol_${a.id}`,
          name: a.title,
          price: 'Consultar precio',
          category: brand,
          type: 'bolso',
          image: a.image,
          description: 'Consulta disponibilidad y precio por WhatsApp.',
        })
        added++
      }
      console.log(` +${added}`)
      if (albums.length < 48) break
      page++
      await sleep(500)
    } catch (err) {
      console.log(` Error: ${err.message}`)
      break
    }
  }
  if (page > maxPages) console.log(`    → límite de ${maxPages} páginas alcanzado`)
  return products
}

async function scrapeAccount({ host, maxPages, maxCats, skipOtras }) {
  console.log(`\n👜 ${host}`)
  const seen = new Set()
  const products = []

  const catIds = await getCategories(host)
  if (catIds.length > 0) {
    const limited = catIds.slice(0, maxCats)
    console.log(`  → ${catIds.length} categorías encontradas (procesando ${limited.length})`)
    for (const id of limited) {
      const url = `https://${host}/categories/${id}`
      const items = await scrapePagedUrl(url, seen, maxPages, skipOtras)
      products.push(...items)
      await sleep(400)
    }
  }

  console.log(`  → Rastreando /albums...`)
  const fromAlbums = await scrapePagedUrl(`https://${host}/albums`, seen, maxPages, skipOtras)
  products.push(...fromAlbums)

  return products
}

async function main() {
  if (BAG_ACCOUNTS.length === 0) {
    console.error('❌ No hay cuentas Yupoo configuradas.')
    console.error('   Edita BAG_ACCOUNTS en scripts/scrape-bolsos.mjs y añade las cuentas.')
    process.exit(1)
  }

  console.log('👜 Scraping bolsos desde múltiples cuentas Yupoo...\n')
  const all = []
  const globalSeen = new Set()

  for (const account of BAG_ACCOUNTS) {
    const items = await scrapeAccount(account)
    for (const p of items) {
      if (!globalSeen.has(p.id)) {
        globalSeen.add(p.id)
        all.push(p)
      }
    }
    await sleep(800)
  }

  const byBrand = {}
  for (const p of all) {
    byBrand[p.category] = (byBrand[p.category] || 0) + 1
  }
  console.log('\n📊 Resumen por marca:')
  Object.entries(byBrand).sort((a, b) => b[1] - a[1]).forEach(([brand, count]) => {
    console.log(`  ${brand}: ${count}`)
  })

  console.log(`\n✅ Total bolsos: ${all.length}`)
  const outPath = path.join(__dirname, '..', 'data', 'bolsos.json')
  fs.writeFileSync(outPath, JSON.stringify(all, null, 2))
  console.log(`💾 Guardado en ${outPath}`)
}

main().catch(console.error)
