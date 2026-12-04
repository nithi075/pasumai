import { site } from '../data/site'

// Opens WhatsApp with a ready-made message.
export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

export const openWhatsApp = (text) => {
  window.open(waLink(text), '_blank', 'noopener')
}

// sections = [{ menu, items }]  ->  plain-text menu list for the message
export const menuText = (sections) =>
  sections
    .map(({ menu, items }) => {
      const lines = items.map((it, i) => {
        const sub = it.sub?.length ? ` (${it.sub.map((s) => s.en).join(', ')})` : ''
        return `${i + 1}. ${it.en}${sub}`
      })
      return `*${menu.en}*\n${lines.join('\n')}`
    })
    .join('\n\n')

export const today = () => new Date().toISOString().slice(0, 10)
