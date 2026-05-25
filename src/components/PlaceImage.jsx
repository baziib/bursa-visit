import { useState } from 'react'
import { PLACE_IMAGES } from '../data/images'
import { CAT_META } from '../data/categories'

export default function PlaceImage({ place, className = '' }) {
  const [failed, setFailed] = useState(false)
  const cat = CAT_META[place.cat]
  const url = PLACE_IMAGES[place.id]

  if (!url || failed) {
    return (
      <div className={`flex items-center justify-center ${className}`}
        style={{ background: cat.grad }}>
        <span style={{ fontSize: '2.8rem' }}>{cat.icon}</span>
      </div>
    )
  }

  return (
    <img src={url} alt={place.tr}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)} />
  )
}