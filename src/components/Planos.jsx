import { useEffect } from 'react'
import { CHECKOUT, goToCheckout } from '../constants'
import { TimerBadge } from './Timer'

const BASICO = [
  ['📖', 'Miolo da Caderneta da Gestante'],
  ['🌸', '1 modelo de capa'],
  ['🗂️', 'Divisórias + páginas adicionais'],
  ['👝', 'Arquivo do bolsinho'],
]

const COMPLETO = [
  ['📖', 'Miolo da Caderneta da Gestante'],
  ['✝️', 'Miolo do Ministério diagramado (última versão)'],
  ['🌸', '4 modelos exclusivos de capa'],
  ['☕', '4 modelos de caneca'],
  ['📒', 'Bloquinho da gestante'],
  ['🔑', 'Chaveiro com versículos'],
  ['👝', 'Arquivo do bolsinho'],
  ['🗂️', 'Divisórias + páginas adicionais'],
  ['🎁', 'Embalagem criativa'],
  ['📸', 'Mockups pra divulgação'],
  ['🎁', 'Bônus: guia de impressão e montagem'],
]

export function Planos({ onBasicoClick }) {
  return (
    <section id="planos" className="bg-creme py-16 px-5 scroll-mt-14">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-vinho mb-5">
            Escolha o seu combo 🎀
          </h2>
          <TimerBadge />
        </div>

        <div className="grid gap-6 md:grid-cols-2 items-start">
          {/* BÁSICO */}
          <div className="bg-white rounded-3xl border border-blush/60 shadow-lg shadow-blush/30 p-7 order-2 md:order-1">
            <h3 className="font-display text-xl font-bold text-vinho mb-1">Plano Básico</h3>
            <p className="text-vinho/50 text-sm mb-4">Só a caderneta, pra começar</p>
            <p className="text-vinho/45">
              <span className="line-through">R$29,90</span>
            </p>
            <p className="font-display text-4xl font-bold text-vinho mb-5">R$14,90</p>
            <ul className="space-y-2.5 mb-7">
              {BASICO.map(([emoji, t]) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] text-vinho/75">
                  <span>{emoji}</span>
                  {t}
                </li>
              ))}
            </ul>
            <button
              onClick={onBasicoClick}
              className="w-full bg-blush-soft border-2 border-rose/50 text-rose-deep font-bold rounded-full hover:bg-blush/40 transition-colors"
              style={{ paddingTop: 18, paddingBottom: 18 }}
            >
              Quero o Básico
            </button>
          </div>

          {/* COMPLETO */}
          <div className="relative bg-white rounded-3xl border-[3px] border-dourado shadow-2xl shadow-dourado/25 p-7 order-1 md:order-2">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-dourado text-vinho text-xs font-bold tracking-wider uppercase rounded-full px-5 py-1.5 whitespace-nowrap shadow">
              ⭐ Mais escolhido
            </span>
            <h3 className="font-display text-xl font-bold text-vinho mb-1 mt-2">Combo Completo</h3>
            <p className="text-vinho/50 text-sm mb-4">Tudo pra montar e vender o presente inteiro</p>
            <p className="text-vinho/45">
              <span className="line-through">R$47,00</span>
            </p>
            <p className="font-display text-5xl font-bold text-rose-deep mb-1">R$19,90</p>
            <p className="text-dourado-deep text-sm font-bold mb-5">
              🖨️ Imprima quantas vezes quiser
            </p>
            <ul className="space-y-2.5 mb-7">
              {COMPLETO.map(([emoji, t]) => (
                <li key={t} className="flex items-start gap-2.5 text-[15px] text-vinho/80">
                  <span>{emoji}</span>
                  {t}
                </li>
              ))}
            </ul>
            <button
              onClick={() => goToCheckout(CHECKOUT.completo, 'Combo Completo 19,90')}
              className="btn-foil w-full text-vinho font-bold text-lg rounded-full shadow-xl"
              style={{ paddingTop: 18, paddingBottom: 18 }}
            >
              Quero o Combo Completo 🎀
            </button>
            <p className="text-center text-vinho/50 text-xs mt-3">
              💳 Pix ou Cartão • Acesso imediato
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export function PopupDownsell({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-vinho/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Oferta especial do combo completo"
    >
      <div
        className="absolute bottom-0 inset-x-0 bg-creme rounded-t-[32px] p-7 pb-9 max-w-lg mx-auto animate-sheetUp shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-5 text-vinho/40 text-2xl leading-none w-10 h-10 grid place-items-center"
        >
          ×
        </button>

        <div className="w-12 h-1.5 bg-blush rounded-full mx-auto mb-5" aria-hidden />

        <h3 className="font-display text-2xl font-bold text-vinho text-center mb-3">
          Espera, amiga! 🥹
        </h3>
        <p className="text-vinho/75 text-[15px] leading-relaxed text-center mb-5">
          No Básico você leva a caderneta com 1 capa. Por R$3 a mais você leva o Combo Completo:
          4 capas, 4 canecas, bloquinho, chaveiro, miolo do ministério, embalagem e mockups. É tudo
          que você precisa pra montar presentes completos e cobrar mais caro por eles.
        </p>

        <p className="text-center mb-6">
          <span className="text-vinho/45 line-through mr-2">R$19,90</span>
          <span className="font-display text-4xl font-bold text-rose-deep">R$17,90</span>
          <span className="block text-dourado-deep text-xs font-bold uppercase tracking-wider mt-1">
            Só nessa tela
          </span>
        </p>

        <button
          onClick={() => goToCheckout(CHECKOUT.downsell, 'Downsell Completo 17,90')}
          className="btn-foil w-full text-vinho font-bold text-lg rounded-full shadow-xl mb-3"
          style={{ paddingTop: 18, paddingBottom: 18 }}
        >
          Sim! Quero o Combo Completo por R$17,90
        </button>
        <button
          onClick={() => goToCheckout(CHECKOUT.basico, 'Basico 14,90')}
          className="w-full text-vinho/55 text-sm underline underline-offset-4 py-3"
        >
          Prefiro apenas o Básico
        </button>
      </div>
    </div>
  )
}

