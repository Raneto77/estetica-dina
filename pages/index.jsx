import Head from 'next/head'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Servicos from '../components/Servicos'
import QuemSomos from '../components/QuemSomos'
import Galeria from '../components/Galeria'
import Depoimentos from '../components/Depoimentos'
import CtaFinal from '../components/CtaFinal'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Home() {
  // Ativa animações de fade-in por scroll em toda a página
  useScrollAnimation()

  return (
    <>
      <Head>
        <title>Clínica Estética DC – Santana, São Paulo</title>
        <meta
          name="description"
          content="Clínica Estética DC com Dina Costa e Dra. Sara Carreira. Limpeza de pele, micropigmentação, botox e preenchimento em Santana, SP."
        />
        <meta property="og:title" content="Clínica Estética DC" />
        <meta
          property="og:description"
          content="Tratamentos estéticos com cuidado, técnica e afeto. Santana, São Paulo."
        />
        <meta property="og:type" content="website" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Navbar />
      <main>
        <Hero />
        <Servicos />
        <QuemSomos />
        <Galeria />
        <Depoimentos />
        <CtaFinal />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
