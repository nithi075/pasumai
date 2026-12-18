import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useData } from './Data'

const KEY = 'pasumai-order'

// Saved selection = { [menuId]: [dish English names] }. Dishes removed from a menu are ignored automatically.
const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}

const OrderContext = createContext(null)
export const useOrder = () => useContext(OrderContext)

export function OrderProvider({ children }) {
  const { groups } = useData()
  const allMenus = useMemo(() => groups.flatMap((g) => g.menus), [groups])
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
  }, [allMenus])

  const clearMenu = useCallback((menuId) => setSel((s) => write(s, menuId, [])), [])
  const clearAll = useCallback(() => setSel({}), [])

  // Selected dishes in the same order as the menu card: [{ menu, items }]
  const sections = useMemo(
    () =>
      allMenus
        .map((menu) => ({ menu, items: menu.items.filter((it) => sel[menu.id]?.includes(it.en)) }))
        .filter((s) => s.items.length),
    [sel, allMenus],
  )

  const count = useMemo(() => sections.reduce((n, s) => n + s.items.length, 0), [sections])
  const countFor = (menuId) => sel[menuId]?.length || 0

  const value = { has, toggle, selectAll, clearMenu, clearAll, sections, count, countFor }
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}
