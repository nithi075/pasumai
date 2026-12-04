import { createContext, useContext } from 'react'

export const LangContext = createContext({ lang: 'both', setLang: () => {} })
export const useLang = () => useContext(LangContext)

// Renders English + Tamil; CSS hides one of them depending on the language switch.
export default function T({ en, ta, as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`bi ${className}`}>
      <span className="en">{en}</span>
      <span className="ta" lang="ta">{ta}</span>
    </Tag>
  )
}
