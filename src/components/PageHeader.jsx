export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-gradient-to-l from-navy to-navy-light text-cream py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="text-gold-light text-4xl mb-2">✡</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">{title}</h1>
        {subtitle && <p className="text-gold-light text-lg">{subtitle}</p>}
      </div>
    </div>
  )
}
