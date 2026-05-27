import { useState, useMemo } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import { getProducts } from '../lib/products'

const SearchIcon = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
)

const JERSEY_CATS = ['La Liga', 'Premier League', 'Serie A', 'Bundesliga', 'Ligue 1', 'Eredivisie', 'Selecciones', 'Retro', 'Camisetas de Fútbol']

export default function Home({ products }) {
  const [activeMain, setActiveMain] = useState('Todos')
  const [activeSub, setActiveSub] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let result = products
    if (activeMain === 'Camisetas') {
      result = activeSub
        ? products.filter(p => p.category === activeSub)
        : products.filter(p => JERSEY_CATS.includes(p.category))
    } else if (activeMain === 'Chandal') {
      result = products.filter(p => p.category === 'Chandal y Entrenamiento' || p.category === 'Cortavientos')
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p => p.name.toLowerCase().includes(q))
    }
    return result
  }, [products, activeMain, activeSub, search])

  function handleChangeMain(cat) {
    setActiveMain(cat)
    setActiveSub(null)
    setSearch('')
  }

  const storeName = process.env.NEXT_PUBLIC_STORE_NAME || 'Mi Catálogo'

  return (
    <>
      <Head>
        <title>{storeName}</title>
        <meta name="description" content={`Catálogo de productos — ${storeName}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

          {/* Buscador */}
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <SearchIcon />
            </div>
            <input
              type="text"
              placeholder="Buscar producto... (ej: Real Madrid, Barcelona, PSG...)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 border border-gray-200 dark:border-gray-700 rounded-2xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute inset-y-0 right-4 flex items-center text-gray-400 hover:text-gray-600"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Filtros categoría */}
          <div className="sticky top-[65px] z-10 bg-gray-50 dark:bg-gray-900 py-3 -mx-4 px-4 sm:-mx-6 sm:px-6">
            <CategoryFilter
              activeMain={activeMain}
              activeSub={activeSub}
              onChangeMain={handleChangeMain}
              onChangeSub={sub => setActiveSub(sub)}
            />
          </div>

          {/* Resultados */}
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-gray-400 text-lg">No se encontraron productos</p>
              <button onClick={() => { setSearch(''); handleChangeMain('Todos') }} className="mt-4 text-indigo-600 text-sm hover:underline">
                Limpiar filtros
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-400 mt-4 mb-4">
                {filtered.length.toLocaleString()} producto{filtered.length !== 1 ? 's' : ''}
                {activeSub ? ` en ${activeSub}` : activeMain !== 'Todos' ? ` en ${activeMain}` : ''}
                {search ? ` para "${search}"` : ''}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </>
  )
}

export function getStaticProps() {
  const products = getProducts()
  return { props: { products } }
}
