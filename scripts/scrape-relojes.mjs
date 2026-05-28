import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

// TODO: Añade aquí las cuentas Yupoo que vendan relojes
// Ejemplo: { host: 'CUENTA_RELOJES.x.yupoo.com', maxPages: 20, maxCats: 200, skipOtras: false }
const WATCH_ACCOUNTS = [
  { host: '117034687.x.yupoo.com', maxPages: 20, maxCats: 200, skipOtras: false },
]

function getBrand(name) {
  // English names
  if (/rolex/i.test(name)) return 'Rolex'
  if (/patek\s?philippe/i.test(name)) return 'Patek Philippe'
  if (/audemars|royal\s?oak/i.test(name)) return 'Audemars Piguet'
  if (/\bcartier\b/i.test(name)) return 'Cartier'
  if (/\bomega\b/i.test(name)) return 'Omega'
  if (/richard\s?mille|\brm\s?\d/i.test(name)) return 'Richard Mille'
  if (/\bhublot\b/i.test(name)) return 'Hublot'
  if (/\biwc\b/i.test(name)) return 'IWC'
  if (/panerai/i.test(name)) return 'Panerai'
  if (/\btutor\b|\btudon\b|\btudor\b/i.test(name)) return 'Tudor'
  if (/tag\s?heuer/i.test(name)) return 'TAG Heuer'
  if (/breitling/i.test(name)) return 'Breitling'
  if (/longines/i.test(name)) return 'Longines'
  // Chinese names (nombres chinos de marcas de relojes)
  if (/劳力士/.test(name)) return 'Rolex'
  if (/百达翡丽|百\.达翡丽|百达翡\.丽|百达·翡丽|百达\.\.\s*翡丽/.test(name)) return 'Patek Philippe'
  if (/爱彼|\bAP\b|AP·/.test(name)) return 'Audemars Piguet'
  if (/卡地亚/.test(name)) return 'Cartier'
  if (/欧米茄|欧米·茄/.test(name)) return 'Omega'
  if (/理查德米勒/.test(name)) return 'Richard Mille'
  if (/宇舶|恒宝/.test(name)) return 'Hublot'
  if (/万国/.test(name)) return 'IWC'
  if (/沛纳海/.test(name)) return 'Panerai'
  if (/帝陀|帝舵/.test(name)) return 'Tudor'
  if (/豪雅/.test(name)) return 'TAG Heuer'
  if (/百年灵/.test(name)) return 'Breitling'
  if (/浪琴/.test(name)) return 'Longines'
  return 'Otras marcas'
}

const JUNK_NAMES = /weidian|whatsapp|wechat|discord|mulebuy|oopbuy|allchinabuy|oppbuy|telegram|instagram|twitter|facebook|youtube|tiktok/i

// Palabras que indican reloj
const IS_WATCH = /\b(watch|watches|reloj|relojes|timepiece|chronograph|wristwatch|quartz|automatic|mechanical|submariner|datejust|daytona|nautilus|speedmaster|seamaster|santos|tank\s+watch)\b/i
// Palabras que claramente NO son relojes
const NOT_WATCH = /\b(bag|bags|backpack|tote|handbag|purse|sneaker|shoe|shoes|boot|boots|trainer|jacket|coat|hoodie|jeans|dress|shirt|pants|shorts)\b/i

function isJunkProduct(title) {
  if (JUNK_NAMES.test(title)) return true
  if (IS_WATCH.test(title)) return false
  return NOT_WATCH.test(title)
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

const brandCounters = {}
function cleanName(brand) {
  brandCounters[brand] = (brandCounters[brand] || 0) + 1
  return `${brand} #${brandCounters[brand]}`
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
          id: `rel_${a.id}`,
          name: cleanName(brand),
          price: 'Consultar precio',
          category: brand,
          type: 'reloj',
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
  console.log(`\n⌚ ${host}`)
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
  if (WATCH_ACCOUNTS.length === 0) {
    console.error('❌ No hay cuentas Yupoo configuradas.')
    console.error('   Edita WATCH_ACCOUNTS en scripts/scrape-relojes.mjs y añade las cuentas.')
    process.exit(1)
  }

  console.log('⌚ Scraping relojes desde múltiples cuentas Yupoo...\n')
  const all = []
  const globalSeen = new Set()

  for (const account of WATCH_ACCOUNTS) {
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

  console.log(`\n✅ Total relojes: ${all.length}`)
  const outPath = path.join(__dirname, '..', 'data', 'relojes.json')
  fs.writeFileSync(outPath, JSON.stringify(all, null, 2))
  console.log(`💾 Guardado en ${outPath}`)
}

main().catch(console.error)
