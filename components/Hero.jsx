// Seção principal com headline, subtítulo, foto da Dina e CTA
export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center pt-20"
      style={{ backgroundColor: '#FDF6F4' }}
    >
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div>
          <span
            className="inline-block text-sm font-medium tracking-widest uppercase mb-6"
            style={{ color: '#C8837A' }}
          >
            Santana · São Paulo
          </span>
          <h1
            className="font-playfair text-4xl md:text-5xl lg:text-6xl leading-tight mb-6"
            style={{ color: '#2D2D2D' }}
          >
            Beleza que cuida de{' '}
            <em className="not-italic" style={{ color: '#C8837A' }}>
              dentro pra fora
            </em>
          </h1>
          <p className="text-lg leading-relaxed mb-8" style={{ color: '#6B6B6B' }}>
            Tratamentos estéticos com cuidado, técnica e afeto. Na Clínica Estética DC, cada
            procedimento é pensado para realçar a sua beleza natural com segurança e resultados reais.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/5511989086868"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-white font-medium text-base transition-all hover:opacity-90 hover:shadow-lg"
              style={{ backgroundColor: '#25D366' }}
            >
              <WhatsAppIcon />
              Agendar pelo WhatsApp
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-base border-2 transition-all hover:bg-rosa-fundo"
              style={{ borderColor: '#C8837A', color: '#C8837A' }}
            >
              Ver tratamentos
            </a>
          </div>
          {/* Credenciais rápidas */}
          <div className="mt-10 flex flex-wrap gap-6">
            <Stat value="+20" label="anos de experiência" />
            <Stat value="2" label="profissionais especializadas" />
            <Stat value="100%" label="foco em você" />
          </div>
        </div>

        {/* Foto da Dina */}
        <div className="relative">
          <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden">
            <img
              src="/gallery/dina.jpg"
              alt="Dina Costa – fundadora da Clínica Estética DC"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* Detalhe decorativo */}
          <div
            className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl -z-10"
            style={{ backgroundColor: '#C8837A', opacity: 0.25 }}
          />
          <div
            className="absolute -top-4 -right-4 w-16 h-16 rounded-full -z-10"
            style={{ backgroundColor: '#C8837A', opacity: 0.2 }}
          />
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div>
      <p className="font-playfair text-2xl font-bold" style={{ color: '#A0524A' }}>
        {value}
      </p>
      <p className="text-sm" style={{ color: '#6B6B6B' }}>
        {label}
      </p>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
