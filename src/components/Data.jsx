import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { groups as staticGroups } from '../data/menus'
import { gallery as staticGallery } from '../data/site'
import { api, API } from '../api'

// Menu + gallery come from the database (admin panel). The files in src/data are the
// starting content and the offline fallback, so the site never shows an empty page.
const fallbackGallery = staticGallery.map(([id, alt]) => ({ id, alt, src: `/images/${id}.webp` }))

const DataContext = createContext(null)
export const useData = () => useContext(DataContext)

export function DataProvider({ children }) {
  const [groups, setGroups] = useState(staticGroups)
  const [uploaded, setUploaded] = useState([]) // photos added from the admin panel (database)
  const [live, setLive] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const [g, im] = await Promise.all([api('/api/groups'), api('/api/gallery')])
      if (Array.isArray(g) && g.length) setGroups(g)
      if (Array.isArray(im)) setUploaded(im.map((x) => ({ id: x.id, alt: x.alt, src: `${API}${x.url}` })))
      setLive(true)
    } catch {
      /* backend offline - keep the built-in content */
    }
  }, [])

  useEffect(() => { refresh() }, [refresh])

  // Website gallery = built-in photos first (always shown), then photos added in the admin panel.
  const gallery = [...fallbackGallery, ...uploaded]

  return <DataContext.Provider value={{ groups, gallery, uploaded, defaultCount: fallbackGallery.length, live, refresh }}>{children}</DataContext.Provider>
}
