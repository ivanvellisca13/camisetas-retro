# King Catalog — Documentación del Proyecto

## Descripción
Catálogo de productos de King Group Spain. Next.js + Vercel. Imágenes desde Yupoo.
- **Web:** https://king-catalog.vercel.app
- **GitHub:** github.com/ivanvellisca13/king-catalog
- **Vercel:** proyecto `camismolan/king-catalog-5zjg` — **NO auto-despliega desde GitHub**, hay que ejecutar `npx vercel --prod` manualmente desde la carpeta del proyecto.

---

## Hecho ✅

### Base
- [x] GitHub: github.com/ivanvellisca13/king-catalog
- [x] Vercel: https://king-catalog.vercel.app (linked como `camismolan/king-catalog-5zjg`)
- [x] WhatsApp: 34622719020
- [x] Tallas con precio escalonado: 2XL +2€ / 3XL +3€ / 4XL +4€
- [x] Carrito con talla, nombre, dorsal, cantidad → WhatsApp con enlace a foto
- [x] Parches por liga/equipo con aviso de precio
- [x] Parche HP solo para Real Madrid (+3€)
- [x] Modo oscuro 🌙/☀️
- [x] Cortavientos como categoría propia
- [x] Caché de imágenes 7 días en CDN de Vercel
- [x] Categoría Niños (Yupoo ID: 4536617, precio: 15€)
- [x] Sidebar lateral con menú desplegable (mobile drawer + desktop fijo)
- [x] Barra de búsqueda en el header
- [x] lib/utils.js compartido (WHATSAPP_NUMBER, STORE_NAME, proxyImg, formatWhatsAppUrl)

### Zapatillas ✅
- [x] Scraper propio: `scripts/scrape-zapatillas.mjs` → genera `data/sneakers.json`
- [x] 11.838 zapatillas de 6 cuentas Yupoo, organizadas por marca
- [x] Marcas: Air Jordan / Nike / Adidas / New Balance / Balenciaga / Dior / Louis Vuitton / Hermès / Salomon / Asics / Puma / Reebok / Converse / Vans / Norda / Gucci / Off-White / Stone Island / Birkenstock / Nike Basketball / Moncler / Otras marcas
- [x] Todas con precio "Consultar precio" → botón WhatsApp en ficha de producto
- [x] Carga lazy (no bloquea el build): `/api/zapatillas` sirve el JSON, index.js lo carga al hacer clic en "Zapatillas"
- [x] Build optimizado: `getStaticPaths` con `fallback: 'blocking'` + solo 200 páginas pre-generadas
- [x] Filtros junk: descarta bolsos, billeteras, collares, joyas, ropa (con whitelist para zapas con "sneaker/shoe/boot/retro" en el nombre)
- [x] Script: `npm run scrape-zapatillas`

---

## Pendiente
- [x] Añadir sección **Relojes** — scraper, API, frontend completo ✅
- [x] Añadir sección **Bolsos** — scraper, API, frontend completo ✅ (filtro inverso: solo pasan bolsos)
- [ ] Cambiar URL a dominio propio o subdominio vercel limpio
- [ ] Añadir NBA — álbum de kinggroupbrazil protegido con contraseña, necesita otro proveedor

---

## Comandos de mantenimiento

```bash
# Actualizar camisetas/chandals (scrape completo)
npm run scrape

# Actualizar solo chandals
node scripts/scrape-chandals.mjs

# Actualizar zapatillas
npm run scrape-zapatillas

# Desplegar en Vercel (SIEMPRE manual, no auto-despliega)
npx vercel --prod
```

---

## Contexto técnico

| Dato | Valor |
|------|-------|
| Proyecto local | `/home/minvellis/Proyectos/king-catalog` |
| GitHub | github.com/ivanvellisca13/king-catalog |
| Vercel proyecto | `camismolan/king-catalog-5zjg` |
| URL producción | https://king-catalog.vercel.app |
| WhatsApp | 34622719020 |
| Env var WhatsApp | `NEXT_PUBLIC_WHATSAPP_NUMBER=34622719020` |
| Env var nombre | `NEXT_PUBLIC_STORE_NAME=King Catalog` |

