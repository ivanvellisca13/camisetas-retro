import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Header from '../../components/Header'
import { getProducts, EXTRA_TALLA_PRICES } from '../../lib/products'
import { proxyImg, WHATSAPP_NUMBER, STORE_NAME, formatWhatsAppUrl } from '../../lib/utils'
import { useCart } from '../../context/CartContext'

const TALLAS = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL']

const PARCHES_CLUB = [
  { label: 'Sin parche', extra: 0 },
  { label: 'Champions League', extra: 2 },
  { label: 'Europa League', extra: 2 },
  { label: 'Conference League', extra: 2 },
]

function getParches(nombre) {
  const n = nombre.toLowerCase()

  const esSeleccion = ['spain', 'españa', 'france', 'germany', 'brasil', 'brazil', 'argentina',
    'portugal', 'italy', 'england', 'netherlands', 'belgium', 'croatia', 'morocco',
    'japan', 'usa', 'mexico', 'colombia', 'uruguay', 'senegal', 'nigeria'].some(t => n.includes(t))

  if (esSeleccion) return [
    { label: 'Sin parche', extra: 0 },
    { label: 'Mundial FIFA', extra: 2 },
  ]

  const esMadrid = ['real madrid'].some(t => n.includes(t))
  if (esMadrid) return [
    { label: 'Sin parche', extra: 0 },
    { label: 'Champions League', extra: 2 },
    { label: 'Europa League', extra: 2 },
    { label: 'La Liga', extra: 2 },
    { label: 'Copa del Rey', extra: 2 },
    { label: 'Supercopa de España', extra: 2 },
    { label: 'FIFA Club World Cup', extra: 2 },
    { label: 'Parche HP (diseño grande)', extra: 3 },
  ]

  const esLaLiga = ['barcelona', 'atletico', 'sevilla', 'valencia', 'betis',
    'villarreal', 'athletic', 'osasuna', 'getafe', 'mallorca', 'girona', 'rayo',
    'celta', 'alaves', 'las palmas', 'espanyol', 'leganes', 'valladolid'].some(t => n.includes(t))

  if (esLaLiga) return [
    ...PARCHES_CLUB,
    { label: 'La Liga', extra: 2 },
    { label: 'Copa del Rey', extra: 2 },
    { label: 'Supercopa de España', extra: 2 },
  ]

  const esPremier = ['manchester', 'man utd', 'man city', 'liverpool', 'arsenal', 'chelsea',
    'tottenham', 'spurs', 'newcastle', 'aston villa', 'west ham', 'everton',
    'brighton', 'nottingham', 'fulham', 'brentford', 'crystal palace', 'wolves',
    'bournemouth', 'leicester', 'southampton', 'ipswich'].some(t => n.includes(t))

  if (esPremier) return [
    ...PARCHES_CLUB,
    { label: 'Premier League', extra: 2 },
    { label: 'FA Cup', extra: 2 },
  ]

  const esSerieA = ['juventus', 'ac milan', 'inter milan', 'inter ', 'napoli', 'roma',
    'lazio', 'atalanta', 'fiorentina', 'bologna', 'torino', 'udinese'].some(t => n.includes(t))

  if (esSerieA) return [
    ...PARCHES_CLUB,
    { label: 'Serie A', extra: 2 },
    { label: 'Coppa Italia', extra: 2 },
  ]

  const esBundesliga = ['bayern', 'borussia', 'dortmund', 'bvb', 'leipzig', 'leverkusen',
    'frankfurt', 'stuttgart', 'gladbach', 'hoffenheim', 'freiburg', 'mainz',
    'werder', 'union berlin'].some(t => n.includes(t))

  if (esBundesliga) return [
    ...PARCHES_CLUB,
    { label: 'Bundesliga', extra: 2 },
    { label: 'DFB Pokal', extra: 2 },
  ]

  const esEredivisie = ['ajax', 'psv', 'feyenoord', 'az alkmaar', 'utrecht', 'twente'].some(t => n.includes(t))

  if (esEredivisie) return [
    ...PARCHES_CLUB,
    { label: 'Eredivisie', extra: 2 },
  ]

  return PARCHES_CLUB
}

