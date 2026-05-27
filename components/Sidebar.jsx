import { useState } from 'react'

const SECTIONS = [
  { id: 'Todos', label: '🏠 Todos' },
  {
    id: 'Camisetas',
    label: '⚽ Camisetas',
    subs: [
      { id: null,              label: 'Todas las ligas' },
      { id: 'La Liga',         label: '🇪🇸 La Liga' },
      { id: 'Premier League',  label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League' },
      { id: 'Serie A',         label: '🇮🇹 Serie A' },
      { id: 'Bundesliga',      label: '🇩🇪 Bundesliga' },
      { id: 'Ligue 1',         label: '🇫🇷 Ligue 1' },
      { id: 'Eredivisie',      label: '🇳🇱 Eredivisie' },
      { id: 'Selecciones',     label: '🌍 Selecciones' },
      { id: 'Retro',           label: '👴 Retro' },
    ],
  },
  { id: 'Niños',   label: '🧒 Niños' },
  { id: 'Chandal', label: '🧥 Chandal & Training' },
]

export default function Sidebar({ isOpen, onClose, activeMain, activeSub, onChangeMain, onChangeSub }) {
  const [expanded, setExpanded] = useState({ Camisetas: true })

  function toggle(id) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  function selectMain(id, hasSubs) {
    onChangeMain(id)
    if (hasSubs) {
      toggle(id)
    } else {
      onClose()
    }
  }

  function selectSub(sub) {
    onChangeSub(sub)
    onClose()
  }

  const navContent = (
    <nav className="py-4 px-3 space-y-0.5">
      <p className="text-[11px] uppercase font-bold text-gray-400 dark:text-gray-500 px-3 mb-3 tracking-widest">
        Categorías
      </p>

      {SECTIONS.map(section => (
        <div key={section.id}>
          <button
            onClick={() => selectMain(section.id, !!section.subs)}
            className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeMain === section.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <span>{section.label}</span>
            {section.subs && (
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${expanded[section.id] ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </button>

          {section.subs && expanded[section.id] && (
            <div className="ml-2 mt-1 mb-1 pl-3 border-l-2 border-gray-200 dark:border-gray-700 space-y-0.5">
              {section.subs.map(sub => (
                <button
                  key={sub.id ?? 'all'}
                  onClick={() => {
                    onChangeMain('Camisetas')
                    selectSub(sub.id)
                  }}
                  className={`w-full text-left px-2 py-2 rounded-lg text-sm transition-colors ${
                    activeMain === 'Camisetas' && activeSub === sub.id
                      ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  )

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-72 bg-white dark:bg-gray-900 z-40 shadow-2xl
          transform transition-transform duration-300 ease-in-out
          lg:static lg:translate-x-0 lg:shadow-none lg:w-56 lg:flex-shrink-0
          lg:border-r border-gray-200 dark:border-gray-700
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Mobile header */}
        <div className="flex items-center justify-between px-4 pt-5 pb-2 border-b border-gray-100 dark:border-gray-800 lg:hidden">
          <span className="font-bold text-gray-900 dark:text-white text-lg">Menú</span>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable nav */}
        <div className="lg:sticky lg:top-[65px] lg:max-h-[calc(100vh-65px)] overflow-y-auto">
          {navContent}
        </div>
      </aside>
    </>
  )
}
