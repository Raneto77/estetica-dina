// Depoimentos de clientes — substitua pelos depoimentos reais
const depoimentos = [
  {
    nome: 'Cliente A',
    texto:
      'Espaço reservado para depoimento real. Adicione aqui o relato da cliente com nome e foto.',
    servico: 'Limpeza de Pele',
    estrelas: 5,
  },
  {
    nome: 'Cliente B',
    texto:
      'Espaço reservado para depoimento real. Adicione aqui o relato da cliente com nome e foto.',
    servico: 'Micropigmentação',
    estrelas: 5,
  },
  {
    nome: 'Cliente C',
    texto:
      'Espaço reservado para depoimento real. Adicione aqui o relato da cliente com nome e foto.',
    servico: 'Preenchimento',
    estrelas: 5,
  },
]

export default function Depoimentos() {
  return (
    <section id="depoimentos" style={{ backgroundColor: '#FDF6F4' }} className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-14 fade-in">
          <span
            className="inline-block text-sm font-medium tracking-widest uppercase mb-4"
            style={{ color: '#C8837A' }}
          >
            O que dizem sobre nós
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl" style={{ color: '#2D2D2D' }}>
            Depoimentos
          </h2>
          <div className="mt-4 mx-auto w-12 h-0.5 rounded-full" style={{ backgroundColor: '#C8837A' }} />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {depoimentos.map((d, i) => (
            <div
              key={i}
              className={`fade-in fade-in-delay-${i + 1} p-8 rounded-2xl border`}
              style={{ borderColor: '#F0E4E2', backgroundColor: '#FFFFFF' }}
            >
              {/* Estrelas */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: d.estrelas }).map((_, j) => (
                  <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#C8837A">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Aspas decorativas */}
              <p className="font-playfair text-5xl leading-none mb-2" style={{ color: '#E8B4AF' }}>
                "
              </p>

              {/* Texto */}
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#6B6B6B' }}>
                {d.texto}
              </p>

              {/* Autora */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: '#C8837A' }}
                >
                  {d.nome[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: '#2D2D2D' }}>
                    {d.nome}
                  </p>
                  <p className="text-xs" style={{ color: '#C8837A' }}>
                    {d.servico}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
