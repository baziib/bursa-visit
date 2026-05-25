import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PLACES } from '../data/places'
import { CAT_META, CATEGORY_KEYS } from '../data/categories'
import PlaceImage from '../components/PlaceImage'

function PlaceCard({ place, lang, t, onClick }) {
  const name = place[lang] || place.tr
  const desc = place[`d${lang}`] || place.dtr
  const cat = CAT_META[place.cat]
  return (
    <div onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-[#C9A600]">
      <div className="h-44 overflow-hidden relative">
        <PlaceImage place={place} className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
        {place.star && <span className="absolute top-2 right-2 bg-[#C9A600] text-[#1B3A2D] text-[10px] font-bold px-2 py-1 rounded z-10">★</span>}
        <span className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full z-10">{cat?.icon} {cat?.[lang]||cat?.tr}</span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-[#1B3A2D] mb-1 text-sm leading-tight">{name}</h3>
        <p className="text-[10px] text-[#C9A600] font-semibold mb-1">📍 {place.dist}</p>
        <p className="text-xs text-gray-500 line-clamp-2">{desc}</p>
      </div>
    </div>
  )
}

function PlaceModal({ place, lang, t, onClose }) {
  const name = place[lang] || place.tr
  const desc = place[`d${lang}`] || place.dtr
  const cat = CAT_META[place.cat]
  const mapUrl = `https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lng}#map=16/${place.lat}/${place.lng}`
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}>
        {/* Image */}
        <div className="h-60 relative overflow-hidden rounded-t-2xl">
          <PlaceImage place={place} className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <button onClick={onClose}
            className="absolute top-3 right-3 bg-white/20 text-white rounded-full w-9 h-9 flex items-center justify-center backdrop-blur-sm hover:bg-white/40 text-lg z-10">
            ✕
          </button>
          <div className="absolute bottom-4 left-5 z-10">
            <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm border border-white/20">
              {cat?.icon} {cat?.[lang]||cat?.tr}
            </span>
            <h2 className="text-white text-xl font-bold mt-2 leading-tight" style={{fontFamily:"'Cinzel',serif"}}>{name}</h2>
          </div>
        </div>
        {/* Body */}
        <div className="p-6">
          <div className="flex flex-wrap gap-4 mb-5 p-3 bg-gray-50 rounded-xl text-sm">
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">{t('district')}</p>
              <p className="font-semibold text-[#1B3A2D]">{place.dist}, Bursa</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1">GPS</p>
              <p className="font-semibold text-[#1B3A2D]">{place.lat.toFixed(4)}, {place.lng.toFixed(4)}</p>
            </div>
            {place.star && <span className="self-center bg-[#C9A600] text-[#1B3A2D] text-[10px] font-bold px-2 py-1 rounded">★ Featured</span>}
          </div>
          <p className="text-gray-700 leading-relaxed mb-5 text-base">{desc}</p>
          <div className="flex gap-3 mb-5">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1B3A2D] text-[#C9A600] px-5 py-2.5 rounded font-bold text-sm hover:bg-[#0D2B1E] transition-colors">
              🗺 {t('openMap')}
            </a>
            <button onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors">
              {t('back')}
            </button>
          </div>
          {/* Mini map */}
          <div className="rounded-xl overflow-hidden border border-gray-200">
            <iframe width="100%" height="200" frameBorder="0" title={name}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${place.lng-0.012},${place.lat-0.008},${place.lng+0.012},${place.lat+0.008}&layer=mapnik&marker=${place.lat},${place.lng}`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Explore({ lang, t }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedCat = searchParams.get('cat') || 'all'
  const [search, setSearch] = useState('')
  const [selectedPlace, setSelectedPlace] = useState(null)

  const filtered = useMemo(() => {
    let r = PLACES
    if (selectedCat !== 'all') r = r.filter(p => p.cat === selectedCat)
    if (search) {
      const q = search.toLowerCase()
      r = r.filter(p => (p[lang]||p.tr).toLowerCase().includes(q) || p.dist.toLowerCase().includes(q))
    }
    return r
  }, [selectedCat, search, lang])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-[#1B3A2D] to-[#0D2B1E] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-1" style={{fontFamily:"'Cinzel',serif"}}>{t('allPlaces')}</h1>
          <p className="text-white/50 text-sm" style={{fontFamily:"'Cairo',sans-serif"}}>{filtered.length} {t('results')}</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Search */}
        <div className="flex gap-3 mb-5">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t('search')}
            className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#C9A600] text-sm bg-white shadow-sm"
            style={{fontFamily:"'Cairo',sans-serif"}} />
          {search && <button onClick={() => setSearch('')} className="px-4 py-3 bg-gray-200 rounded-xl text-sm hover:bg-gray-300">✕</button>}
        </div>
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setSearchParams({})}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${selectedCat==='all'?'bg-[#C9A600] text-[#1B3A2D]':'bg-white border border-gray-200 text-gray-600 hover:border-[#C9A600]'}`}>
            🗺 {t('allPlaces')}
          </button>
          {CATEGORY_KEYS.map(cat => (
            <button key={cat} onClick={() => setSearchParams({cat})}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${selectedCat===cat?'text-white':'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'}`}
              style={selectedCat===cat?{background:CAT_META[cat].color}:{}}>
              {CAT_META[cat].icon} {CAT_META[cat][lang]||CAT_META[cat].tr}
            </button>
          ))}
        </div>
        {filtered.length === 0
          ? <p className="text-center py-16 text-gray-400 italic">{t('noResults')}</p>
          : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map(p => <PlaceCard key={p.id} place={p} lang={lang} t={t} onClick={() => setSelectedPlace(p)} />)}
            </div>
        }
      </div>
      {selectedPlace && <PlaceModal place={selectedPlace} lang={lang} t={t} onClose={() => setSelectedPlace(null)} />}
    </div>
  )
}
