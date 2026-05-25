import { useState } from 'react'

/**
 * ImageWithFallback: Renders an image with enhanced error handling, retry logic, and a fallback icon.
 * Props:
 *  - src: image URL
 *  - alt: alt text
 *  - icon: fallback icon (emoji/string)
 *  - iconBg: background color for fallback icon
 *  - className: Tailwind classes for the img element
 *  - onError: optional callback on error
 */
export function ImageWithFallback({ src, alt, icon, iconBg, className = '', onError }) {
  const [isError, setIsError] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [retryCount, setRetryCount] = useState(0)

  const handleError = () => {
    setIsError(true)
    setIsLoading(false)
    onError?.()
  }

  const handleLoad = () => {
    setIsLoading(false)
    setIsError(false)
  }

  const handleRetry = () => {
    setIsError(false)
    setIsLoading(true)
    setRetryCount(c => c + 1)
  }

  const retryKey = `${src}?retry=${retryCount}`

  return (
    <>
      {/* Image */}
      <img
        key={retryKey}
        src={retryKey}
        alt={alt}
        className={`${className} ${isError ? 'hidden' : ''}`}
        onLoad={handleLoad}
        onError={handleError}
      />
      {/* Fallback: Error state with retry button */}
      {isError && (
        <div
          className={`${className} hidden items-center justify-center flex-col gap-3`}
          style={{ background: iconBg, display: 'flex' }}
        >
          <div className="text-5xl">{icon}</div>
          <button
            onClick={handleRetry}
            className="text-xs bg-white/20 hover:bg-white/40 text-white px-3 py-1 rounded backdrop-blur-sm transition-colors"
          >
            Retry
          </button>
        </div>
      )}
      {/* Fallback: Loading state (animated skeleton) */}
      {isLoading && !isError && (
        <div
          className={`${className} hidden items-center justify-center`}
          style={{ background: iconBg, display: 'flex' }}
        >
          <div className="text-5xl opacity-50 animate-pulse">{icon}</div>
        </div>
      )}
    </>
  )
}
