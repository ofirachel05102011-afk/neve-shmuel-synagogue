import PageHeader from '../components/PageHeader'

export default function BarMitzvahPage() {
  return (
    <div>
      <PageHeader title="בר מצוות ושבתות חתן" subtitle="מזל טוב!" />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center">
          <div className="text-6xl mb-6">✡</div>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            הציבור מוזמן ליצור איתנו קשר
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-xl text-brown leading-relaxed mb-8">
            לעליה לתורה, חגיגות בר מצווה ושבתות חתן בבית הכנסת נווה שמואל,
            ניתן ליצור קשר עם:
          </p>

          <div className="bg-warm rounded-xl p-8 max-w-md mx-auto border-2 border-gold">
            <h3 className="text-2xl font-bold text-navy mb-2">שלמה גוטמן</h3>
            <p className="text-brown mb-4">גבאי בית הכנסת</p>
            <a
              href="tel:0544343119"
              className="inline-flex items-center gap-2 bg-navy text-cream px-6 py-3 rounded-lg font-bold text-xl hover:bg-navy-light transition"
            >
              <span>📞</span>
              054-4343119
            </a>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <InfoBox
            icon="🎓"
            title="עליה לתורה"
            text="בר מצוות, חתנים, אזכרות ועוד אירועי שמחה"
          />
          <InfoBox
            icon="💍"
            title="שבתות חתן"
            text="חגיגה משפחתית בלב הקהילה הוותיקה"
          />
        </section>
      </div>
    </div>
  )
}

function InfoBox({ icon, title, text }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-center border-t-4 border-gold">
      <div className="text-4xl mb-3">{icon}</div>
      <h3 className="text-xl font-bold text-navy mb-2">{title}</h3>
      <p className="text-brown">{text}</p>
    </div>
  )
}
