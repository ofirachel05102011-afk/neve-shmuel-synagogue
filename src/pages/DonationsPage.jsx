import PageHeader from '../components/PageHeader'

export default function DonationsPage() {
  return (
    <div>
      <PageHeader title="תרומות" subtitle="בזכות תורמיו, בית הכנסת ממשיך לפעול" />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <section className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="bg-gradient-to-l from-gold to-gold-light p-6 text-center">
            <div className="text-5xl mb-2">💝</div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy">
              תרומה בהעברה בנקאית
            </h2>
          </div>

          <div className="p-8">
            <p className="text-brown text-lg leading-relaxed mb-6 text-center">
              ניתן להעביר לבית הכנסת תרומות באמצעות העברה בנקאית.
              תרומתכם תסייע בהמשך פעילות בית הכנסת ובאחזקתו.
            </p>

            <div className="bg-warm rounded-lg p-6 space-y-3 border-2 border-gold/40">
              <BankRow label="בנק" value="31" />
              <BankRow label="סניף" value="032" />
              <BankRow label="מספר חשבון" value="840403" />
              <BankRow label="IBAN" value="IL470310320000000840403" mono />
            </div>

            <div className="mt-6 bg-navy text-cream rounded-lg p-5 text-center">
              <p className="text-gold-light font-bold mb-1">תזכו למצוות</p>
              <p className="text-sm opacity-90">
                "ועשו לי מקדש ושכנתי בתוכם" (שמות כ״ה, ח׳)
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 text-center">
          <p className="text-brown">
            לשאלות בנושא תרומות ניתן ליצור קשר עם הגבאים -{' '}
            <a href="tel:0544343119" className="text-navy font-bold hover:text-gold-dark">שלמה גוטמן: 054-4343119</a>
          </p>
        </section>
      </div>
    </div>
  )
}

function BankRow({ label, value, mono }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gold/20 pb-2 last:border-0 last:pb-0">
      <span className="text-brown font-medium">{label}</span>
      <span className={`text-navy font-bold text-lg ${mono ? 'font-mono tracking-wider text-base' : ''}`}>
        {value}
      </span>
    </div>
  )
}
