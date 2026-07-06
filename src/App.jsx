import { useState } from 'react'
import { UrgencyBar } from './components/Timer'
import { Hero, Transicao } from './components/Hero'
import { Demonstracao, Miolos } from './components/Demonstracao'
import { TudoQueRecebe, Diferenciais, Motivos, RendaExtra } from './components/Oferta'
import { Feedbacks, QuemELina, Garantia, Faq } from './components/Social'
import { Planos, PopupDownsell, CtaFinal } from './components/Planos'

export default function App() {
  const [downsellOpen, setDownsellOpen] = useState(false)
  const openDownsell = () => setDownsellOpen(true)

  return (
    <>
      <UrgencyBar />
      <main>
        <Hero />
        <Transicao />
        <Demonstracao />
        <Miolos />
        <TudoQueRecebe />
        <Diferenciais />
        <Motivos />
        <RendaExtra />
        <Feedbacks />
        <QuemELina />
        <Planos onBasicoClick={openDownsell} />
        <Garantia />
        <Faq />
        <CtaFinal onBasicoClick={openDownsell} />
      </main>
      <PopupDownsell open={downsellOpen} onClose={() => setDownsellOpen(false)} />
    </>
  )
}
