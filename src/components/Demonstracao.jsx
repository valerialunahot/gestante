import { useEffect, useRef } from 'react'
import { IMG } from '../constants'

const scrollToPlanos = () => {
  document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })
}

function MarqueeCarousel() {
  const trackRef = useRef(null)
  const pausedRef = useRef(false)
  const resumeTimer = useRef(null)

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf

    const loop = () => {
      if (!pausedRef.current && !reduced) {
        el.scrollLeft += 0.7
      }
      // loop infinito: metade do conteúdo é duplicada
      const half = el.scrollWidth / 2
      if (el.scrollLeft >= half) el.scrollLeft -= half
      else if (el.scrollLeft <= 0) el.scrollLeft += half
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const pause = () => {
      clearTimeout(resumeTimer.current)
      pausedRef.current = true
    }
    const scheduleResume = () => {
      clearTimeout(resumeTimer.current)
      resumeTimer.current = setTimeout(() => {
        pausedRef.current = false
      }, 1800)
    }

    el.addEventListener('touchstart', pause, { passive: true })
    el.addEventListener('touchend', scheduleResume, { passive: true })
    el.addEventListener('pointerdown', pause)
    el.addEventListener('pointerup', scheduleResume)
    el.addEventListener('mouseenter', pause)
    el.addEventListener('mouseleave', scheduleResume)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resumeTimer.current)
      el.removeEventListener('touchstart', pause)
      el.removeEventListener('touchend', scheduleResume)
      el.removeEventListener('pointerdown', pause)
      el.removeEventListener('pointerup', scheduleResume)
      el.removeEventListener('mouseenter', pause)
      el.removeEventListener('mouseleave', scheduleResume)
    }
  }, [])

  const slides = [...IMG.carrossel, ...IMG.carrossel]

  return (
    <div className="relative py-2" aria-label="Fotos da caderneta da gestante montada">
      <div ref={trackRef} className="no-scrollbar flex gap-5 overflow-x-auto">
        {slides.map((src, i) => (
          <div
            key={i}
            className="w-[240px] sm:w-[300px] shrink-0 rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-blush/50"
          >
            <img
              src={src}
              alt={`Caderneta da gestante montada, foto ${(i % IMG.carrossel.length) + 1}`}
              loading={i < 3 ? 'eager' : 'lazy'}
              decoding="async"
              draggable="false"
              className="w-full h-auto select-none"
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-blush-soft to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-blush-soft to-transparent" />
    </div>
  )
}

function DestaqueCard({ img, emoji, titulo, texto, alt }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg shadow-blush/40 overflow-hidden border border-blush/50 flex flex-col">
      <div className="relative bg-blush-soft">
        <img src={img} alt={alt} loading="lazy" decoding="async" className="w-full h-auto" />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur rounded-full w-11 h-11 grid place-items-center text-xl shadow">
          {emoji}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-vinho mb-2">{titulo}</h3>
        <p className="text-vinho/70 text-[15px] leading-relaxed">{texto}</p>
      </div>
    </div>
  )
}

export function Demonstracao() {
  return (
    <section className="bg-blush-soft py-16 px-0">
      <div className="text-center px-5 mb-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mb-3">
          Olha como o kit fica pronto 💕
        </h2>
        <p className="text-vinho/70 text-[16px] max-w-md mx-auto">
          Eu montei cada pecinha aqui no meu ateliê pra você ver o resultado de verdade, sem filtro.
        </p>
      </div>

      <MarqueeCarousel />

      <p className="text-center text-rose-deep font-medium text-[15px] mt-6 px-5">
        Olha o acabamento, gente! É esse capricho que faz a cliente pagar feliz, sem pedir desconto. ✨
      </p>

      <div className="max-w-5xl mx-auto px-5 mt-12 grid gap-6 sm:grid-cols-3">
        <DestaqueCard
          img={IMG.chaveiro}
          emoji="🔑"
          titulo="Chaveiro de Versículos"
          alt="Chaveiro de versículos montado"
          texto="Aquele detalhezinho que ninguém esperava receber. A cliente abre o presente, encontra o chaveiro e pronto, ela lembra de você em toda gestante amiga que aparecer."
        />
        <DestaqueCard
          img={IMG.bloquinho}
          emoji="📒"
          titulo="Bloquinho da Gestante"
          alt="Bloquinho da gestante montado"
          texto="Fofo demais, gente. Serve pra vender junto no combo ou avulso, e deixa seu kit com cara de papelaria fina."
        />
        <DestaqueCard
          img={IMG.embalagem}
          emoji="🎁"
          titulo="Embalagem Linda e Criativa"
          alt="Embalagem criativa do combo"
          texto="Porque entrega bonita vira foto no story da cliente. E foto no story vira encomenda nova chegando no seu WhatsApp."
        />
      </div>

      <div className="text-center mt-10 px-5">
        <button
          onClick={scrollToPlanos}
          className="btn-rose w-full sm:w-auto bg-rose text-white font-bold text-lg rounded-full px-10 shadow-xl"
          style={{ paddingTop: 18, paddingBottom: 18 }}
        >
          Quero Criar Esses Mimos 💗
        </button>
      </div>
    </section>
  )
}

export function Miolos() {
  const cards = [
    {
      img: IMG.mioloCaderneta,
      emoji: '📖',
      titulo: 'Miolo da Caderneta da Gestante',
      texto:
        'Páginas iniciais, consultas, checklist, páginas de sentimentos e muito mais. A gestante preenche durante toda a gravidez e guarda de lembrança pra sempre.',
      alt: 'Miolo da caderneta da gestante diagramado',
    },
    {
      img: IMG.divisorias,
      emoji: '🗂️',
      titulo: 'Divisórias + Páginas Adicionais',
      texto: 'Pra caderneta ficar organizadinha, completa e com acabamento de produto caro.',
      alt: 'Divisórias e páginas adicionais',
    },
    {
      img: IMG.mioloMinisterio,
      emoji: '✝️',
      titulo: 'Miolo do Ministério Diagramado',
      texto: 'Última versão, o queridinho das clientes cristãs, pronto pra encadernação.',
      alt: 'Miolo do ministério diagramado',
    },
  ]

  return (
    <section className="bg-azul-soft py-16 px-5">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-4">
          <span className="text-3xl" aria-hidden>📒</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mt-2 mb-4">
            O miolo já vem todo diagramado, prontinho pra encadernar
          </h2>
          <p className="text-vinho/75 text-[16px] leading-relaxed max-w-2xl mx-auto">
            Se você já passou horas no Canva ajustando margem, alinhando página e refazendo tudo
            porque a impressão saiu torta, você sabe o quanto isso cansa. Aqui esse trabalho já foi
            feito com todo cuidado. Você só baixa, imprime e encaderna.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3 mt-10">
          {cards.map((c) => (
            <div
              key={c.titulo}
              className="bg-white rounded-3xl shadow-lg shadow-azul-bebe/50 overflow-hidden border border-azul-bebe/60"
            >
              <img src={c.img} alt={c.alt} loading="lazy" decoding="async" className="w-full h-auto bg-azul-soft" />
              <div className="p-6">
                <h3 className="font-display text-lg font-bold text-vinho mb-2">
                  <span className="mr-1.5">{c.emoji}</span>
                  {c.titulo}
                </h3>
                <p className="text-vinho/70 text-[15px] leading-relaxed">{c.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