export function CtaFinal({ onBasicoClick }) {
  return (
    <section className="bg-vinho py-16 px-5 text-center text-creme">
      <div className="max-w-md mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-dourado mb-4">
          🎀 Oferta Especial 🎀
        </h2>
        <p className="text-lg mb-1">
          De <span className="line-through text-creme/50">R$47,00</span> por apenas
        </p>
        <p className="font-display text-5xl font-bold mb-5">R$14,90</p>
        <p className="text-creme/80 text-sm mb-8">
          ✔ Pagamento único &nbsp; ✔ Acesso imediato &nbsp; ✔ Uso vitalício dos arquivos
        </p>

        <div className="space-y-3">
          <button
            onClick={() => {
              const el = document.getElementById('planos')
              el?.scrollIntoView({ behavior: 'smooth' })
              setTimeout(onBasicoClick, 600)
            }}
            className="w-full bg-white/10 border border-creme/30 text-creme font-bold rounded-full hover:bg-white/15 transition-colors"
            style={{ paddingTop: 18, paddingBottom: 18 }}
          >
            Quero o Básico
          </button>
          <button
            onClick={() => goToCheckout(CHECKOUT.completo, 'Combo Completo 19,90')}
            className="btn-foil w-full text-vinho font-bold text-lg rounded-full shadow-xl"
            style={{ paddingTop: 18, paddingBottom: 18 }}
          >
            🔘 Quero o Combo Completo
          </button>
        </div>

        <p className="mt-10 text-creme/60 text-sm leading-relaxed">
          💗 Kits criativos que transformam sua arte em produtos inesquecíveis!
          <br />
          Feito com muito amor por{' '}
          <a
            href="https://www.instagram.com/linacriativa"
            target="_blank"
            rel="noreferrer"
            className="text-dourado underline underline-offset-4"
          >
            @linacriativa
          </a>
        </p>
      </div>
    </section>
  )
}
