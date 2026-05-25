import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const LANGS = ['tr', 'en', 'fr', 'ar']

export default function Navbar({ lang, setLang, t }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const isRTL = lang === 'ar'

  const links = [
    { path: '/',        label: t('nav.home')    },
    { path: '/explore', label: t('nav.explore') },
    { path: '/map',     label: t('nav.map')     },
    { path: '/about',   label: t('nav.about')   },
    { path: '/suggest', label: t('nav.suggest') },
  ]

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  return (
    <nav
      dir={isRTL ? 'rtl' : 'ltr'}
      className="bg-[#1B3A2D] sticky top-0 z-50 shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="text-[#C9A600] font-bold tracking-widest text-xs uppercase hover:opacity-80 transition-opacity whitespace-nowrap"
          style={{ fontFamily: "'Cinzel', serif", letterSpacing: '2px' }}
        >
          BURSA'YI ZİYARET ET
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5">
          {links.map(({ path, label }) => (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`text-xs font-semibold pb-1 border-b-2 transition-all whitespace-nowrap ${
                isActive(path)
                  ? 'text-[#C9A600] border-[#C9A600]'
                  : 'text-[#8EBE9E] border-transparent hover:text-[#C9A600]'
              }`}
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              {label}
            </button>
          ))}

          {/* Language switcher */}
          <div className="flex gap-1 ml-3 pl-3 border-l border-white/15">
            {LANGS.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase transition-all ${
                  lang === l
                    ? 'bg-[#C9A600] text-[#1B3A2D]'
                    : 'bg-white/10 text-[#8EBE9E] hover:bg-white/20'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile: lang + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          {LANGS.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`text-[9px] font-bold px-2 py-1 rounded-full uppercase ${
                lang === l ? 'bg-[#C9A600] text-[#1B3A2D]' : 'bg-white/10 text-[#8EBE9E]'
              }`}
            >
              {l}
            </button>
          ))}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#C9A600] ml-2 text-xl"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0D2B1E] border-t border-white/10 px-4 py-3 flex flex-col gap-3">
          {links.map(({ path, label }) => (
            <button
              key={path}
              onClick={() => { navigate(path); setMenuOpen(false) }}
              className={`text-left text-sm py-1 font-semibold transition-colors ${
                isActive(path) ? 'text-[#C9A600]' : 'text-[#8EBE9E] hover:text-[#C9A600]'
              }`}
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
