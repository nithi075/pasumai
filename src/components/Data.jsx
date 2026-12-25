import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react'

import { groups as staticGroups } from '../data/menus'
import { gallery as staticGallery } from '../data/site'
import { api, API } from '../api'

// Built-in gallery photos
const fallbackGallery = staticGallery.map(([id, alt]) => ({
  id,
  alt,
  src: `/images/${id}.webp`,
  type: 'default',
  hidden: false,
}))

const DataContext = createContext(null)

export const useData = () => useContext(DataContext)

const norm = (value) =>
  String(value ?? '').trim().toLowerCase()

const mergeList = (
  base = [],
  added = [],
  getKey = (item) => norm(item.en)
) => {
  const result = [...base]

  for (const item of added) {
    const key = getKey(item)
    const index = result.findIndex(
      (existing) => getKey(existing) === key
    )

    if (index === -1) {
      result.push(item)
    } else {
      result[index] = {
        ...result[index],
        ...item,
      }
    }
  }

  return result
}

const mergeGroups = (defaults = [], database = []) => {
  const result = [...defaults]

  for (const dbGroup of database) {
    const index = result.findIndex(
      (group) =>
        group.id === dbGroup.id ||
        norm(group.en) === norm(dbGroup.en)
    )

    if (index === -1) {
      result.push(dbGroup)
      continue
    }

    const oldGroup = result[index]

    const menus = mergeList(
      oldGroup.menus || [],
      dbGroup.menus || [],
      (menu) => norm(menu.id || menu.en)
    ).map((menu) => {
      const oldMenu = (oldGroup.menus || []).find(
        (item) =>
          norm(item.id || item.en) ===
          norm(menu.id || menu.en)
      )

      const dbMenu = (dbGroup.menus || []).find(
        (item) =>
          norm(item.id || item.en) ===
          norm(menu.id || menu.en)
      )

      if (!oldMenu || !dbMenu) return menu

      const mergedItems = mergeList(
        oldMenu.items || [],
        dbMenu.items || []
      ).map((item) => {
        const oldItem = (oldMenu.items || []).find(
          (x) => norm(x.en) === norm(item.en)
        )

        const dbItem = (dbMenu.items || []).find(
          (x) => norm(x.en) === norm(item.en)
        )

        if (!oldItem || !dbItem) return item

        return {
          ...oldItem,
          ...dbItem,
          sub: mergeList(
            oldItem.sub || [],
            dbItem.sub || []
          ),
        }
      })

      return {
        ...oldMenu,
        ...dbMenu,
        starters: mergeList(
          oldMenu.starters || [],
          dbMenu.starters || []
        ),
        items: mergedItems,
      }
    })

    result[index] = {
      ...oldGroup,
      ...dbGroup,
      photos: [
        ...new Set([
          ...(oldGroup.photos || []),
          ...(dbGroup.photos || []),
        ]),
      ],
      menus,
    }
  }

  return result
}

export function DataProvider({ children }) {
  const [groups, setGroups] = useState(staticGroups)
  const [uploaded, setUploaded] = useState([])
  const [defaultGallery, setDefaultGallery] =
    useState(fallbackGallery)
  const [live, setLive] = useState(false)

  const refresh = useCallback(async () => {
    try {
      const ids = fallbackGallery
        .map((image) => image.id)
        .join(',')

      const [g, im, visibility] = await Promise.all([
        api('/api/groups'),
        api('/api/gallery'),
        api(
          `/api/gallery/default-visibility?ids=${encodeURIComponent(ids)}`
        ),
      ])

      if (Array.isArray(g)) {
        setGroups(mergeGroups(staticGroups, g))
      }

      if (Array.isArray(im)) {
        setUploaded(
          im.map((x) => ({
            id: x.id,
            alt: x.alt,
            src: `${API}${x.url}`,
            type: 'uploaded',
          }))
        )
      }

      const hiddenIds = new Set(
        Array.isArray(visibility)
          ? visibility
              .filter((x) => x.hidden)
              .map((x) => x.imageId)
          : []
      )

      setDefaultGallery(
        fallbackGallery.map((image) => ({
          ...image,
          hidden: hiddenIds.has(image.id),
        }))
      )

      setLive(true)
    } catch {
      // Keep built-in content available if the backend is offline.
      setLive(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  // Only visible built-in images are sent to the public website gallery.
  const gallery = [
    ...defaultGallery.filter((image) => !image.hidden),
    ...uploaded,
  ]

  return (
    <DataContext.Provider
      value={{
        groups,
        gallery,
        uploaded,
        defaultGallery,
        defaultCount: fallbackGallery.length,
        live,
        refresh,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}
