import { useNavigate } from 'react-router-dom'
import { PLACES } from '../data/places'
import { CAT_META, CATEGORY_KEYS } from '../data/categories'
import PlaceImage from '../components/PlaceImage'

function PlaceCard({ place, lang, t, onClick }) {
  const name = place[lang] || place.tr
  const desc = place[`d${lang}`] || place.dtr
  const cat = CAT_META[place.cat]
  return (
    <div onClick={onClick}
      className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all cursor-pointer group">
      <div className="h-48 overflow-hidden relative">
        <PlaceImage place={place}
          className="w-full h-full group-hover:scale-105 transition-transform duration-500" />
        {place.star && (
          <span className="absolute top-2 right-2 bg-[#C9A600] text-[#1B3A2D] text-[10px] font-bold px-2 py-1 rounded z-10">★</span>
        )}
        <span className="absolute top-2 left-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded-full backdrop-blur-sm z-10">
          {cat?.icon} {cat?.[lang] || cat?.tr}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg text-[#1B3A2D] mb-1 leading-tight">{name}</h3>
        <p className="text-xs text-[#C9A600] font-semibold mb-2">📍 {place.dist}</p>
        <p className="text-sm text-gray-500 line-clamp-2">{desc}</p>
      </div>
    </div>
  )
}

export default function Home({ lang, t }) {
  const navigate = useNavigate()
  const featured = PLACES.filter(p => p.star).slice(0, 6)

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#1B3A2D] to-[#0D2B1E] text-white py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{backgroundImage:'repeating-linear-gradient(45deg,#C9A600 0,#C9A600 1px,transparent 0,transparent 50%)',backgroundSize:'24px 24px'}} />
        <div className="relative max-w-3xl mx-auto text-center px-6">
          <p className="text-[#C9A600] uppercase tracking-[3px] text-xs font-bold mb-4" style={{fontFamily:"'Cairo',sans-serif"}}>
            BURSA'YI ZİYARET ET
          </p>
          <h1 className="text-5xl md:text-6xl font-bold mb-5 leading-tight" style={{fontFamily:"'Cinzel',serif"}}>
            {t('tagline')}
          </h1>
          <p className="text-lg text-white/70 max-w-xl mx-auto mb-8">{t('taglineSub')}</p>
          <button onClick={() => navigate('/explore')}
            className="bg-[#C9A600] hover:bg-[#E0BC00] text-[#1B3A2D] font-bold px-10 py-4 rounded text-base transition-all hover:-translate-y-1 hover:shadow-lg"
            style={{fontFamily:"'Cinzel',serif",letterSpacing:'1px'}}>
            {t('btnExplore')}
          </button>
          <div className="flex justify-center gap-10 mt-10">
            {[['55', lang==='fr'?'Lieux':lang==='ar'?'مكان':lang==='en'?'Places':'Yer'],
              ['8', lang==='fr'?'Catégories':lang==='ar'?'فئات':lang==='en'?'Categories':'Kategori'],
              ['4', lang==='fr'?'Langues':lang==='ar'?'لغات':lang==='en'?'Languages':'Dil']
             ].map(([n,l]) => (
              <div key={l} className="text-center">
                <span className="block text-2xl font-bold text-[#C9A600]" style={{fontFamily:"'Cinzel',serif"}}>{n}</span>
                <span className="text-xs text-white/50 uppercase tracking-wide">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-[#1B3A2D]" style={{fontFamily:"'Cinzel',serif"}}>{t('featured')}</h2>
            <div className="w-12 h-0.5 bg-[#C9A600] mt-2" />
          </div>
          <button onClick={() => navigate('/explore')} className="text-[#C9A600] font-semibold text-sm hover:underline">
            {t('viewAll')} →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => (
            <PlaceCard key={p.id} place={p} lang={lang} t={t} onClick={() => navigate(`/explore?id=${p.id}`)} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-[#F0EBE1]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-[#1B3A2D] mb-2" style={{fontFamily:"'Cinzel',serif"}}>
            {t('browseByCategory')}
          </h2>
          <div className="w-12 h-0.5 bg-[#C9A600] mx-auto mb-10" />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {CATEGORY_KEYS.map(cat => (
              <button key={cat} onClick={() => navigate(`/explore?cat=${cat}`)}
                className="p-4 rounded-xl text-center transition-all hover:shadow-lg hover:-translate-y-1 bg-white border border-transparent hover:border-[#C9A600]">
                <div className="text-3xl mb-2">{CAT_META[cat].icon}</div>
                <div className="text-xs font-bold text-[#1B3A2D]" style={{fontFamily:"'Cairo',sans-serif"}}>
                  {CAT_META[cat][lang] || CAT_META[cat].tr}
                </div>
                <div className="text-[10px] text-gray-400 mt-1">
                  {PLACES.filter(p => p.cat === cat).length} {lang==='fr'?'lieux':lang==='ar'?'مكان':lang==='en'?'places':'yer'}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
