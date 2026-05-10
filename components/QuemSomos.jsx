// Seção "Quem Somos" — Dina (esteticista) e Dra. Sara (médica)
const profissionais = [
  {
    nome: 'Dina Maria Carreira da Costa',
    cargo: 'Esteticista & Fundadora',
    bio: 'Com mais de 24 anos de experiência em estética, Dina construiu a Clínica DC com base em cuidado genuíno, técnica apurada e escuta atenta. Cada cliente é tratada como única, com protocolos personalizados para realçar sua beleza natural.',
    detalhes: [
      '24 anos de experiência',
      'Estética Facial',
      'Microagulhamento',
      'Sobrancelha',
      'Sobrancelha Definitiva',
      'Limpeza de Pele',
    ],
    foto: '/gallery/dina.jpg',
    fotoAlt: 'Dina Maria Carreira da Costa – esteticista e fundadora',
  },
  {
    nome: 'Dra. Sara Carreira',
    cargo: 'Médica & Biomédica Esteta',
    bio: 'Médica com CRM-SP 233271 e biomédica esteta com CRBM-SP 41389, Dra. Sara traz o rigor científico e a precisão clínica para os procedimentos médicos da clínica. Sua atuação garante segurança, controle e resultados de alta qualidade.',
    detalhes: [
      'CRM-SP 233271',
      'CRBM-SP 41389',
      'Botox',
      'Tratamento Capilar',
      'Preenchimento',
      'Bioestimulador',
    ],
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
          <p className="mt-6 max-w-2xl mx-auto text-base leading-relaxed" style={{ color: '#6B6B6B' }}>
            Uma equipe formada por experiência e afeto, com o compromisso de cuidar de você com técnica,
            segurança e atenção.
          </p>
        </div>

        {/* Parágrafo sobre o diferencial do ambiente */}
        <div
          className="fade-in max-w-3xl mx-auto mb-14 px-8 py-8 rounded-3xl text-center"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid #F0E4E2' }}
        >
          <p className="font-playfair italic text-xl leading-relaxed mb-3" style={{ color: '#A0524A' }}>
            "Aqui você não é mais uma cliente numa fila."
          </p>
          <p className="text-base leading-relaxed" style={{ color: '#6B6B6B' }}>
            A Clínica Estética DC funciona num ambiente intimista e acolhedor — longe do frio e da pressa
            das clínicas convencionais. Quando você chega, o espaço é todo seu. Sem espera, sem
            atendimento corrido, sem aquela sensação de linha de produção. É um lugar que foi pensado com
            carinho para que você se sinta à vontade desde o primeiro momento, como se estivesse na casa
            de uma amiga que também é especialista e cuida de você de verdade.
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
              {/* Foto da profissional — altura dobrada para não cortar o rosto */}
              <div className="w-full h-[576px] overflow-hidden">
                <img
                  src={p.foto}
                  alt={p.fotoAlt}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'top center' }}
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
