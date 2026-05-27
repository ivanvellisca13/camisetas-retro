import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Header() {
  const name = process.env.NEXT_PUBLIC_STORE_NAME || 'Mi Catálogo'
  const { pathname } = useRouter()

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
        </nav>
      </div>
    </header>
  )
}
