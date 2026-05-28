import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../lib/products'
import { STORE_NAME } from '../lib/utils'

const JERSEY_CATS = ['La Liga', 'Premier League', 'Serie A', 'Bundesliga', 'Ligue 1', 'Eredivisie', 'Selecciones', 'Retro', 'Camisetas de Fútbol']
const PAGE_SIZE = 48

export default function Home({ products }) {
  const [activeMain, setActiveMain] = useState('Todos')
  const [activeSub, setActiveSub] = useState(null)
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [zapatillas, setZapatillas] = useState(null)
  const [loadingZap, setLoadingZap] = useState(false)
  const [relojes, setRelojes] = useState(null)
  const [loadingRel, setLoadingRel] = useState(false)
  const [bolsos, setBolsos] = useState(null)
  const [loadingBol, setLoadingBol] = useState(false)
  const loaderRef = useRef(null)

  // Cargar zapatillas bajo demanda la primera vez que se activa la sección
  useEffect(() => {
    if (activeMain === 'Zapatillas' && zapatillas === null && !loadingZap) {
      setLoadingZap(true)
      fetch('/api/zapatillas')
        .then(r => r.json())
        .then(data => { setZapatillas(data); setLoadingZap(false) })
        .catch(() => { setZapatillas([]); setLoadingZap(false) })
    }
  }, [activeMain, zapatillas, loadingZap])

  // Cargar relojes bajo demanda
  useEffect(() => {
    if (activeMain === 'Relojes' && relojes === null && !loadingRel) {
      setLoadingRel(true)
      fetch('/api/relojes')
        .then(r => r.json())
        .then(data => { setRelojes(data); setLoadingRel(false) })
        .catch(() => { setRelojes([]); setLoadingRel(false) })
    }
  }, [activeMain, relojes, loadingRel])

  // Cargar bolsos bajo demanda
  useEffect(() => {
    if (activeMain === 'Bolsos' && bolsos === null && !loadingBol) {
      setLoadingBol(true)
      fetch('/api/bolsos')
        .then(r => r.json())
        .then(data => { setBolsos(data); setLoadingBol(false) })
        .catch(() => { setBolsos([]); setLoadingBol(false) })
    }
  }, [activeMain, bolsos, loadingBol])

  const allProducts = useMemo(() => {
    return [
      ...products,
      ...(zapatillas || []),
      ...(relojes || []),
      ...(bolsos || []),
    ]
  }, [products, zapatillas, relojes, bolsos])

  const filtered = useMemo(() => {
    let result = allProducts
    if (activeMain === 'Camisetas') {
      result = activeSub
        ? allProducts.filter(p => p.category === activeSub)
        : allProducts.filter(p => JERSEY_CATS.includes(p.category))
    } else if (activeMain === 'Chandal') {
      result = allProducts.filter(p => p.category === 'Chandal y Entrenamiento' || p.category === 'Cortavientos')
    } else if (activeMain === 'Niños') {
      result = allProducts.filter(p => p.category === 'Niños')
    } else if (activeMain === 'Zapatillas') {
      if (loadingZap) return []
      result = activeSub
        ? allProducts.filter(p => p.type === 'zapatilla' && p.category === activeSub)
        : allProducts.filter(p => p.type === 'zapatilla')
    } else if (activeMain === 'Relojes') {
      if (loadingRel) return []
      result = activeSub
        ? allProducts.filter(p => p.type === 'reloj' && p.category === activeSub)
        : allProducts.filter(p => p.type === 'reloj')
    } else if (activeMain === 'Bolsos') {
      if (loadingBol) return []
      result = activeSub
        ? allProducts.filter(p => p.type === 'bolso' && p.category === activeSub)
        : allProducts.filter(p => p.type === 'bolso')
    } else {
      // Todos — excluir zapatillas, relojes y bolsos del feed general
      result = allProducts.filter(p => p.type !== 'zapatilla' && p.type !== 'reloj' && p.type !== 'bolso')
    }
    if (search.trim()) {
      const q = search.toLowerCase()
      // En búsqueda global, incluir también los lazy-loaded si están cargados
      const base = activeMain === 'Todos' ? allProducts : result
      result = base.filter(p => p.name.toLowerCase().includes(q))
    }
    return result
  }, [allProducts, activeMain, activeSub, search, loadingZap, loadingRel, loadingBol])

  // Reset page cuando cambia el filtro
  useEffect(() => { setPage(1) }, [activeMain, activeSub, search])

  const visible = useMemo(() => filtered.slice(0, page * PAGE_SIZE), [filtered, page])
  const hasMore = visible.length < filtered.length

  // Infinite scroll con IntersectionObserver
  const loadMore = useCallback(() => {
    if (hasMore) setPage(p => p + 1)
  }, [hasMore])

  useEffect(() => {
    const el = loaderRef.current
    if (!el) return
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) loadMore()
    }, { rootMargin: '300px' })
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore])

  function handleChangeMain(cat) {
    setActiveMain(cat)
    setActiveSub(null)
    setSearch('')
  }

  const activeLabel = activeSub ?? (activeMain !== 'Todos' ? activeMain : null)

  return (
    <>
      <Head>
        <title>{STORE_NAME}</title>
        <meta name="description" content={`Catálogo de productos — ${STORE_NAME}`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header
          search={search}
          setSearch={setSearch}
          onMenuToggle={() => setSidebarOpen(o => !o)}
        />

        <div className="flex max-w-screen-xl mx-auto">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            activeMain={activeMain}
            activeSub={activeSub}
            onChangeMain={handleChangeMain}
            onChangeSub={sub => setActiveSub(sub)}
          />

          <main className="flex-1 min-w-0 px-4 sm:px-6 py-6">
            <p className="text-sm text-gray-400 mb-4">
              {loadingZap || loadingRel || loadingBol ? `Cargando ${activeMain.toLowerCase()}...` : (
                <>
                  {filtered.length.toLocaleString()} producto{filtered.length !== 1 ? 's' : ''}
                  {activeLabel ? ` en ${activeLabel}` : ''}
                  {search ? ` para "${search}"` : ''}
                </>
              )}
            </p>

            {loadingZap || loadingRel || loadingBol ? (
              <div className="flex justify-center py-24">
                <div className="w-10 h-10 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-gray-400 text-lg">No se encontraron productos</p>
                <button
                  onClick={() => { setSearch(''); handleChangeMain('Todos') }}
                  className="mt-4 text-indigo-600 text-sm hover:underline"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {visible.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Trigger de infinite scroll */}
                {hasMore && (
                  <div ref={loaderRef} className="flex justify-center py-10">
                    <div className="w-8 h-8 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
                  </div>
                )}
              </>
            )}
          </main>
        </div>

        <footer className="border-t border-gray-200 dark:border-gray-700 mt-12 py-6 px-4 sm:px-6 text-center">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} King Group Brazil · Todos los derechos reservados
          </p>
          <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">
            Las imágenes pertenecen a sus respectivos proveedores.
          </p>
        </footer>
      </div>
    </>
  )
}

export function getStaticProps() {
  const products = getProducts()
  return { props: { products } }
}
