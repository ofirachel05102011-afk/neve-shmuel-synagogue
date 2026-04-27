import PageHeader from '../components/PageHeader'

export default function TorahLessonsPage() {
  return (
    <div>
      <PageHeader title="שיעורי תורה" subtitle="ב״ה מתקיימים מדי יום" />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <section className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-10">
              <div className="text-5xl mb-4">📖</div>
              <h2 className="text-3xl font-bold text-navy mb-4">לימוד תורה יומי</h2>
              <div className="w-16 h-1 bg-gold mb-6"></div>
              <p className="text-lg text-brown leading-relaxed mb-4">
                ב״ה, בכל יום מתקיים בבית הכנסת שיעור תורה.
              </p>
              <p className="text-lg text-brown leading-relaxed mb-6">
                השיעור נערך מדי ערב בשעה{' '}
                <span className="font-bold text-navy bg-warm px-2 py-1 rounded">19:30</span>
                , ולאחר מכן תפילת ערבית.
              </p>
              <div className="bg-warm p-5 rounded-lg border-r-4 border-gold">
                <p className="text-navy font-bold mb-2">ללוח השיעורים המלא:</p>
                <p className="text-brown">
                  ניתן ליצור קשר עם <strong>שניר רוזנפלד</strong>:
                </p>
                <a
                  href="tel:0544812227"
                  className="inline-block mt-2 text-2xl font-bold text-gold-dark hover:text-gold"
                >
                  054-4812227
                </a>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="/images/torah-scrolls.webp"
                alt="ספרי תורה"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-4 mt-8">
          <ScheduleCard time="19:30" title="שיעור תורה" />
          <ScheduleCard time="20:30" title="ערבית" highlight />
          <ScheduleCard time="כל יום" title="קביעות והתמדה" />
        </div>
      </div>
    </div>
  )
}

function ScheduleCard({ time, title, highlight }) {
  return (
    <div className={`rounded-lg p-6 text-center shadow-md ${highlight ? 'bg-navy text-cream' : 'bg-white border-2 border-warm'}`}>
      <div className={`text-2xl font-bold mb-1 ${highlight ? 'text-gold-light' : 'text-gold-dark'}`}>
        {time}
      </div>
      <div className={`${highlight ? 'text-cream' : 'text-navy'} font-medium`}>{title}</div>
    </div>
  )
}
