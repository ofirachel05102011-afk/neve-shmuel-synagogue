import PageHeader from '../components/PageHeader'

export default function AboutPage() {
  return (
    <div>
      <PageHeader title="אודות בית הכנסת" subtitle="היסטוריה של מעל 65 שנה" />

      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="/images/exterior.webp"
              alt="חזית בית הכנסת"
              className="w-full h-72 object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-navy mb-4">ההיסטוריה</h2>
            <div className="w-16 h-1 bg-gold mb-4"></div>
            <p className="text-lg text-brown leading-relaxed">
              בית הכנסת נווה שמואל הוקם בשנת <span className="font-bold text-navy">1958</span> ומאז
              משמש בית תפילה לעשרות מתפללים. במשך עשרות השנים שעברו, בית הכנסת היה ועודנו
              לב הקהילה - מקום של תפילה, לימוד תורה וחיי קהילה.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
          <div className="md:order-2 rounded-lg overflow-hidden shadow-xl">
            <img
              src="/images/interior-2.webp"
              alt="פנים בית הכנסת"
              className="w-full h-72 object-cover"
            />
          </div>
          <div className="md:order-1">
            <h2 className="text-3xl font-bold text-navy mb-4">הנהלה</h2>
            <div className="w-16 h-1 bg-gold mb-4"></div>
            <p className="text-lg text-brown leading-relaxed mb-3">
              כיום בית הכנסת מנוהל בהתנדבות על ידי שלושה גבאים:
            </p>
            <ul className="space-y-2 text-lg text-brown">
              <li className="flex items-center gap-3">
                <span className="text-gold text-2xl">✦</span>
                <span><strong>אבי שני</strong></span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold text-2xl">✦</span>
                <span><strong>שלמה גוטמן</strong> - 054-4343119</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-gold text-2xl">✦</span>
                <span><strong>שניר רוזנפלד</strong> - 054-4812227</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-warm rounded-lg p-6 text-center border-r-4 border-gold">
            <div className="text-4xl mb-2">📍</div>
            <h3 className="text-xl font-bold text-navy mb-1">כתובת</h3>
            <p className="text-brown">רחוב קפלן 4, ראשון לציון</p>
          </div>
          <div className="bg-warm rounded-lg p-6 text-center border-r-4 border-gold">
            <div className="text-4xl mb-2">📜</div>
            <h3 className="text-xl font-bold text-navy mb-1">סגנון תפילה</h3>
            <p className="text-brown">אשכנז</p>
          </div>
        </div>
      </div>
    </div>
  )
}
