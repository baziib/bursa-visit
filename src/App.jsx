import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { useState } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Map from './pages/Map'
import About from './pages/About'
import Suggest from './pages/Suggest'
import Explore from './pages/Explore'
import { TRANSLATIONS } from './data/translations'
import { ImagesProvider } from './context/ImagesContext'

function App() {
  const [lang, setLang] = useState('tr')

  const t = (key) => {
    const keys = key.split('.')
    let value = TRANSLATIONS[lang]
    for (const k of keys) value = value?.[k]
    return value || key
  }

  const Layout = () => (
    <div className="min-h-screen" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar lang={lang} setLang={setLang} t={t} />
      <Outlet />
      <footer className="bg-[#0D2B1E] text-white/40 text-center py-4 text-xs mt-8"
        style={{fontFamily:"'Cairo',sans-serif"}}>
        © 2025 BURSA'YI ZİYARET ET · Images via{' '}
        <a href="https://wikipedia.org" className="text-[#C9A600] hover:underline" target="_blank" rel="noreferrer">
          Wikipedia
        </a>{' '}(CC BY-SA) · Map via OpenStreetMap
      </footer>
    </div>
  )

  const router = createBrowserRouter(
    [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <Home lang={lang} t={t} /> },
          { path: 'map', element: <Map lang={lang} t={t} /> },
          { path: 'about', element: <About lang={lang} t={t} /> },
          { path: 'suggest', element: <Suggest lang={lang} t={t} /> },
          { path: 'explore', element: <Explore lang={lang} t={t} /> },
          { path: '*', element: <Home lang={lang} t={t} /> },
        ],
      },
    ],
    { future: { v7_startTransition: true, v7_relativeSplatPath: true } }
  )

  return (
    <ImagesProvider>
      <RouterProvider router={router} />
    </ImagesProvider>
  )
}

export default App