### Precios camisetas
| Tipo | Precio |
|------|--------|
| Normal | 20€ |
| Retro | 25€ |
| Niños | 15€ |
| Chandal top | 45€ |
| Chandal full | 60€ |
| Cortavientos | 35€ |
| Cortavientos+pantalón | 38€ |

### Yupoo IDs (camisetas)
| Liga | ID |
|------|----|
| La Liga | 4096075 |
| Premier | 4973196 |
| Serie A | 4973198 |
| Bundesliga | 4973201 |
| Ligue 1 | 4974093 |
| Eredivisie | 4973197 |
| Selecciones | 4974113 + 5063963 |
| Retro | 4974100 |
| Chandal | 5029530 |
| Niños | 4536617 |

### Cuentas Yupoo de zapatillas
| Cuenta | maxPages | maxCats | skipOtras |
|--------|----------|---------|-----------|
| wojiushi7up.x.yupoo.com | 20 | 200 | false |
| 158sir.x.yupoo.com | 20 | 200 | false |
| jinlaifu888.x.yupoo.com | 20 | 200 | false |
| shopping007.x.yupoo.com | 5 | 60 | true |
| 479401164.x.yupoo.com | 5 | 60 | true |
| lol2021.x.yupoo.com | 3 | 50 | true |

### Arquitectura de carga
- **Camisetas/chandals**: `lib/products.js` → `getStaticProps` → pre-renderizadas
- **Zapatillas**: `/api/zapatillas` → fetch client-side en `index.js` solo al activar la sección
- **IDs zapatillas**: prefijo `zap_` para no colisionar con IDs de camisetas
- **Imágenes**: siempre vía `/api/img` con header `Referer: https://www.yupoo.com` (URLs directas bloqueadas)
- **NO usar**: Google Sheets, wsrv.nl — no funcionan en Vercel

---

## Guía: Añadir nueva sección (Relojes / Bolsos)

Sigue exactamente el mismo patrón que las zapatillas. Son 4 pasos.

### Paso 1 — Crear el scraper

Copia `scripts/scrape-zapatillas.mjs` y adáptalo:

```js
// scripts/scrape-relojes.mjs  (o scrape-bolsos.mjs)

// 1. Cambia las cuentas Yupoo por las que vendan relojes/bolsos
const ACCOUNTS = [
  { host: 'CUENTA_RELOJES.x.yupoo.com', maxPages: 20, maxCats: 200, skipOtras: false },
  // ...añade todas las que quieras
]

// 2. Cambia la función de categoría (getBrand → getBrand/getLine/etc.)
//    Para relojes, ejemplo de marcas:
function getBrand(name) {
  if (/rolex/i.test(name)) return 'Rolex'
  if (/patek/i.test(name)) return 'Patek Philippe'
  if (/audemars|ap\b|royal oak/i.test(name)) return 'Audemars Piguet'
  if (/cartier/i.test(name)) return 'Cartier'
  if (/omega/i.test(name)) return 'Omega'
  if (/richard\s?mille|\brm\s?\d/i.test(name)) return 'Richard Mille'
  if (/hublot/i.test(name)) return 'Hublot'
  if (/iwc/i.test(name)) return 'IWC'
  if (/panerai/i.test(name)) return 'Panerai'
  if (/tudor/i.test(name)) return 'Tudor'
  return 'Otras marcas'
}

// 3. Cambia el type y el output:
//    type: 'reloj'  (o 'bolso')
//    id prefix: 'rel_'  (o 'bol_')
//    output: data/relojes.json  (o data/bolsos.json)

// 4. Ajusta el filtro isJunkProduct si hace falta
//    Para relojes: deja pasar todo excepto zapas/ropa/bolsos
//    Para bolsos: inverso al de zapatillas (deja pasar bag/handbag/tote, filtra zapas)
```

