# BURSA'YI ZİYARET ET 🕌

Guide touristique interactif de Bursa, Turquie — 55 lieux, 4 langues.

## Installation

```bash
npm install
npm run dev
```

## Structure
```
src/
  data/
    places.js       ← 55 lieux avec descriptions 4 langues + images
    images.js       ← URLs Wikipedia des photos
    categories.js   ← Métadonnées des catégories
    translations.js ← Traductions TR/EN/FR/AR
  components/
    Navbar.jsx
  pages/
    Home.jsx
    Explore.jsx
    Map.jsx
    About.jsx
    Suggest.jsx
```

## Technologies
- React 18 + Vite
- React Router DOM v6
- Tailwind CSS (CDN)
- OpenStreetMap (iframe)
- Google Fonts (Cinzel, Crimson Text, Cairo)