const WhatsAppIcon = () => (
  <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

export default function ProductPage({ product }) {
  const parches = product ? getParches(product.name) : []
  const [talla, setTalla] = useState('')
  const [nombre, setNombre] = useState('')
  const [numero, setNumero] = useState('')
  const [parche, setParche] = useState(null)

  const { addItem } = useCart()
  if (!product) return null

  // ── Vista zapatilla / reloj / bolso (consultar precio, sin talla/parche/carrito) ────
  if (product.type === 'zapatilla' || product.type === 'reloj' || product.type === 'bolso') {
    const typeEmoji = { zapatilla: '👟', reloj: '⌚', bolso: '👜' }[product.type]
    const typeNombre = { zapatilla: 'zapatilla', reloj: 'reloj', bolso: 'bolso' }[product.type]
    const consultaMsg = `Hola! Me interesa ${product.type === 'bolso' ? 'este' : 'este'} ${typeNombre}:\n*${product.name}*\n¿Cuál es el precio y disponibilidad?`
    const consultaUrl = formatWhatsAppUrl(WHATSAPP_NUMBER, consultaMsg)
    return (
      <>
        <Head>
          <title>{product.name} — {STORE_NAME}</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        </Head>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
            <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al catálogo
            </Link>
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square bg-gray-100 dark:bg-gray-700 overflow-hidden">
                  {product.image ? (
                    <img src={proxyImg(product.image)} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="p-8 flex flex-col gap-6">
                  <div>
                    <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">
                      {typeEmoji} {product.category}
                    </span>
                    <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                      {product.name}
                    </h1>
                  </div>
                  <div>
                    <span className="text-3xl font-bold text-indigo-500">Consultar precio</span>
                    <p className="mt-1 text-sm text-gray-500">Pregunta por precio y disponibilidad vía WhatsApp</p>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800">
                    <strong>Envío a España:</strong> desde 5€ · Gratis comprando 4+ artículos
                  </div>
                  <a
                    href={consultaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-colors text-lg mt-auto"
                  >
                    <WhatsAppIcon />
                    Consultar precio por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </main>
        </div>
      </>
    )
  }

  // ── Vista camiseta/chandal (UI completa) ────────────────────────────────────
  const parcheSeleccionado = parche ?? parches[0]
  const esCamiseta = product.category !== 'Chandal y Entrenamiento'

  const precioBase = parseInt(product.price)
  const extraParche = esCamiseta ? parcheSeleccionado.extra : 0
  const extraNombre = esCamiseta && (nombre.trim() || numero.trim()) ? 5 : 0
  const extraTalla = EXTRA_TALLA_PRICES[talla] || 0
  const precioTotal = precioBase + extraParche + extraNombre + extraTalla

  const lines = [`Hola! Quiero pedir:\n*${product.name}*`]
  if (talla) lines.push(`Talla: ${talla}${extraTalla ? ` (+${extraTalla}€)` : ''}`)
  if (esCamiseta) {
    if (parcheSeleccionado.label !== 'Sin parche') lines.push(`Parche: ${parcheSeleccionado.label} (+2€)`)
    if (nombre.trim()) lines.push(`Nombre: ${nombre.trim()}`)
    if (numero.trim()) lines.push(`Número: ${numero.trim()}`)
    if (nombre.trim() || numero.trim()) lines.push(`Personalización: +5€`)
  }
  lines.push(`\nTotal estimado: ${precioTotal}€`)
  const whatsappUrl = formatWhatsAppUrl(WHATSAPP_NUMBER, lines.join('\n'))
  const yupooUrl = `https://kinggroupbrazil.x.yupoo.com/albums/${product.id}`

  return (
    <>
      <Head>
        <title>{product.name} — {STORE_NAME}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Volver al catálogo
          </Link>

          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Imagen */}
              <div className="aspect-square bg-gray-100 dark:bg-gray-700 relative overflow-hidden">
                {product.image ? (
                  <img
                    src={proxyImg(product.image)}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-8 flex flex-col gap-5">
                <div>
                  <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                    {product.name}
                  </h1>
                  <p className="mt-3 text-gray-500">{product.description}</p>
                </div>

                {/* Precio */}
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{precioTotal}€</span>
                  {(extraParche + extraNombre + extraTalla) > 0 && (
                    <span className="text-sm text-gray-400">(base {precioBase}€ + extras)</span>
                  )}
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800">
                  <strong>Envío a España:</strong> desde 5€ · Gratis comprando 4+ artículos
                </div>

                {/* Personalización */}
                <div className="space-y-4">
                  {/* Talla */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Talla</label>
                    <div className="flex flex-wrap gap-2">
                      {TALLAS.map(t => (
                        <button
                          key={t}
                          onClick={() => setTalla(t)}
                          className={`px-3 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${
                            talla === t
                              ? 'bg-indigo-600 text-white border-indigo-600'
                              : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600 hover:border-indigo-300'
                          }`}
                        >
                          {t}{EXTRA_TALLA_PRICES[t] ? ` +${EXTRA_TALLA_PRICES[t]}€` : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Extras solo para camisetas */}
                  {esCamiseta && (
                    <>
                      {/* Parche */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Parche</label>
                        <select
                          value={parcheSeleccionado.label}
                          onChange={e => setParche(parches.find(p => p.label === e.target.value))}
                          className="w-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                        >
                          {parches.map(p => (
                            <option key={p.label} value={p.label}>{p.label}{p.extra ? ` (+${p.extra}€)` : ''}</option>
                          ))}
                        </select>
                        <p className="mt-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5">
                          ⚠️ Algunos parches pueden tener un precio adicional según el diseño. Te lo confirmamos por WhatsApp.
                        </p>
                      </div>

                      {/* Nombre y número */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                          Nombre y número <span className="font-normal text-gray-400">(+5€ si añades alguno)</span>
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Nombre (ej: MBAPPÉ)"
                            value={nombre}
                            onChange={e => setNombre(e.target.value)}
                            className="flex-1 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 uppercase placeholder:normal-case"
                          />
                          <input
                            type="text"
                            placeholder="Nº"
                            value={numero}
                            onChange={e => setNumero(e.target.value.replace(/\D/, ''))}
                            maxLength={2}
                            className="w-16 border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl px-3 py-2 text-sm text-center focus:outline-none focus:ring-2 focus:ring-indigo-300"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Botones */}
                <div className="space-y-3 mt-auto">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl transition-colors text-lg"
                  >
                    <WhatsAppIcon />
                    Pedir por WhatsApp — {precioTotal}€
                  </a>
                  <button
                    onClick={() => addItem({
                      product,
                      talla,
                      nombre: esCamiseta ? nombre.trim() : '',
                      numero: esCamiseta ? numero.trim() : '',
                      parche: esCamiseta ? parcheSeleccionado.label : '',
                      cantidad: 1,
                      precioUnitario: precioTotal,
                    })}
                    className="flex items-center justify-center gap-2 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-2xl transition-colors text-base"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Añadir al carrito — {precioTotal}€
                  </button>
                  <a
                    href={yupooUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-2xl transition-colors text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Ver más fotos del producto
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export function getStaticPaths() {
  // Solo pre-generamos las primeras 200 páginas de jerseys; zapatillas y el resto se generan bajo demanda
  const products = getProducts().slice(0, 200)
  return {
    paths: products.map(p => ({ params: { id: p.id } })),
    fallback: 'blocking',
  }
}

export function getStaticProps({ params }) {
  // Primero buscar en jerseys
  const jerseys = getProducts()
  let product = jerseys.find(p => p.id === params.id) || null

  // Si no encontrado y es una zapatilla (id con prefijo zap_), buscar en sneakers.json
  if (!product && params.id.startsWith('zap_')) {
    const sneakers = require('../../data/sneakers.json')
    product = sneakers.find(p => p.id === params.id) || null
  }

  // Si no encontrado y es un reloj (id con prefijo rel_), buscar en relojes.json
  if (!product && params.id.startsWith('rel_')) {
    const relojesData = require('../../data/relojes.json')
    product = relojesData.find(p => p.id === params.id) || null
  }

  // Si no encontrado y es un bolso (id con prefijo bol_), buscar en bolsos.json
  if (!product && params.id.startsWith('bol_')) {
    const bolsosData = require('../../data/bolsos.json')
    product = bolsosData.find(p => p.id === params.id) || null
  }

  return { props: { product } }
}
