import { useState } from 'react'

const SECTIONS = [
  { id: 'Todos', label: '🏠 Todos' },
  {
    id: 'Camisetas',
    label: '⚽ Camisetas',
    subs: [
      { id: null,             label: 'Todas las ligas' },
      { id: 'La Liga',        label: '🇪🇸 La Liga' },
      { id: 'Premier League', label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League' },
      { id: 'Serie A',        label: '🇮🇹 Serie A' },
      { id: 'Bundesliga',     label: '🇩🇪 Bundesliga' },
      { id: 'Ligue 1',        label: '🇫🇷 Ligue 1' },
      { id: 'Eredivisie',     label: '🇳🇱 Eredivisie' },
      { id: 'Selecciones',    label: '🌍 Selecciones' },
      { id: 'Retro',          label: '👴 Retro' },
    ],
  },
  { id: 'Niños',   label: '🧒 Niños' },
  { id: 'Chandal', label: '🧥 Chandal & Training' },
  {
    id: 'Zapatillas',
    label: '👟 Zapatillas',
    subs: [
      { id: null,              label: 'Todas las marcas' },
      { id: 'Air Jordan',      label: '🏀 Air Jordan' },
      { id: 'Nike',            label: '✔️ Nike' },
      { id: 'Nike Basketball', label: '🏀 Nike Basketball' },
      { id: 'Adidas',          label: '🎯 Adidas' },
      { id: 'New Balance',     label: '🔵 New Balance' },
      { id: 'Balenciaga',      label: '💜 Balenciaga' },
      { id: 'Dior',            label: '🖤 Dior' },
      { id: 'Louis Vuitton',   label: '🟡 Louis Vuitton' },
      { id: 'Hermès',          label: '🟠 Hermès' },
      { id: 'Salomon',         label: '🟢 Salomon' },
      { id: 'Asics',           label: '🔴 Asics' },
      { id: 'Puma',            label: '🐆 Puma' },
      { id: 'Reebok',          label: '⚪ Reebok' },
      { id: 'Converse',        label: '⭐ Converse' },
      { id: 'Vans',            label: '🛹 Vans' },
      { id: 'Norda',           label: '🌲 Norda' },
      { id: 'Gucci',           label: '💚 Gucci' },
      { id: 'Off-White',       label: '🤍 Off-White' },
      { id: 'Birkenstock',      label: 'Birkenstock' },
      { id: 'Moncler',          label: 'Moncler' },
      { id: 'Otras marcas',     label: '👟 Otras marcas' },
    ],
  },
  {
    id: 'Relojes',
    label: '⌚ Relojes',
    subs: [
      { id: null,                label: 'Todas las marcas' },
      { id: 'Rolex',             label: '👑 Rolex' },
      { id: 'Patek Philippe',    label: '⌚ Patek Philippe' },
      { id: 'Audemars Piguet',   label: '🔵 Audemars Piguet' },
      { id: 'Cartier',           label: '❤️ Cartier' },
      { id: 'Omega',             label: '⚫ Omega' },
      { id: 'Richard Mille',     label: '🏎️ Richard Mille' },
      { id: 'Hublot',            label: '⬛ Hublot' },
      { id: 'IWC',               label: 'IWC' },
      { id: 'Panerai',           label: 'Panerai' },
      { id: 'Tudor',             label: '🌹 Tudor' },
      { id: 'TAG Heuer',         label: 'TAG Heuer' },
      { id: 'Breitling',         label: 'Breitling' },
      { id: 'Longines',          label: 'Longines' },
      { id: 'Otras marcas',      label: '⌚ Otras marcas' },
    ],
  },
  {
    id: 'Bolsos',
    label: '👜 Bolsos',
    subs: [
      { id: null,              label: 'Todas las marcas' },
      { id: 'Louis Vuitton',   label: '🟡 Louis Vuitton' },
      { id: 'Gucci',           label: '💚 Gucci' },
      { id: 'Chanel',          label: '⬛ Chanel' },
      { id: 'Hermès',          label: '🟠 Hermès' },
      { id: 'Prada',           label: '🔺 Prada' },
      { id: 'Dior',            label: '🖤 Dior' },
      { id: 'Balenciaga',      label: '💜 Balenciaga' },
      { id: 'Fendi',           label: '🟤 Fendi' },
      { id: 'Bottega Veneta',  label: 'Bottega Veneta' },
      { id: 'Burberry',        label: 'Burberry' },
      { id: 'Givenchy',        label: 'Givenchy' },
      { id: 'Céline',          label: 'Céline' },
      { id: 'Saint Laurent',   label: 'Saint Laurent' },
      { id: 'Coach',           label: 'Coach' },
      { id: 'Michael Kors',    label: 'Michael Kors' },
      { id: 'Otras marcas',    label: '👜 Otras marcas' },
    ],
  },
]

function NavContent({ activeMain, activeSub, onChangeMain, onChangeSub, onClose }) {
  const [expanded, setExpanded] = useState({ Camisetas: true })
  const [catOpen, setCatOpen] = useState(true)

  function toggle(id) {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <nav className="py-4 px-3 space-y-0.5">
      {/* Cabecera colapsable de Categorías */}
      <button
        onClick={() => setCatOpen(o => !o)}
        className="w-full flex items-center justify-between px-3 mb-2 group"
      >
        <p className="text-[11px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-widest group-hover:text-indigo-500 transition-colors">
          Categorías
        </p>
        <svg
          className={`w-3.5 h-3.5 text-gray-400 dark:text-gray-500 transition-transform duration-200 group-hover:text-indigo-500 ${catOpen ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {catOpen && SECTIONS.map(section => (
        <div key={section.id}>
          <button
            onClick={() => {
              onChangeMain(section.id)
              if (section.subs) toggle(section.id)
              else if (onClose) onClose()
            }}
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
                    onChangeMain(section.id)
                    onChangeSub(sub.id)
                    if (onClose) onClose()
                  }}
                  className={`w-full text-left px-2 py-2 rounded-lg text-sm transition-colors ${
                    activeMain === section.id && activeSub === sub.id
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
}


export default function Sidebar({ isOpen, onClose, activeMain, activeSub, onChangeMain, onChangeSub }) {
  return (
    <>
      {/* ── MÓVIL: drawer completo, solo existe en el DOM cuando está abierto ── */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Overlay oscuro */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          {/* Panel del drawer */}
          <div className="absolute top-0 left-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl flex flex-col overflow-hidden">
            {/* Cabecera con botón cerrar */}
            <div className="flex items-center justify-between px-4 pt-5 pb-3 border-b border-gray-100 dark:border-gray-800">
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
            <div className="flex-1 overflow-y-auto">
              <NavContent
                activeMain={activeMain}
                activeSub={activeSub}
                onChangeMain={onChangeMain}
                onChangeSub={onChangeSub}
                onClose={onClose}
              />
            </div>
          </div>
        </div>
      )}

      {/* ── DESKTOP: sidebar fijo en el layout, siempre visible en pantallas grandes ── */}
      <aside className="hidden lg:block w-56 flex-shrink-0 border-r border-gray-200 dark:border-gray-700">
        <div className="sticky overflow-y-auto" style={{ top: 65, maxHeight: 'calc(100vh - 65px)' }}>
          <NavContent
            activeMain={activeMain}
            activeSub={activeSub}
            onChangeMain={onChangeMain}
            onChangeSub={onChangeSub}
          />
        </div>
      </aside>
    </>
  )
}

