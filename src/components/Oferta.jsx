import { IMG } from '../constants'

const scrollToPlanos = () => {
  document.getElementById('planos')?.scrollIntoView({ behavior: 'smooth' })
}

const ITENS = [
  ['🎀', 'Miolo da Caderneta da Gestante (páginas iniciais, consultas, checklist, sentimentos e mais)'],
  ['✝️', 'Miolo do Ministério diagramado (última versão)'],
  ['🌸', '4 modelos exclusivos de capa'],
  ['☕', '4 modelos de caneca'],
  ['📒', 'Bloquinho da gestante'],
  ['🔑', 'Chaveiro com versículos'],
  ['👝', 'Arquivo do bolsinho'],
  ['🗂️', 'Divisórias e páginas adicionais'],
  ['🎁', 'Embalagem linda e criativa'],
  ['📸', 'Mockups prontos pra divulgação'],
]

export function TudoQueRecebe() {
  return (
    <section className="bg-creme py-16 px-0">
      <div className="text-center px-5 mb-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mb-3">
          Tudo o que vem no Combo da Caderneta da Gestante
        </h2>
        <p className="text-vinho/70 text-[16px]">São 4 temas completos, um mais lindo que o outro 🌸</p>
      </div>

      <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory">
        {IMG.mockups.map((src, i) => (
          <div
            key={src}
            className="snap-center shrink-0 w-[230px] sm:w-[270px] rounded-2xl overflow-hidden border-4 border-white shadow-lg shadow-blush/40 bg-white"
          >
            <img
              src={src}
              alt={`Mockup do combo da caderneta da gestante ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-[230px] sm:h-[270px] object-cover"
            />
          </div>
        ))}
      </div>
      <p className="text-center text-vinho/45 text-xs mt-1 px-5 sm:hidden">← arrasta pro lado pra ver tudo →</p>

      <div className="max-w-2xl mx-auto px-5 mt-10">
        <ul className="grid gap-3 sm:grid-cols-2">
          {ITENS.map(([emoji, texto]) => (
            <li key={texto} className="flex items-start gap-3 bg-white rounded-2xl border border-blush/50 px-4 py-3.5 shadow-sm">
              <span className="text-lg leading-none mt-0.5">{emoji}</span>
              <span className="text-[15px] text-vinho/80 leading-snug">{texto}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 bg-dourado/10 border-2 border-dashed border-dourado/50 rounded-2xl p-5 text-center">
          <p className="font-bold text-dourado-deep mb-1">🎁 Bônus Exclusivo</p>
          <p className="text-[15px] text-vinho/75 leading-relaxed">
            📋 Instruções detalhadas com guia de impressão, montagem e configuração, pra você
            acertar de primeira mesmo que nunca tenha montado uma caderneta.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {['PDF', 'PNG', 'Dicas de impressão', 'Guia de montagem'].map((b) => (
            <span key={b} className="bg-azul-soft border border-azul-bebe text-vinho/70 text-xs font-bold rounded-full px-4 py-1.5">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Diferenciais() {
  const items = [
    ['🖨️', 'Pronto pra imprimir', 'Em casa ou na gráfica, sem mexer em nada'],
    ['♾️', 'Imprima à vontade', 'O arquivo é seu pra sempre'],
    ['💖', 'Visual que encanta', 'No estilo delicado que as clientes amam'],
    ['⚡', 'Acesso imediato', 'Chega no seu e-mail assim que o pagamento confirma'],
  ]
  return (
    <section className="bg-blush-soft py-14 px-5">
      <div className="max-w-3xl mx-auto grid grid-cols-2 gap-4 sm:gap-6">
        {items.map(([emoji, titulo, texto]) => (
          <div key={titulo} className="bg-white rounded-3xl p-5 sm:p-7 text-center shadow-md shadow-blush/40 border border-blush/40">
            <span className="text-3xl" aria-hidden>{emoji}</span>
            <h3 className="font-display font-bold text-vinho mt-2 mb-1 text-[17px] sm:text-xl">{titulo}</h3>
            <p className="text-vinho/65 text-[13px] sm:text-[15px] leading-snug">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Motivos() {
  const motivos = [
    [
      '🖨️',
      'O trabalho pesado já foi feito',
      'Só o miolo da caderneta levaria dias pra você diagramar sozinha. Aqui ele já vem pronto, junto com capas, canecas, bloquinho, chaveiro e embalagem. Baixou, imprimiu, montou e já pode vender.',
    ],
    [
      '⏰',
      'Chega de perder horas quebrando a cabeça com arte',
      'Enquanto você passa uma tarde inteira brigando com o Canva pra fazer uma capa, tem artesã montando três cadernetas e fechando encomenda. Esse combo devolve o seu tempo pra você usar no que dá dinheiro: produzir e vender.',
    ],
    [
      '🎀',
      'Gestante compra o ano inteiro',
      'Sempre tem uma grávida na família, no trabalho, na igreja. Chá de bebê não tem época. É daqueles produtos que você monta hoje e vende o ano todo, sem depender de data comemorativa.',
    ],
    [
      '🏆',
      'Você sai na frente de quem ainda cria do zero',
      'Enquanto outra artesã ainda tá escolhendo fonte e testando cor, você já respondeu a cliente com foto do produto pronto. Quem entrega orçamento primeiro, com foto linda na mão, fecha a encomenda primeiro.',
    ],
  ]

  return (
    <section className="bg-creme py-16 px-5">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho text-center mb-10">
          4 motivos pra garantir o seu combo hoje 💗
        </h2>

        <div className="space-y-4">
          {motivos.map(([emoji, titulo, texto], i) => (
            <div
              key={titulo}
              className="bg-white rounded-3xl border border-blush/50 shadow-md shadow-blush/30 p-6 flex gap-4 items-start"
            >
              <div className="shrink-0 w-12 h-12 rounded-full bg-blush-soft border border-blush grid place-items-center text-xl">
                {emoji}
              </div>
              <div>
                <h3 className="font-display font-bold text-vinho text-lg mb-1.5">
                  <span className="text-rose mr-1.5">{i + 1}.</span>
                  {titulo}
                </h3>
                <p className="text-vinho/70 text-[15px] leading-relaxed">{texto}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-vinho rounded-3xl p-7 text-center">
          <p className="text-creme/85 text-[15px] leading-relaxed mb-6">
            E tem o motivo mais simples de todos: a condição de hoje acaba hoje. Amanhã esse combo
            volta pros <span className="font-bold text-creme">R$47,00</span>, e a única coisa que
            muda é quanto você paga pela mesma coisa.
          </p>
          <button
            onClick={scrollToPlanos}
            className="btn-foil w-full sm:w-auto text-vinho font-bold text-lg rounded-full px-10 shadow-xl"
            style={{ paddingTop: 18, paddingBottom: 18 }}
          >
            Quero garantir na condição de hoje 🎀
          </button>
        </div>
      </div>
    </section>
  )
}

export function RendaExtra() {
  return (
    <section className="bg-vinho py-16 px-5 text-creme">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-dourado mb-5">
          Você compra 1 vez e vende infinitas vezes ✨
        </h2>
        <p className="text-creme/85 text-[16px] leading-relaxed mb-8">
          Amiga, faz as contas comigo. Uma caderneta de gestante bem montada, com bolsinho,
          divisórias e chaveiro, é vendida por aí entre R$45 e R$70. O combo inteiro custa menos que isso.
        </p>

        <div className="bg-white/5 border border-dourado/40 rounded-3xl p-6 sm:p-8 text-left font-body">
          <div className="space-y-3 text-[15px] sm:text-base">
            <div className="flex justify-between gap-4">
              <span className="text-creme/75">Investimento no combo</span>
              <span className="font-bold whitespace-nowrap">R$ 19,90</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-creme/75">Caderneta montada (venda)</span>
              <span className="font-bold whitespace-nowrap">R$ 45 a R$ 70</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-creme/75">Pra recuperar o investimento</span>
              <span className="font-bold whitespace-nowrap">1 venda</span>
            </div>
            <div className="border-t border-dourado/40 pt-3 flex justify-between gap-4 text-dourado text-base sm:text-lg">
              <span className="font-bold">10 cadernetas no mês</span>
              <span className="font-bold whitespace-nowrap">≈ R$ 550</span>
            </div>
          </div>
        </div>

        <p className="text-creme/70 text-[14px] leading-relaxed mt-6 mb-8">
          Depois da primeira venda, cada caderneta seguinte já é lucro no seu bolso. E ainda tem
          caneca, bloquinho e chaveiro pra aumentar o valor de cada pedido 💕
        </p>

        <button
          onClick={scrollToPlanos}
          className="btn-foil w-full sm:w-auto text-vinho font-bold text-lg rounded-full px-10 shadow-xl"
          style={{ paddingTop: 18, paddingBottom: 18 }}
        >
          Quero Começar Agora 🎀
        </button>
      </div>
    </section>
  )
}
