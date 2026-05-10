// Galeria de fotos — coloque as imagens reais em /public/gallery/
// Para adicionar fotos: inclua o caminho no array abaixo
const fotosReais = [
  '/gallery/Captura de tela 2026-05-10 095835.png',
]
const totalPlaceholders = 8 // completa até 9 itens

export default function Galeria() {
  return (
    <section id="galeria" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-14 fade-in">
          <span
            className="inline-block text-sm font-medium tracking-widest uppercase mb-4"
            style={{ color: '#C8837A' }}
          >
            Nosso trabalho
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl" style={{ color: '#2D2D2D' }}>
            Galeria
          </h2>
          <div className="mt-4 mx-auto w-12 h-0.5 rounded-full" style={{ backgroundColor: '#C8837A' }} />
          <p className="mt-6 max-w-lg mx-auto text-base leading-relaxed" style={{ color: '#6B6B6B' }}>
            Cada resultado é único. Veja o cuidado e a dedicação que colocamos em cada procedimento.
          </p>
        </div>

        {/* Grid 3 colunas */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Fotos reais */}
          {fotosReais.map((src, i) => (
            <div
              key={src}
              className="fade-in aspect-square rounded-2xl overflow-hidden transition-transform hover:scale-[1.02]"
            >
              <img src={src} alt={`Resultado ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
          {/* Placeholders para os slots ainda sem foto */}
          {Array.from({ length: totalPlaceholders }).map((_, i) => (
            <div
              key={`ph-${i}`}
              className="fade-in aspect-square rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-2 transition-transform hover:scale-[1.02]"
              style={{
                backgroundColor: i % 3 === 0 ? '#E8B4AF' : i % 3 === 1 ? '#EDD5D2' : '#F5E8E6',
                opacity: 0.65,
              }}
            >
              <svg width="32" height="32" fill="none" stroke="#A0524A" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <p className="text-xs font-medium" style={{ color: '#A0524A' }}>
                Foto em breve
              </p>
            </div>
          ))}
        </div>

        {/* Instrução para adicionar fotos reais */}
        <p className="text-center text-xs mt-8" style={{ color: '#B0B0B0' }}>
          Adicione fotos em <code className="bg-gray-100 px-1 rounded">/public/gallery/</code> e
          inclua o caminho no array <code className="bg-gray-100 px-1 rounded">fotosReais</code> neste componente.
        </p>
      </div>
    </section>
  )
}
