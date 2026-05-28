import https from 'https'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Cuentas Yupoo de zapatillas
// maxPages: límite de páginas por categoría (evita scraping infinito en tiendas generales)
// maxCats: límite de categorías a procesar (para cuentas con cientos de categorías)
// skipOtras: si true, descarta productos sin marca conocida (tiendas con mucho relleno)
const SNEAKER_ACCOUNTS = [
  { host: 'wojiushi7up.x.yupoo.com',  maxPages: 20, maxCats: 200, skipOtras: false },
  { host: '158sir.x.yupoo.com',       maxPages: 20, maxCats: 200, skipOtras: false },
  { host: 'shopping007.x.yupoo.com',  maxPages: 5,  maxCats: 60,  skipOtras: true  },
  { host: '479401164.x.yupoo.com',    maxPages: 5,  maxCats: 60,  skipOtras: true  },
  { host: 'lol2021.x.yupoo.com',      maxPages: 3,  maxCats: 50,  skipOtras: true  },
  { host: 'jinlaifu888.x.yupoo.com',  maxPages: 20, maxCats: 200, skipOtras: false },
]

// Detecta la marca desde el nombre del producto (inglés/chino mezclado)
function getBrand(name) {
  const n = name.toLowerCase()

  // Jordan antes que Nike (más específico)
  if (/jordan|air jordan|\baj\s?\d|travis scott/i.test(name)) return 'Air Jordan'

  if (/\bnike\b|air force|af\s?1|air max|air zoom|dunk\b|flyknit|sb dunk|nike sb|vapormax|metcon|cortez|blazer|react/i.test(name)) return 'Nike'

  if (/adidas|\byeezy\b|\bnmd\b|ultra\s?boost|samba\b|gazelle|campus\b|\bforum\b|superstar|stan smith|ozweego|ozelia|adimatic/i.test(name)) return 'Adidas'

  if (/new balance|\bnb\b(?!\s*yuan)|\b990\b|\b550\b|\b574\b|\b1906\b|\b2002\b|\b327\b|\b998\b/i.test(name)) return 'New Balance'

  if (/balenciaga|triple\s?s|track\s?\d|speed\s?runner/i.test(name)) return 'Balenciaga'

  if (/\bdior\b|\bb\d\d\b|dior\s+homme/i.test(name)) return 'Dior'

  if (/louis\s?vuitton|\blv\b|archlight|run\s?away|trainer\s+lv/i.test(name)) return 'Louis Vuitton'

  if (/herm[eè]s/i.test(name)) return 'Hermès'

  if (/salomon|xa\s?pro|xt-?\d|speedcross/i.test(name)) return 'Salomon'

  if (/asics|gel-|\bonitsuka\b/i.test(name)) return 'Asics'

  if (/\bpuma\b/i.test(name)) return 'Puma'

  if (/reebok|classic\s+leather/i.test(name)) return 'Reebok'

  if (/converse|chuck\s?taylor|all\s?star/i.test(name)) return 'Converse'

  if (/\bvans\b|old\s?skool|sk8/i.test(name)) return 'Vans'

  if (/\bnorda\b/i.test(name)) return 'Norda'

  if (/\bgucci\b/i.test(name)) return 'Gucci'

  if (/off.?white/i.test(name)) return 'Off-White'

  if (/stone\s?island/i.test(name)) return 'Stone Island'

  if (/birkenstock/i.test(name)) return 'Birkenstock'

  if (/\bkobe\b|\blebron\b|\bkyrie\b|kd\s?\d|basketball/i.test(name)) return 'Nike Basketball'

  if (/moncler/i.test(name)) return 'Moncler'

  return 'Otras marcas'
}

const JUNK_NAMES = /weidian|whatsapp|wechat|discord|mulebuy|oopbuy|allchinabuy|oppbuy|telegram|instagram|twitter|facebook|youtube|tiktok/i

const NOT_SHOE = /\b(bag|bags|backpack|tote|handbag|purse|luggage|suitcase|wallet|belt|watch|glasses|sunglasses|necklace|bracelet|ring|earring|perfume|toy|figure|poster|pillow|cushion|blanket|scarf|gloves?|umbrella|phone\s*case|keychain)\b/i
const CLOTHING = /\b(jacket|coat|hoodie|sweatshirt|jeans|dress)\b/i
const IS_SHOE = /\b(sneaker|shoe|boot|sandal|slipper|trainer|runner|basketball|low|high|mid|retro|dunk|force|max|zoom|react|boost|yeezy|jordan|air|飞|篮球|跑步|运动|球鞋|跑鞋|拖鞋)\b/i

function isJunkProduct(title) {
  if (JUNK_NAMES.test(title)) return true
  if (IS_SHOE.test(title)) return false
  return NOT_SHOE.test(title) || CLOTHING.test(title)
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
  // Patrón genérico para cualquier cuenta Yupoo
  const pattern = /class="album__main"\s+title="([^"]+)"\s+href="\/albums\/(\d+)[^"]*"[\s\S]{0,600}?data-src="(https:\/\/photo\.yupoo\.com\/[^"]+)"/g
  let match
  while ((match = pattern.exec(html)) !== null) {
    const image = match[3].replace('/small.', '/medium.')
    albums.push({ title: match[1], id: match[2], image })
  }
  return albums
}

// Obtiene todas las IDs de categoría de una cuenta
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

// Raspa todos los álbumes de una URL con paginación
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
          id: `zap_${a.id}`,
          name: a.title,
          price: 'Consultar precio',
          category: brand,
          type: 'zapatilla',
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
  console.log(`\n📦 ${host}`)
  const seen = new Set()
  const products = []

  // 1. Intentar por categorías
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

  // 2. Siempre también raspar /albums para no perder nada
  console.log(`  → Rastreando /albums...`)
  const fromAlbums = await scrapePagedUrl(`https://${host}/albums`, seen, maxPages, skipOtras)
  products.push(...fromAlbums)

  return products
}

async function main() {
  console.log('👟 Scraping zapatillas desde múltiples cuentas Yupoo...\n')
  const all = []
  const globalSeen = new Set()

  for (const account of SNEAKER_ACCOUNTS) {
    const items = await scrapeAccount(account)
    for (const p of items) {
      if (!globalSeen.has(p.id)) {
        globalSeen.add(p.id)
        all.push(p)
      }
    }
    await sleep(800)
  }

  // Resumen por marca
  const byBrand = {}
  for (const p of all) {
    byBrand[p.category] = (byBrand[p.category] || 0) + 1
  }
  console.log('\n📊 Resumen por marca:')
  Object.entries(byBrand).sort((a, b) => b[1] - a[1]).forEach(([brand, count]) => {
    console.log(`  ${brand}: ${count}`)
  })

  console.log(`\n✅ Total zapatillas: ${all.length}`)
  const outPath = path.join(__dirname, '..', 'data', 'sneakers.json')
  fs.writeFileSync(outPath, JSON.stringify(all, null, 2))
  console.log(`💾 Guardado en ${outPath}`)
}

main().catch(console.error)
