// Seção "Quem Somos" — Dina (esteticista) e Dra. Sara (médica)
const profissionais = [
  {
    nome: 'Dina Maria Carreira da Costa',
    cargo: 'Esteticista & Fundadora',
    bio: 'Com mais de 20 anos de experiência em estética, Dina construiu a Clínica DC com base em cuidado genuíno, técnica apurada e escuta atenta. Cada cliente é tratada como única, com protocolos personalizados para realçar sua beleza natural.',
    detalhes: ['+20 anos de experiência', 'Esteticista especializada', 'Fundadora da Clínica DC'],
    foto: '/gallery/dina.jpg',
    fotoAlt: 'Dina Maria Carreira da Costa – esteticista e fundadora',
  },
  {
    nome: 'Dra. Sara Carreira',
    cargo: 'Médica & Biomédica Esteta',
    bio: 'Médica com CRM-SP 233271 e biomédica esteta com CRBM-SP 41389, Dra. Sara traz o rigor científico e a precisão clínica para os procedimentos médicos da clínica. Sua atuação garante segurança, controle e resultados de alta qualidade.',
    detalhes: ['CRM-SP 233271', 'CRBM-SP 41389', 'Medicina estética avançada'],
    foto: '/gallery/Sara.jpg',
    fotoAlt: 'Dra. Sara Carreira – médica e biomédica esteta',
  },
]

export default function QuemSomos() {
  return (
    <section id="quem-somos" style={{ backgroundColor: '#FDF6F4' }} className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-16 fade-in">
          <span
            className="inline-block text-sm font-medium tracking-widest uppercase mb-4"
            style={{ color: '#C8837A' }}
          >
            Nossa equipe
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl" style={{ color: '#2D2D2D' }}>
            Quem Somos
          </h2>
          <div className="mt-4 mx-auto w-12 h-0.5 rounded-full" style={{ backgroundColor: '#C8837A' }} />
          <p className="mt-6 max-w-xl mx-auto text-base leading-relaxed" style={{ color: '#6B6B6B' }}>
            Uma equipe formada por experiência e afeto, com o compromisso de cuidar de você com técnica,
            segurança e atenção.
          </p>
        </div>

        {/* Cards das profissionais */}
        <div className="grid md:grid-cols-2 gap-10">
          {profissionais.map((p, i) => (
            <div
              key={p.nome}
              className={`fade-in fade-in-delay-${i + 1} flex flex-col rounded-3xl overflow-hidden border`}
              style={{ borderColor: '#F0E4E2', backgroundColor: '#FFFFFF' }}
            >
              {/* Foto da profissional */}
              <div className="w-full h-72 overflow-hidden">
                <img
                  src={p.foto}
                  alt={p.fotoAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Conteúdo */}
              <div className="p-8">
                <h3
                  className="font-playfair text-2xl mb-1"
                  style={{ color: '#2D2D2D' }}
                >
                  {p.nome}
                </h3>
                <p className="text-sm font-medium mb-4" style={{ color: '#C8837A' }}>
                  {p.cargo}
                </p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#6B6B6B' }}>
                  {p.bio}
                </p>
                {/* Badges de credenciais */}
                <div className="flex flex-wrap gap-2">
                  {p.detalhes.map((d) => (
                    <span
                      key={d}
                      className="px-3 py-1 text-xs rounded-full font-medium"
                      style={{ backgroundColor: '#FDF6F4', color: '#A0524A', border: '1px solid #E8B4AF' }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
