export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '34622719020'
export const STORE_NAME = process.env.NEXT_PUBLIC_STORE_NAME || 'King Catalog'

export function proxyImg(url) {
  return url ? `/api/img?url=${encodeURIComponent(url)}` : ''
}

export function formatWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
