import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-7xl mb-4">✡</div>
        <h1 className="text-5xl font-bold text-navy mb-3">404</h1>
        <p className="text-xl text-brown mb-8">העמוד שחיפשת לא נמצא</p>
        <Link
          to="/"
          className="bg-navy text-cream px-6 py-3 rounded-lg font-bold hover:bg-navy-light transition inline-block"
        >
          חזרה לעמוד הבית
        </Link>
      </div>
    </div>
  )
}
