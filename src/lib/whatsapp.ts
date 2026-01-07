export function buildWhatsAppLink(phone: string, text?: string) {
  const base = `https://wa.me/${phone.replace(/[^0-9]/g, '')}`
  if (!text) return base
  const encoded = encodeURIComponent(text)
  return `${base}?text=${encoded}`
}
