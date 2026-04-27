import PageHeader from '../components/PageHeader'

export default function PrayerTimesPage() {
  return (
    <div>
      <PageHeader title="זמני תפילה" subtitle="לוח הזמנים של בית הכנסת" />

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {/* Weekday */}
        <section className="bg-white rounded-lg shadow-lg overflow-hidden border-t-4 border-gold">
          <div className="bg-navy text-cream py-4 px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gold-light text-center">
              ימי חול
            </h2>
          </div>
          <div className="p-6 md:p-8">
            <PrayerRow label="שחרית" time="7:30" />
            <PrayerRow label="שיעור תורה" time="19:30" />
            <PrayerRow label="ערבית" time="20:30" last />
          </div>
        </section>

        {/* Shabbat */}
        <section className="bg-white rounded-lg shadow-lg overflow-hidden border-t-4 border-gold">
          <div className="bg-navy text-cream py-4 px-6">
            <h2 className="text-2xl md:text-3xl font-bold text-gold-light text-center">
              שבתות וימים טובים
            </h2>
          </div>
          <div className="p-6 md:p-8">
            <PrayerRow
              label="מנחה וקבלת שבת"
              time="15 דקות אחרי הדלקת נרות"
              note="ערב שבת"
            />
            <PrayerRow label="שחרית - מניין ראשון" time="6:00" />
            <PrayerRow label="שחרית - מניין שני" time="8:00" />
            <PrayerRow
              label="מנחה"
              time="10 דקות לפני הדלקת נרות"
              note="של ערב שבת/חג"
            />
            <PrayerRow
              label='ערבית של מוצ"ש/מוצאי חג'
              time="צאת הכוכבים"
              last
            />
          </div>
        </section>

        <div className="bg-warm rounded-lg p-6 text-center border-r-4 border-gold">
          <p className="text-brown text-lg">
            💡 לעדכונים שוטפים בזמני התפילה, ניתן ליצור קשר עם הגבאים
          </p>
          <p className="text-navy font-bold mt-2">
            שלמה גוטמן: <a href="tel:0544343119" className="text-gold-dark hover:underline">054-4343119</a>
          </p>
        </div>
      </div>
    </div>
  )
}

function PrayerRow({ label, time, note, last }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between py-4 ${!last ? 'border-b border-warm' : ''}`}>
      <div>
        <h3 className="text-lg md:text-xl font-bold text-navy">{label}</h3>
        {note && <p className="text-sm text-brown">{note}</p>}
      </div>
      <div className="text-xl md:text-2xl font-bold text-gold-dark sm:text-left mt-1 sm:mt-0">
        {time}
      </div>
    </div>
  )
}
