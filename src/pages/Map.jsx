import { useState } from 'react'
import { PLACES } from '../data/places'
import { CAT_META, CATEGORY_KEYS } from '../data/categories'

export default function Map({ lang, t }) {
  const [selectedCat, setSelectedCat] = useState('all')
  const [selectedPlace, setSelectedPlace] = useState(null)

  const filtered = selectedCat === 'all' 
    ? PLACES 
    : PLACES.filter(p => p.cat === selectedCat)

  // Calculate map bounds
  const lats = filtered.map(p => p.lat)
  const lngs = filtered.map(p => p.lng)
  const minLat = Math.min(...lats) - 0.05
  const maxLat = Math.max(...lats) + 0.05
  const minLng = Math.min(...lngs) - 0.05
  const maxLng = Math.max(...lngs) + 0.05
  const centerLat = (minLat + maxLat) / 2
  const centerLng = (minLng + maxLng) / 2

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#1B3A2D] to-[#0D2B1E] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">{t('mapTitle')}</h1>
          <p className="text-lg opacity-90">{t('mapSubtitle')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Category Filter */}
        <div className="mb-8">
          <p className="text-sm text-gray-600 mb-4 font-semibold">{t('categoryLabel')}</p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCat('all')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                selectedCat === 'all'
                  ? 'bg-[#C9A600] text-[#1B3A2D]'
                  : 'bg-white text-gray-700 border border-gray-300 hover:border-[#C9A600]'
              }`}
            >
              🗺 {t('allPlaces')}
            </button>
            {CATEGORY_KEYS.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCat === cat
                    ? 'text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
                }`}
                style={selectedCat === cat ? { background: CAT_META[cat].color } : {}}
              >
                {CAT_META[cat].icon} {CAT_META[cat][lang] || CAT_META[cat].tr}
              </button>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <iframe
              width="100%"
              height="600"
              frameBorder="0"
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${minLng},${minLat},${maxLng},${maxLat}&layer=mapnik&marker=${PLACES[0].lat},${PLACES[0].lng}`}
              style={{ border: '2px solid #1B3A2D', borderRadius: '12px' }}
            ></iframe>
            <p className="text-xs text-gray-500 mt-2">
              © OpenStreetMap contributors
            </p>
          </div>

          {/* Places List */}
          <div className="bg-white rounded-2xl shadow p-6 max-h-96 overflow-y-auto">
            <h3 className="text-lg font-bold text-[#1B3A2D] mb-4">
              {filtered.length} {t('totalPlaces')}
            </h3>
            <div className="space-y-3">
              {filtered.map(place => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className={`w-full text-left p-3 rounded-lg transition-all ${
                    selectedPlace?.id === place.id
                      ? 'bg-[#C9A600] text-[#1B3A2D]'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="font-semibold text-sm">
                    {place[lang] || place.tr}
                  </div>
                  <div className="text-xs opacity-75 mt-1">
                    {place.dist}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Place Detail */}
        {selectedPlace && (
          <div className="mt-12 bg-white rounded-2xl shadow p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="text-6xl mb-4">{CAT_META[selectedPlace.cat].icon}</div>
                <h2 className="text-3xl font-bold text-[#1B3A2D] mb-2">
                  {selectedPlace[lang] || selectedPlace.tr}
                </h2>
                <p className="text-[#C9A600] font-semibold mb-4">{selectedPlace.dist}</p>
                <p className="text-gray-700 leading-relaxed">
                  {selectedPlace[`d${lang}`] || selectedPlace.dtr}
                </p>
              </div>
              <div className="bg-gradient-to-br from-[#1B3A2D] to-[#2E5A46] rounded-lg p-6 text-white flex flex-col justify-center">
                <p className="text-sm opacity-75 mb-2">{t('location')}</p>
                <p className="text-2xl font-bold mb-6">Lat: {selectedPlace.lat}</p>
                <p className="text-2xl font-bold mb-6">Lng: {selectedPlace.lng}</p>
                <button className="bg-[#C9A600] hover:bg-[#E0BC00] text-[#1B3A2D] font-semibold px-6 py-3 rounded-lg transition-colors">
                  {t('openMap')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
