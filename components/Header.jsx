import Link from 'next/link'
import { useRouter } from 'next/router'
import { useCart } from '../context/CartContext'

export default function Header() {
  const name = process.env.NEXT_PUBLIC_STORE_NAME || 'Mi Catálogo'
  const { pathname } = useRouter()
  const { count, setOpen } = useCart()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-indigo-600 transition-colors">
          {name}
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors ${pathname === '/' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Catálogo
          </Link>
          <Link
            href="/info"
            className={`text-sm font-medium transition-colors ${pathname === '/info' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-900'}`}
          >
            Cómo pedir
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="relative flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-3 py-2 rounded-xl transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Carrito
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
