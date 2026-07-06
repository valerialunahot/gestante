import { IMG } from '../constants'

const scrollToPlanos = () => {
  document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })
}

export function Hero() {
  return (
    <section className="bg-xadrez pt-24 pb-14 px-5 relative overflow-hidden">
      <span className="absolute top-24 left-4 text-2xl opacity-60 animate-floatY select-none" aria-hidden>🦋</span>
      <span className="absolute top-40 right-6 text-xl opacity-50 animate-floatY select-none" style={{ animationDelay: '2s' }} aria-hidden>🦋</span>

      <div className="max-w-xl mx-auto text-center">
        <span className="inline-block bg-blush-soft border border-blush text-rose-deep text-sm font-medium rounded-full px-5 py-1.5 mb-5">
          💗 Combo da Caderneta da Gestante
        </span>

        <h1 className="font-display text-[34px] leading-[1.15] sm:text-5xl sm:leading-tight font-bold text-vinho mb-4">
          Crie Produtos Encantadores com o{' '}
          <span className="text-rose">Combo da Gestante</span>
        </h1>

        <p className="text-[17px] sm:text-lg text-vinho/75 leading-relaxed mb-6">
          Transforme o Combo da Caderneta da Gestante em produtos únicos e lucrativos.
          Arquivos prontos para impressão, com design profissional e detalhes encantadores.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-7">
          <span className="bg-white border border-dourado/40 text-dourado-deep text-sm font-medium rounded-full px-4 py-1.5">✨ Design Profissional</span>
          <span className="bg-white border border-azul-bebe text-vinho/70 text-sm font-medium rounded-full px-4 py-1.5">🖨️ Pronto para Impressão</span>
        </div>

        <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl shadow-blush/60 max-w-md mx-auto mb-7">
          <img
            src={IMG.hero}
            alt="Caderneta da gestante montada, capa floral com espiral dourada"
            fetchpriority="high"
            decoding="async"
            className="w-full h-auto"
          />
        </div>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-left max-w-md mx-auto mb-8 text-[15px] text-vinho/80">
          <li className="flex items-start gap-2"><span>✨</span> Encadernações prontas</li>
          <li className="flex items-start gap-2"><span>🌸</span> Capas delicadas</li>
          <li className="flex items-start gap-2"><span>📖</span> Miolos diagramados</li>
          <li className="flex items-start gap-2"><span>💎</span> Acabamento profissional</li>
        </ul>

        <button
          onClick={scrollToPlanos}
          className="btn-rose w-full sm:w-auto bg-rose text-white font-bold text-lg rounded-full px-10 shadow-xl"
          style={{ paddingTop: 18, paddingBottom: 18 }}
        >
          Quero Criar Produtos Encantadores 🎀
        </button>

        <p className="mt-4 text-sm text-vinho/55">
          💳 Pix ou Cartão &nbsp;•&nbsp; Acesso imediato &nbsp;•&nbsp; Produto digital
        </p>
      </div>
    </section>
  )
}

export function Transicao() {
  return (
    <section className="py-14 px-5 bg-creme">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-rose text-xl tracking-[0.5em] mb-8 select-none" aria-hidden>✿ ✿ ✿</p>

        <div className="rounded-3xl overflow-hidden shadow-2xl shadow-blush/60 border-4 border-white mb-8">
          <img
            src={IMG.transicao}
            alt="Combo da Caderneta da Gestante completo montado"
            loading="lazy"
            decoding="async"
            className="w-full h-auto"
          />
        </div>

        <span className="inline-block text-dourado-deep text-sm font-bold tracking-widest uppercase mb-3">
          Mas tem muito mais…
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mb-4">
          Gente, olha tudo o que sai desse combo 🥹
        </h2>
        <p className="text-vinho/75 text-[17px] leading-relaxed mb-7 max-w-lg mx-auto">
          Caderneta, bloquinho, chaveiro, caneca e embalagem, tudo combinandinho no mesmo tema.
          Sabe aquele presente que a gestante abre e fica emocionada? É esse aqui.
          E o melhor: quem montou foi você, sem precisar criar nada do zero.
        </p>
        <button
          onClick={scrollToPlanos}
          className="btn-rose bg-white border-2 border-rose text-rose-deep font-bold rounded-full px-9 shadow-md"
          style={{ paddingTop: 16, paddingBottom: 16 }}
        >
          Quero ver os planos 🌸
        </button>
      </div>
    </section>
  )
}
