import { createContext, useContext, useState, useEffect } from 'react'
import { WIKI_TITLES } from '../data/wikiTitles'

const ImagesContext = createContext({})

// Split array into chunks
const chunk = (arr, size) =>
  Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  )

async function fetchBatch(ids) {
  const titles = ids.map(id => WIKI_TITLES[id]).join('|')
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titles)}&prop=pageimages&pithumbsize=640&format=json&origin=*`
  const res = await fetch(url)
  const data = await res.json()
  const pages = data?.query?.pages || {}

  // Build title → url map
  const map = {}
  for (const page of Object.values(pages)) {
    if (page.thumbnail?.source) {
      map[page.title] = page.thumbnail.source
    }
  }
  return map
}

export function ImagesProvider({ children }) {
  const [images, setImages] = useState({}) // placeId → imageUrl
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const allIds = Object.keys(WIKI_TITLES).map(Number)
    const batches = chunk(allIds, 50)

    Promise.all(batches.map(fetchBatch))
      .then(results => {
        const titleMap = Object.assign({}, ...results) // title → url

        // Build placeId → url
        const idMap = {}
        for (const [id, title] of Object.entries(WIKI_TITLES)) {
          // Wikipedia API may normalize titles (spaces vs underscores)
          const normalizedTitle = title.replace(/_/g, ' ')
          const url = titleMap[normalizedTitle] || titleMap[title]
          if (url) idMap[Number(id)] = url
        }
        setImages(idMap)
      })
      .catch(err => console.warn('Image fetch error:', err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <ImagesContext.Provider value={{ images, loading }}>
      {children}
    </ImagesContext.Provider>
  )
}

export const useImages = () => useContext(ImagesContext)
