import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const images = [
  { src: '/images/interior-1.webp', caption: 'אולם התפילה' },
  { src: '/images/exterior.webp', caption: 'חזית בית הכנסת' },
  { src: '/images/interior-2.webp', caption: 'בתפילה' },
  { src: '/images/torah-scrolls.webp', caption: 'ספרי התורה' },
]

export default function GalleryPage() {
  const [active, setActive] = useState(null)

  return (
    <div>
      <PageHeader title="גלריה" subtitle="תמונות מבית הכנסת" />

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(img)}
              className="group relative overflow-hidden rounded-lg shadow-md aspect-[4/3] bg-warm"
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 opacity-0 group-hover:opacity-100 transition">
                <p className="text-cream font-bold text-right">{img.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 bg-navy/95 z-50 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-4 left-4 text-cream text-4xl hover:text-gold-light"
            onClick={() => setActive(null)}
            aria-label="סגור"
          >
            ✕
          </button>
          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={active.src}
              alt={active.caption}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="text-gold-light text-xl mt-4 font-bold">{active.caption}</p>
          </div>
        </div>
      )}
    </div>
  )
}
