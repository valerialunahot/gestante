import { useState } from 'react'
import { IMG } from '../constants'

export function Feedbacks() {
  return (
    <section className="bg-creme py-16 px-0">
      <div className="text-center px-5 mb-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mb-2">
          Quem já usa, recomenda! 💕
        </h2>
      </div>

      <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory sm:justify-center sm:flex-wrap sm:overflow-visible">
        {IMG.feedbacks.map((src, i) => (
          <div
            key={src}
            className="snap-center shrink-0 w-[260px] rounded-2xl overflow-hidden border-4 border-white shadow-lg shadow-blush/40 bg-white"
          >
            <img
              src={src}
              alt={`Depoimento de cliente ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </div>
        ))}
      </div>

      <p className="text-center text-rose-deep font-medium text-[15px] mt-6 px-5">
        Centenas de clientes satisfeitas em todo o Brasil! 🌸
      </p>
    </section>
  )
}

export function QuemELina() {
  return (
    <section className="bg-blush-soft py-16 px-5">
      <div className="max-w-lg mx-auto text-center">
        <img
          src={IMG.lina}
          alt="Aline, criadora da Lina Criativa"
          loading="lazy"
          decoding="async"
          className="w-36 h-36 rounded-full object-cover mx-auto border-4 border-rose shadow-xl shadow-blush/60 mb-6"
        />
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-vinho mb-4">Quem é a Lina 🌸</h2>
        <p className="text-vinho/75 text-[16px] leading-relaxed">
          Oi, eu sou a Aline, mas pode me chamar de Lina. Sou mãe de 3, apaixonada por Jesus e por
          papelaria personalizada. Cada arquivo desse combo nasceu aqui no meu ateliê: eu criei,
          imprimi, montei e testei antes de chegar até você. Porque eu sei como é viver de encomenda
          e não ter tempo pra criar arte do zero. Esse combo é o empurrãozinho que eu queria ter
          recebido quando comecei 💕
        </p>
      </div>
    </section>
  )
}

export function Garantia() {
  const items = [
    ['💳', 'Formas de Pagamento', 'Pix, Cartão de Crédito e Boleto via Wiapy'],
    ['🔒', 'Segurança Total', 'Compra protegida com criptografia'],
    ['✅', 'Garantia', 'Satisfação garantida'],
  ]
  return (
    <section className="bg-creme py-14 px-5">
      <div className="max-w-3xl mx-auto grid gap-4 sm:grid-cols-3">
        {items.map(([emoji, titulo, texto]) => (
          <div key={titulo} className="bg-white rounded-3xl p-6 text-center shadow-md shadow-blush/30 border border-blush/40">
            <span className="text-3xl" aria-hidden>{emoji}</span>
            <h3 className="font-display font-bold text-vinho mt-2 mb-1">{titulo}</h3>
            <p className="text-vinho/65 text-[14px] leading-snug">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

const FAQS = [
  ['Posso imprimir quantas vezes quiser?', 'Sim! O arquivo é seu pra sempre.'],
  [
    'O que recebo exatamente no combo?',
    'Todos os arquivos digitais: caderneta com miolos diagramados, capas, canecas, bloquinho, chaveiro, bolsinho, divisórias, embalagem e mockups.',
  ],
  ['Posso usar pra vender produtos?', 'Pode e deve! Você monta e vende quantas vezes quiser.'],
  ['Como recebo o arquivo?', 'No seu e-mail, imediatamente após a confirmação do pagamento.'],
  ['Qual o formato dos arquivos?', 'PDF e PNG, com guia de impressão e montagem.'],
  ['Preciso saber design?', 'Não! Tudo já vem prontinho e diagramado, é só imprimir.'],
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-blush-soft py-16 px-5">
      <div className="max-w-xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho text-center mb-8">
          Perguntas Frequentes
        </h2>
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => (
            <div key={q} className="bg-white rounded-2xl border border-blush/50 shadow-sm overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="w-full flex justify-between items-center gap-3 text-left px-5 font-medium text-vinho text-[15px]"
                style={{ paddingTop: 18, paddingBottom: 18 }}
              >
                {q}
                <span
                  className={`text-rose transition-transform duration-200 ${open === i ? 'rotate-45' : ''}`}
                  aria-hidden
                >
                  ＋
                </span>
              </button>
              {open === i && (
                <p className="px-5 pb-5 text-vinho/70 text-[15px] leading-relaxed animate-fadeIn">{a}</p>
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-vinho/50 text-xs mt-8 leading-relaxed">
          ⚠ Este material é para uso profissional de impressão. Não é permitido compartilhar ou
          revender os arquivos digitais.
        </p>
      </div>
    </section>
  )
}
