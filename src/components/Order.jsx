import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { groups } from '../data/menus'

const KEY = 'pasumai-order'
const allMenus = groups.flatMap((g) => g.menus)

// Saved selection = { [menuId]: [dish English names] }. Drop anything that no longer exists in the menu.
const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {}
    const clean = {}
    allMenus.forEach((m) => {
      const valid = (saved[m.id] || []).filter((en) => m.items.some((it) => it.en === en))
      if (valid.length) clean[m.id] = valid
    })
    return clean
  } catch {
    return {}
  }
}

const OrderContext = createContext(null)
export const useOrder = () => useContext(OrderContext)

export function OrderProvider({ children }) {
  const [sel, setSel] = useState(read)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(sel)) } catch { /* ignore */ }
  }, [sel])

  const has = useCallback((menuId, en) => !!sel[menuId]?.includes(en), [sel])

  const write = (s, menuId, list) => {
    const next = { ...s }
    if (list.length) next[menuId] = list
    else delete next[menuId]
    return next
  }

  const toggle = useCallback((menuId, en) => {
    setSel((s) => {
      const cur = s[menuId] || []
      return write(s, menuId, cur.includes(en) ? cur.filter((x) => x !== en) : [...cur, en])
    })
  }, [])

  const selectAll = useCallback((menuId) => {
    const m = allMenus.find((x) => x.id === menuId)
    if (m) setSel((s) => write(s, menuId, m.items.map((it) => it.en)))
  }, [])

  const clearMenu = useCallback((menuId) => setSel((s) => write(s, menuId, [])), [])
  const clearAll = useCallback(() => setSel({}), [])

  // Selected dishes in the same order as the menu card: [{ menu, items }]
  const sections = useMemo(
    () =>
      allMenus
        .map((menu) => ({ menu, items: menu.items.filter((it) => sel[menu.id]?.includes(it.en)) }))
        .filter((s) => s.items.length),
    [sel],
  )

  const count = useMemo(() => sections.reduce((n, s) => n + s.items.length, 0), [sections])
  const countFor = (menuId) => sel[menuId]?.length || 0

  const value = { has, toggle, selectAll, clearMenu, clearAll, sections, count, countFor }
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
