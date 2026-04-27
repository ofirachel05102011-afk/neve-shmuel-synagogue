import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/interior-1.webp"
            alt="פנים בית הכנסת נווה שמואל"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/50 to-navy/85" />
        </div>

        <div className="relative z-10 text-center text-cream px-4 max-w-4xl">
          <div className="text-gold-light text-5xl mb-4">✡</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            בית הכנסת נווה שמואל
          </h1>
          <p className="text-xl md:text-2xl text-gold-light mb-2">בית תפילה לעדת אשכנז</p>
          <p className="text-lg md:text-xl mb-8 opacity-90">
            ראשון לציון • פועל ברציפות משנת 1958
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/prayer-times"
              className="bg-gold text-navy px-8 py-3 rounded-lg font-bold text-lg hover:bg-gold-light transition shadow-lg"
            >
              זמני תפילה
            </Link>
            <Link
              to="/about"
              className="bg-cream/10 backdrop-blur border-2 border-gold-light text-cream px-8 py-3 rounded-lg font-bold text-lg hover:bg-cream/20 transition"
            >
              קראו עוד
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <InfoCard
            icon="🕯️"
            title="זמני תפילה"
            text="שחרית, מנחה וערבית - מדי יום"
            link="/prayer-times"
          />
          <InfoCard
            icon="📖"
            title="שיעורי תורה"
            text="מדי ערב בשעה 19:30, ולאחר מכן ערבית"
            link="/torah-lessons"
          />
          <InfoCard
            icon="✡"
            title="בר מצוות"
            text="לעליה לתורה ושבתות חתן - צרו קשר"
            link="/bar-mitzvah"
          />
        </div>
      </section>

      {/* About Brief */}
      <section className="bg-warm py-16">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold text-navy mb-4">ברוכים הבאים</h2>
            <div className="w-20 h-1 bg-gold mb-6"></div>
            <p className="text-lg text-brown leading-relaxed mb-4">
              בית הכנסת נווה שמואל הוקם בשנת 1958 ומאז משמש בית תפילה לעשרות מתפללים נאמנים.
            </p>
            <p className="text-lg text-brown leading-relaxed mb-6">
              כיום בית הכנסת מנוהל בהתנדבות על ידי אבי שני, שלמה גוטמן ושניר רוזנפלד.
              הציבור מוזמן להצטרף אלינו לתפילה, לשיעורי תורה ולשבתות חתן.
            </p>
            <Link
              to="/about"
              className="inline-block text-navy hover:text-gold font-bold border-b-2 border-gold pb-1"
            >
              עוד על בית הכנסת ←
            </Link>
          </div>
          <div className="rounded-lg overflow-hidden shadow-2xl">
            <img
              src="/images/torah-scrolls.webp"
              alt="ספרי תורה"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Address */}
      <section className="bg-navy text-cream py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gold-light mb-3">איך מגיעים אלינו</h2>
          <div className="w-16 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-2xl mb-2">רחוב קפלן 4, ראשון לציון</p>
          <p className="text-lg opacity-80">סגנון תפילה: אשכנז</p>
        </div>
      </section>
    </div>
  )
}

function InfoCard({ icon, title, text, link }) {
  return (
    <Link
      to={link}
      className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl hover:-translate-y-1 transition border-t-4 border-gold block"
    >
      <div className="text-5xl mb-3">{icon}</div>
      <h3 className="text-2xl font-bold text-navy mb-2">{title}</h3>
      <p className="text-brown">{text}</p>
    </Link>
  )
}