**Para bolsos**, el filtro es el inverso: en vez de descartar bolsos, descartas lo que NO sea un bolso:
```js
const IS_BAG = /\b(bag|bags|backpack|tote|handbag|purse|wallet|clutch|pouch|satchel|briefcase|bolso|cartera)\b/i
function isJunkProduct(title) {
  if (JUNK_NAMES.test(title)) return true
  return !IS_BAG.test(title)  // solo pasan los que son bolsos
}
```

### Paso 2 — Ejecutar el scraper y guardar el JSON

```bash
node scripts/scrape-relojes.mjs
# Genera data/relojes.json
```

Añadir el script a `package.json`:
```json
"scrape-relojes": "node scripts/scrape-relojes.mjs"
```

### Paso 3 — Crear el endpoint de API

Crea `pages/api/relojes.js` (copia de `pages/api/zapatillas.js`):

```js
import path from 'path'
import fs from 'fs'

export default function handler(req, res) {
  const filePath = path.join(process.cwd(), 'data', 'relojes.json')
  const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'))
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600')
  res.status(200).json(data)
}
```

### Paso 4 — Conectar al frontend

**En `pages/index.js`**, añade el estado y la carga lazy (busca el bloque de zapatillas y copia el patrón):

```js
// Estado (junto al de zapatillas)
const [relojes, setRelojes] = useState(null)

// Carga lazy (junto al useEffect de zapatillas)
useEffect(() => {
  if (activeMain === 'Relojes' && relojes === null) {
    fetch('/api/relojes')
      .then(r => r.json())
      .then(data => setRelojes(data))
      .catch(() => setRelojes([]))
  }
}, [activeMain, relojes])

// En allProducts (donde se fusionan zapatillas):
const allProducts = [
  ...products,
  ...(zapatillas || []),
  ...(relojes || []),   // <-- añadir
]
```

**En `components/Sidebar.jsx`**, añade la sección de marcas de relojes igual que la de zapatillas:

```jsx
{activeMain === 'Relojes' && (
  <div className="brand-filters">
    {['Rolex','Patek Philippe','Audemars Piguet','Cartier','Omega',
      'Richard Mille','Hublot','IWC','Panerai','Tudor','Otras marcas']
      .map(brand => (
        <button key={brand} onClick={() => setActiveCategory(brand)}>
          {brand}
        </button>
    ))}
  </div>
)}
```

**En `pages/producto/[id].js`**, el `getStaticProps` ya detecta el prefijo `zap_` para zapatillas. Para relojes añade:

```js
// Busca en relojes.json si el id empieza por 'rel_'
if (id.startsWith('rel_')) {
  const relojesData = require('../../data/relojes.json')
  const product = relojesData.find(p => p.id === id)
  if (!product) return { notFound: true }
  return { props: { product }, revalidate: 3600 }
}
```

Y en el render, igual que el bloque early-return de zapatillas, añade uno para `type === 'reloj'` con el botón "Consultar precio" de WhatsApp.

### Resumen de archivos a crear/tocar

| Archivo | Acción |
|---------|--------|
| `scripts/scrape-relojes.mjs` | **Crear** (copia de scrape-zapatillas.mjs) |
| `data/relojes.json` | **Generado** por el scraper |
| `pages/api/relojes.js` | **Crear** (copia de zapatillas.js) |
| `pages/index.js` | **Editar**: nuevo estado + useEffect + allProducts |
| `components/Sidebar.jsx` | **Editar**: nueva sección de marcas |
| `pages/producto/[id].js` | **Editar**: nuevo bloque `rel_` en getStaticProps y render |
| `package.json` | **Editar**: nuevo script `scrape-relojes` |
