// Cards dos serviços oferecidos pela clínica
const servicos = [
  {
    icone: <IconLimpeza />,
    nome: 'Limpeza de Pele',
    subtitulo: 'com Peeling de Diamante',
    descricao:
      'Tratamento profundo que remove células mortas, desobstrui poros e renova a superfície da pele, deixando-a macia, luminosa e oxigenada.',
  },
  {
    icone: <IconSobrancelha />,
    nome: 'Sobrancelha Definitiva',
    subtitulo: 'Micropigmentação',
    descricao:
      'Técnica que desenha fios naturais com pigmento hipoalergênico para realçar o enquadramento do olhar. Resultado elegante e duradouro.',
  },
  {
    icone: <IconBotox />,
    nome: 'Botox',
    subtitulo: 'Aplicação médica',
    descricao:
      'Aplicação precisa de toxina botulínica para suavizar linhas de expressão e rugas, com resultado natural e sem perda de expressividade.',
  },
  {
    icone: <IconPreenchimento />,
    nome: 'Preenchimento',
    subtitulo: 'Ácido Hialurônico',
    descricao:
      'Restaura volume, hidratação e suavidade. Ideal para lábios, maçãs e sulcos, proporcionando rejuvenescimento com aspecto natural.',
  },
]

export default function Servicos() {
  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-16 fade-in">
          <span
            className="inline-block text-sm font-medium tracking-widest uppercase mb-4"
            style={{ color: '#C8837A' }}
          >
            O que oferecemos
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl" style={{ color: '#2D2D2D' }}>
            Nossos Tratamentos
          </h2>
          <div className="mt-4 mx-auto w-12 h-0.5 rounded-full" style={{ backgroundColor: '#C8837A' }} />
        </div>

        {/* Grid de cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicos.map((s, i) => (
            <div
              key={s.nome}
              className={`fade-in fade-in-delay-${i + 1} group p-8 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1`}
              style={{ borderColor: '#F0E4E2', backgroundColor: '#FDFAFA' }}
            >
              {/* Ícone */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors group-hover:bg-rosa-claro"
                style={{ backgroundColor: '#F5E8E6' }}
              >
                {s.icone}
              </div>
              {/* Texto */}
              <h3
                className="font-playfair text-xl mb-1 leading-snug"
                style={{ color: '#2D2D2D' }}
              >
                {s.nome}
              </h3>
              <p className="text-xs font-medium mb-3" style={{ color: '#C8837A' }}>
                {s.subtitulo}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#6B6B6B' }}>
                {s.descricao}
              </p>
            </div>
          ))}
        </div>

        {/* CTA abaixo dos cards */}
        <div className="text-center mt-14 fade-in">
          <a
            href="https://wa.me/5511989086868"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white font-medium transition-all hover:opacity-90 hover:shadow-md"
            style={{ backgroundColor: '#C8837A' }}
          >
            <WhatsAppIconGreen />
            Tirar dúvidas sobre os tratamentos
          </a>
        </div>
      </div>
    </section>
  )
}

function WhatsAppIconGreen() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function IconLimpeza() {
  return (
    <svg width="26" height="26" fill="none" stroke="#A0524A" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  )
}

function IconSobrancelha() {
  return (
    <svg width="26" height="26" fill="none" stroke="#A0524A" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
    </svg>
  )
}

function IconBotox() {
  return (
    <svg width="26" height="26" fill="none" stroke="#A0524A" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  )
}

function IconPreenchimento() {
  return (
    <svg width="26" height="26" fill="none" stroke="#A0524A" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  )
}
