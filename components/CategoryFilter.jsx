const JERSEY_LEAGUES = ['La Liga', 'Premier League', 'Serie A', 'Bundesliga', 'Ligue 1', 'Eredivisie', 'Selecciones', 'Retro', 'Camisetas de Fútbol']

export default function CategoryFilter({ activeMain, activeSub, onChangeMain, onChangeSub }) {
  const mainOptions = [
    { id: 'Todos', label: 'Todos' },
    { id: 'Camisetas', label: 'Camisetas ⚽' },
    { id: 'Chandal', label: 'Chandals & Cortavientos' },
  ]

  return (
    <div className="space-y-2">
      {/* Nivel 1: tipo de producto */}
      <div className="flex gap-2 flex-wrap">
        {mainOptions.map(opt => (
          <button
            key={opt.id}
            onClick={() => onChangeMain(opt.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap ${
              activeMain === opt.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Nivel 2: ligas (solo cuando Camisetas activo) */}
      {activeMain === 'Camisetas' && (
        <div className="flex gap-2 flex-wrap pl-1">
          <button
            onClick={() => onChangeSub(null)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              activeSub === null
                ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            Todas las ligas
          </button>
          {JERSEY_LEAGUES.map(liga => (
            <button
              key={liga}
              onClick={() => onChangeSub(liga)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                activeSub === liga
                  ? 'bg-indigo-100 text-indigo-700 border border-indigo-300'
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {liga}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
