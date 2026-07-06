import { useEffect, useState } from 'react'

const KEY = 'cdg_oferta_fim'
const DAY = 24 * 60 * 60 * 1000

function getEnd() {
  const saved = Number(localStorage.getItem(KEY))
  if (saved && saved > Date.now()) return saved
  const end = Date.now() + DAY
  localStorage.setItem(KEY, String(end))
  return end
}

export function useCountdown() {
  const [left, setLeft] = useState(DAY)

  useEffect(() => {
    const end = getEnd()
    const tick = () => {
      const diff = end - Date.now()
      if (diff <= 0) {
        const novo = getEnd()
        setLeft(novo - Date.now())
      } else {
        setLeft(diff)
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')
  const h = Math.floor(left / 3600000)
  const m = Math.floor((left % 3600000) / 60000)
  const s = Math.floor((left % 60000) / 1000)
  return `${pad(h)}:${pad(m)}:${pad(s)}`
}

export function UrgencyBar() {
  const time = useCountdown()
  return (
    <div className="fixed top-0 inset-x-0 z-40 bg-vinho text-creme text-center py-2.5 px-3 shadow-md">
      <p className="text-[13px] sm:text-sm font-medium tracking-wide">
        🎀 CONDIÇÃO EXCLUSIVA SOMENTE HOJE{' '}
        <span className="inline-block ml-1.5 font-bold text-dourado tabular-nums bg-white/10 rounded-full px-3 py-0.5">
          {time}
        </span>
      </p>
    </div>
  )
}

export function TimerBadge() {
  const time = useCountdown()
  return (
    <div className="inline-flex items-center gap-2 bg-vinho text-creme rounded-full px-5 py-2.5 shadow-lg">
      <span className="text-sm">⏰ A condição de hoje termina em</span>
      <span className="font-bold text-dourado tabular-nums text-base">{time}</span>
    </div>
  )
}
