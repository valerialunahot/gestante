export const CHECKOUT = {
  completo: 'https://pay.wiapy.com/u4Fks-0D8qN',
  downsell: 'https://pay.wiapy.com/N-nYY4YQCIg',
  basico: 'https://pay.wiapy.com/d5zNqwKmZok',
}

const img = (id, ext = 'jpg') => `https://i.imgur.com/${id}.${ext}`

export const IMG = {
  hero: img('hhvK6Fo'),
  transicao: img('HrNHQSI'),
  carrossel: ['hhvK6Fo', 'KsN48D0', 'KBQHTCL', 'Et6T3zZ', 'm5ye8pS'].map((i) => img(i)),
  chaveiro: img('eGhQ20V'),
  bloquinho: img('yqlQJXZ'),
  embalagem: img('pZQpJMe'),
  mioloCaderneta: img('JHCUO74'),
  divisorias: img('8GQGRaS'),
  mioloMinisterio: img('V1nLfK8'),
  mockups: [
    'CZapzEp', '40CSPNx', 'USL8QBg', 'IbL4z9R', 'oeRmSct', 'GPk34nW',
    '5a5LlJC', 'EJfCiKn', 'MFykDgC', 'CV08qX0', 'hYGA9b0', '2xQ9iDu',
  ].map((i) => img(i)),
  lina: img('VvnRQXS'),
  feedbacks: [img('W1uqEou', 'png'), img('KzZuT3c'), img('McYiSPn'), img('pLmqr2U')],
}

// Dispara InitiateCheckout se o pixel estiver instalado
export const trackCheckout = (plano) => {
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', { content_name: plano })
  }
}

export const goToCheckout = (url, plano) => {
  trackCheckout(plano)
  window.location.href = url
}
