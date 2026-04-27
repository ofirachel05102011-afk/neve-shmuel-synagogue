import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-navy text-cream mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-gold-light mb-3">בית הכנסת נווה שמואל</h3>
          <p className="text-sm leading-relaxed">
            בית תפילה לעדת אשכנז<br />
            פועל ברציפות משנת 1958<br />
            רחוב קפלן 4, ראשון לציון
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gold-light mb-3">צרו קשר</h3>
          <ul className="text-sm space-y-1">
            <li>אבי שני - גבאי</li>
            <li>שלמה גוטמן - <a href="tel:0544343119" className="hover:text-gold-light">054-4343119</a></li>
            <li>שניר רוזנפלד - <a href="tel:0544812227" className="hover:text-gold-light">054-4812227</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gold-light mb-3">ניווט מהיר</h3>
          <ul className="text-sm space-y-1">
            <li><Link to="/prayer-times" className="hover:text-gold-light">זמני תפילה</Link></li>
            <li><Link to="/torah-lessons" className="hover:text-gold-light">שיעורי תורה</Link></li>
            <li><Link to="/bar-mitzvah" className="hover:text-gold-light">בר מצוות</Link></li>
            <li><Link to="/donations" className="hover:text-gold-light">תרומות</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-light">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-xs text-gold-light/70">
          © {new Date().getFullYear()} בית הכנסת נווה שמואל. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  )
}
