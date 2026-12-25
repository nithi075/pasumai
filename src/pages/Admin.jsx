
import { useEffect, useState } from 'react'
import { api, getToken, setToken } from '../api'
import { useData } from '../components/Data'

/* ---------- helpers ---------- */

const lines = (arr = []) =>
  arr.map((x) => `${x.en} | ${x.ta || ''}`).join('\n')

const parseLines = (text) =>
  text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [en, ta] = l.split('|').map((s) => s.trim())
      return { en, ta: ta || '' }
    })

const uid = (p) =>
  `${p}-${Math.random().toString(36).slice(2, 8)}`

/* ---------- login ---------- */

function Login({ onDone }) {
  const [f, setF] = useState({
    email: '',
    password: '',
  })

  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')

    try {
      const { token } = await api('/api/auth/login', {
        method: 'POST',
        body: f,
      })

      setToken(token)
      onDone()
    } catch (x) {
      setErr(x.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="form admin__login" onSubmit={submit}>
      <h3>Admin Login</h3>

      <label>
        Email
        <input
          type="email"
          required
          autoComplete="username"
          value={f.email}
          onChange={(e) =>
            setF({ ...f, email: e.target.value })
          }
        />
      </label>

      <label>
        Password
        <input
          type="password"
          required
          autoComplete="current-password"
          value={f.password}
          onChange={(e) =>
            setF({ ...f, password: e.target.value })
          }
        />
      </label>

      {err && <p className="admin__err">{err}</p>}

      <button className="btn" disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  )
}

/* ---------- menu manager ---------- */

function MenuEditor({ menu, onChange, onDelete }) {
  const [bulk, setBulk] = useState('')
  const [subOpen, setSubOpen] = useState(null)

  const setItem = (i, patch) =>
    onChange({
      ...menu,
      items: menu.items.map((it, j) =>
        j === i ? { ...it, ...patch } : it
      ),
    })

  const addBulk = () => {
    const add = parseLines(bulk)

    if (add.length) {
      onChange({
        ...menu,
        items: [...menu.items, ...add],
      })
    }

    setBulk('')
  }

  return (
    <section className="adm-card">
      <div className="adm-row">
        <input
          className="adm-in"
          placeholder="Menu name (English)"
          value={menu.en}
          onChange={(e) =>
            onChange({ ...menu, en: e.target.value })
          }
        />

        <input
          className="adm-in"
          placeholder="மெனு பெயர் (தமிழ்)"
          value={menu.ta}
          onChange={(e) =>
            onChange({ ...menu, ta: e.target.value })
          }
        />

        <button
          type="button"
          className="adm-btn adm-btn--danger"
          onClick={() =>
            window.confirm(
              `Delete menu "${menu.en}" and all its dishes?`
            ) && onDelete()
          }
        >
          Delete menu
        </button>
      </div>

      <details className="adm-det">
        <summary>
          Welcome / starter items ({menu.starters?.length || 0})
        </summary>

        <textarea
          className="adm-in"
          rows="3"
          placeholder="English | தமிழ் (one per line)"
          defaultValue={lines(menu.starters)}
          onBlur={(e) =>
            onChange({
              ...menu,
              starters: parseLines(e.target.value),
            })
          }
        />
      </details>

      <ol className="adm-dishes">
        {menu.items.map((it, i) => (
          <li key={i}>
            <div className="adm-row">
              <span className="adm-n">{i + 1}</span>

              <input
                className="adm-in"
                placeholder="Dish (English)"
                value={it.en}
                onChange={(e) =>
                  setItem(i, { en: e.target.value })
                }
              />

              <input
                className="adm-in"
                placeholder="உணவு (தமிழ்)"
                value={it.ta}
                onChange={(e) =>
                  setItem(i, { ta: e.target.value })
                }
              />

              <button
                type="button"
                className="adm-btn"
                title="Sub items"
                onClick={() =>
                  setSubOpen(subOpen === i ? null : i)
                }
              >
                {it.sub?.length
                  ? `Sub (${it.sub.length})`
                  : '+ Sub'}
              </button>

              <button
                type="button"
                className="adm-btn"
                title="Move up"
                disabled={i === 0}
                onClick={() => {
                  const a = [...menu.items]
                  ;[a[i - 1], a[i]] = [a[i], a[i - 1]]
                  onChange({ ...menu, items: a })
                }}
              >
                ↑
              </button>

              <button
                type="button"
                className="adm-btn"
                title="Move down"
                disabled={i === menu.items.length - 1}
                onClick={() => {
                  const a = [...menu.items]
                  ;[a[i + 1], a[i]] = [a[i], a[i + 1]]
                  onChange({ ...menu, items: a })
                }}
              >
                ↓
              </button>

              <button
                type="button"
                className="adm-btn adm-btn--danger"
                title="Remove dish"
                onClick={() =>
                  onChange({
                    ...menu,
                    items: menu.items.filter(
                      (_, j) => j !== i
                    ),
                  })
                }
              >
                ✕
              </button>
            </div>

            {subOpen === i && (
              <textarea
                className="adm-in adm-sub"
                rows="3"
                placeholder="Sub items – English | தமிழ் (one per line)"
                defaultValue={lines(it.sub)}
                onBlur={(e) => {
                  const sub = parseLines(e.target.value)

                  setItem(i, {
                    sub: sub.length ? sub : undefined,
                  })
                }}
              />
            )}
          </li>
        ))}
      </ol>

      <div className="adm-row">
        <button
          type="button"
          className="adm-btn adm-btn--add"
          onClick={() =>
            onChange({
              ...menu,
              items: [
                ...menu.items,
                { en: '', ta: '' },
              ],
            })
          }
        >
          + Add dish
        </button>
      </div>

      <details className="adm-det">
        <summary>Bulk add many dishes at once</summary>

        <textarea
          className="adm-in"
          rows="5"
          placeholder={'Paneer Tikka | பண்ணீர் டிக்கா\nVeg Roll | வெஜ் ரோல்'}
          value={bulk}
          onChange={(e) => setBulk(e.target.value)}
        />

        <button
          type="button"
          className="adm-btn adm-btn--add"
          onClick={addBulk}
        >
          Add these dishes
        </button>
      </details>
    </section>
  )
}

/* ---------- category image manager ---------- */

function CategoryImages({ draft, onChange, onAuthFail }) {
  const { uploaded, refresh } = useData()

  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const selected = draft.photos || []

  const toggleImage = (id) => {
    const next = selected.includes(id)
      ? selected.filter((x) => x !== id)
      : [...selected, id]

    onChange({
      ...draft,
      photos: next,
    })
  }

  const upload = async (e) => {
    const files = [...e.target.files]
    e.target.value = ''

    if (!files.length) return

    const form = new FormData()

    files.forEach((file) => {
      form.append('images', file)
    })

    setBusy(true)
    setMsg('Uploading images…')

    try {
      await api('/api/gallery', {
        method: 'POST',
        auth: true,
        form,
      })

      await refresh()

      setMsg(
        `✓ ${files.length} image(s) uploaded. Select them below.`
      )
    } catch (err) {
      if (err.status === 401) {
        return onAuthFail()
      }

      setMsg(`⚠ ${err.message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="adm-card">
      <h3>Category Images</h3>

      <p className="adm-hint">
        Upload multiple images for this category.
        Select the images you want to show on the website.
      </p>

      <label className="adm-btn adm-btn--add adm-file">
        {busy ? 'Uploading…' : '+ Upload category images'}

        <input
          type="file"
          accept="image/*"
          multiple
          hidden
          disabled={busy}
          onChange={upload}
        />
      </label>

      {msg && <p className="adm-msg">{msg}</p>}

      <p>
        <b>
          Selected images: {selected.length}
        </b>
      </p>

      {uploaded.length > 0 ? (
        <div className="adm-category-images">
          {uploaded.map((image) => {
            const checked = selected.includes(image.id)

            return (
              <button
                key={image.id}
                type="button"
                className={`adm-category-image ${
                  checked ? 'is-selected' : ''
                }`}
                onClick={() => toggleImage(image.id)}
                title={
                  checked
                    ? 'Remove from category'
                    : 'Add to category'
                }
              >
                <img
                  src={image.src}
                  alt={image.alt || 'Category'}
                />

                <span>
                  {checked ? '✓ Selected' : '+ Select'}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <p className="empty">
          No uploaded images available. Upload some images first.
        </p>
      )}

      {selected.length > 0 && (
        <button
          type="button"
          className="adm-btn adm-btn--danger"
          onClick={() =>
            onChange({
              ...draft,
              photos: [],
            })
          }
        >
          Remove all category images
        </button>
      )}
    </section>
  )
}

/* ---------- menu manager ---------- */

function MenuManager({ onAuthFail }) {
  const { groups, refresh } = useData()

  const list = groups

  const [sel, setSel] = useState(groups[0]?.id)
  const [draft, setDraft] = useState(null)
  const [dirty, setDirty] = useState(false)
  const [msg, setMsg] = useState('')

  const [newCat, setNewCat] = useState({
    en: '',
    ta: '',
  })

  useEffect(() => {
    const g = list.find((x) => x.id === sel)

    if (g && !dirty) {
      setDraft(structuredClone(g))
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, list])

  const run = async (fn, ok) => {
    setMsg('Saving…')

    try {
      await fn()
      await refresh()
      setMsg(ok)
    } catch (e) {
      if (e.status === 401) {
        return onAuthFail()
      }

      setMsg(`⚠ ${e.message}`)
    }
  }

  const pick = (id) => {
    if (
      dirty &&
      !window.confirm(
        'You have unsaved changes in this category. Discard them?'
      )
    ) {
      return
    }

    setDirty(false)
    setSel(id)
    setMsg('')
  }

  const edit = (next) => {
    setDraft(next)
    setDirty(true)
    setMsg('')
  }

  const save = () =>
    run(async () => {
      await api(`/api/groups/${draft.id}`, {
        method: 'PUT',
        auth: true,
        body: draft,
      })

      setDirty(false)
    }, '✓ Saved – live on the website')

  const addCat = () => {
    if (!newCat.en.trim()) return

    run(async () => {
      const g = await api('/api/groups', {
        method: 'POST',
        auth: true,
        body: {
          ...newCat,
          photos: [],
          menus: [
            {
              id: uid('menu'),
              en: newCat.en,
              ta: newCat.ta,
              items: [],
              starters: [],
            },
          ],
        },
      })

      setNewCat({ en: '', ta: '' })
      setDirty(false)
      setSel(g.id)
    }, '✓ Category added')
  }

  const delCat = () => {
    if (
      !window.confirm(
        `Delete the whole "${draft.en}" category with all its menus?`
      )
    ) {
      return
    }

    run(async () => {
      await api(`/api/groups/${draft.id}`, {
        method: 'DELETE',
        auth: true,
      })

      setDirty(false)
      setSel(list.find((g) => g.id !== draft.id)?.id)
    }, '✓ Category deleted')
  }

  const move = (dir) => {
    const ids = list.map((g) => g.id)
    const i = ids.indexOf(sel)
    const j = i + dir

    if (j < 0 || j >= ids.length) return

    ;[ids[i], ids[j]] = [ids[j], ids[i]]

    run(
      () =>
        api('/api/groups/reorder', {
          method: 'PUT',
          auth: true,
          body: { ids },
        }),
      '✓ Order updated'
    )
  }

  return (
    <div className="adm-grid">
      <aside className="adm-side">
        <h3>Categories</h3>

        {list.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`adm-tab ${
              g.id === sel ? 'is-on' : ''
            }`}
            onClick={() => pick(g.id)}
          >
            {g.en}
          </button>
        ))}

        <div className="adm-add">
          <input
            className="adm-in"
            placeholder="New category (English)"
            value={newCat.en}
            onChange={(e) =>
              setNewCat({
                ...newCat,
                en: e.target.value,
              })
            }
          />

          <input
            className="adm-in"
            placeholder="தமிழ்"
            value={newCat.ta}
            onChange={(e) =>
              setNewCat({
                ...newCat,
                ta: e.target.value,
              })
            }
          />

          <button
            type="button"
            className="adm-btn adm-btn--add"
            onClick={addCat}
          >
            + Add category
          </button>
        </div>
      </aside>

      <div className="adm-main">
        {draft && (
          <>
            <div className="adm-card">
              <div className="adm-row">
                <input
                  className="adm-in"
                  placeholder="Category (English)"
                  value={draft.en}
                  onChange={(e) =>
                    edit({
                      ...draft,
                      en: e.target.value,
                    })
                  }
                />

                <input
                  className="adm-in"
                  placeholder="வகை (தமிழ்)"
                  value={draft.ta}
                  onChange={(e) =>
                    edit({
                      ...draft,
                      ta: e.target.value,
                    })
                  }
                />

                <button
                  type="button"
                  className="adm-btn"
                  onClick={() => move(-1)}
                  title="Move category earlier"
                >
                  ↑
                </button>

                <button
                  type="button"
                  className="adm-btn"
                  onClick={() => move(1)}
                  title="Move category later"
                >
                  ↓
                </button>

                <button
                  type="button"
                  className="adm-btn adm-btn--danger"
                  onClick={delCat}
                >
                  Delete category
                </button>
              </div>

              <label className="adm-check">
                <input
                  type="checkbox"
                  checked={!!draft.cols}
                  onChange={(e) =>
                    edit({
                      ...draft,
                      cols: e.target.checked,
                    })
                  }
                />

                Show dishes in multiple columns
                (good for long lists)
              </label>
            </div>

            {/* NEW: Category image manager */}
            <CategoryImages
              draft={draft}
              onChange={edit}
              onAuthFail={onAuthFail}
            />

            {draft.menus.map((m, i) => (
              <MenuEditor
                key={m.id}
                menu={m}
                onChange={(nm) =>
                  edit({
                    ...draft,
                    menus: draft.menus.map((x, j) =>
                      j === i ? nm : x
                    ),
                  })
                }
                onDelete={() =>
                  edit({
                    ...draft,
                    menus: draft.menus.filter(
                      (_, j) => j !== i
                    ),
                  })
                }
              />
            ))}

            <div className="adm-row">
              <button
                type="button"
                className="adm-btn adm-btn--add"
                onClick={() =>
                  edit({
                    ...draft,
                    menus: [
                      ...draft.menus,
                      {
                        id: uid('menu'),
                        en: 'New Menu',
                        ta: '',
                        items: [],
                        starters: [],
                      },
                    ],
                  })
                }
              >
                + Add menu to this category
              </button>
            </div>

            <div className="adm-savebar">
              <span>
                {dirty ? '● Unsaved changes' : msg}
              </span>

              <button
                type="button"
                className="btn btn--magenta"
                disabled={!dirty}
                onClick={save}
              >
                Save changes
              </button>
            </div>

            {dirty && msg && (
              <p className="admin__err">{msg}</p>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/* ---------- gallery manager ---------- */

function GalleryManager({ onAuthFail }) {
  const {
    uploaded,
    defaultGallery,
    defaultCount,
    refresh,
  } = useData()

  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (fn, ok) => {
    setBusy(true)
    setMsg('Working…')

    try {
      await fn()
      await refresh()
      setMsg(ok)
    } catch (e) {
      if (e.status === 401) {
        return onAuthFail()
      }

      setMsg(`⚠ ${e.message}`)
    } finally {
      setBusy(false)
    }
  }

  // Upload new photos
  const upload = (e) => {
    const files = [...e.target.files]
    e.target.value = ''

    if (!files.length) return

    const form = new FormData()
    files.forEach((f) => form.append('images', f))

    run(
      () =>
        api('/api/gallery', {
          method: 'POST',
          auth: true,
          form,
        }),
      `✓ ${files.length} photo(s) added`
    )
  }

  // Hide or restore a built-in image without deleting its file
  const toggleDefault = (image) => {
    const hidden = !image.hidden

    run(
      () =>
        api(
          `/api/gallery/default-visibility/${encodeURIComponent(image.id)}`,
          {
            method: 'PUT',
            auth: true,
            body: { hidden },
          }
        ),
      hidden
        ? '✓ Default photo hidden'
        : '✓ Default photo restored'
    )
  }

  // Reorder uploaded images only
  const move = (i, dir) => {
    const ids = uploaded.map((g) => g.id)
    const j = i + dir

    if (j < 0 || j >= ids.length) return

    ;[ids[i], ids[j]] = [ids[j], ids[i]]

    run(
      () =>
        api('/api/gallery/reorder', {
          method: 'PUT',
          auth: true,
          body: { ids },
        }),
      '✓ Order updated'
    )
  }

  // Uploaded images retain the existing permanent-remove behavior
  const del = (g) =>
    window.confirm('Permanently remove this uploaded photo?') &&
    run(
      () =>
        api(`/api/gallery/${g.id}`, {
          method: 'DELETE',
          auth: true,
        }),
      '✓ Photo removed'
    )

  const caption = (g, alt) =>
    alt !== g.alt &&
    run(
      () =>
        api(`/api/gallery/${g.id}`, {
          method: 'PUT',
          auth: true,
          body: { alt },
        }),
      '✓ Caption saved'
    )

  return (
    <div>
      <div className="adm-card adm-row">
        <label className="adm-btn adm-btn--add adm-file">
          + Add photos

          <input
            type="file"
            accept="image/*"
            multiple
            hidden
            onChange={upload}
            disabled={busy}
          />
        </label>

        <span className="adm-hint">
          JPG / PNG / WebP – photos are resized automatically.
          New photos are saved in the database and appear after
          the visible built-in photos.
        </span>

        <span className="adm-msg">{msg}</span>
      </div>

      {/* Built-in images: hide and restore */}
      <div className="adm-card">
        <h3>Built-in Gallery Photos ({defaultCount})</h3>

        <p className="adm-hint">
          Hide a built-in photo to remove it from the website gallery.
          The original image file is not deleted. Restore it anytime.
        </p>

        <div className="adm-gal">
          {defaultGallery.map((g) => (
            <figure
              className="adm-photo"
              key={g.id}
              style={{ opacity: g.hidden ? 0.6 : 1 }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
              />

              <p>{g.alt}</p>

              <div className="adm-row">
                <span className="adm-hint">
                  {g.hidden ? 'Hidden' : 'Visible'}
                </span>

                <button
                  type="button"
                  className={`adm-btn ${
                    g.hidden ? 'adm-btn--add' : 'adm-btn--danger'
                  }`}
                  disabled={busy}
                  onClick={() => toggleDefault(g)}
                >
                  {g.hidden ? 'Restore' : 'Hide'}
                </button>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Uploaded images: reorder, edit caption and remove */}
      <div className="adm-card">
        <h3>Uploaded Gallery Photos ({uploaded.length})</h3>

        <p className="adm-hint">
          Uploaded photos are stored in MongoDB. Remove permanently
          only the uploaded photos you no longer need.
        </p>

        <div className="adm-gal">
          {uploaded.map((g, i) => (
            <figure className="adm-photo" key={g.id}>
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
              />

              <input
                className="adm-in"
                defaultValue={g.alt}
                placeholder="Caption"
                disabled={busy}
                onBlur={(e) => caption(g, e.target.value)}
              />

              <div className="adm-row">
                <button
                  type="button"
                  className="adm-btn"
                  disabled={i === 0 || busy}
                  onClick={() => move(i, -1)}
                >
                  ←
                </button>

                <button
                  type="button"
                  className="adm-btn"
                  disabled={i === uploaded.length - 1 || busy}
                  onClick={() => move(i, 1)}
                >
                  →
                </button>

                <button
                  type="button"
                  className="adm-btn adm-btn--danger"
                  disabled={busy}
                  onClick={() => del(g)}
                >
                  Remove
                </button>
              </div>
            </figure>
          ))}

          {!uploaded.length && (
            <p className="empty">
              No uploaded photos yet. Use Add photos to upload images.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ---------- page ---------- */

export default function Admin() {
  const { live } = useData()

  const [authed, setAuthed] = useState(!!getToken())
  const [tab, setTab] = useState('menu')

  const logout = () => {
    setToken('')
    setAuthed(false)
  }

  return (
    <section className="section admin">
      <div className="container">
        <div className="admin__head">
          <h2 className="section__title">Admin Panel</h2>

          {authed && (
            <button
              type="button"
              className="adm-btn"
              onClick={logout}
            >
              Log out
            </button>
          )}
        </div>

        {!live ? (
          <p className="admin__err">
            Cannot reach the backend. Start the server
            (see README) and check VITE_API_URL.
          </p>
        ) : !authed ? (
          <Login onDone={() => setAuthed(true)} />
        ) : (
          <>
            <div className="adm-tabs">
              <button
                type="button"
                className={tab === 'menu' ? 'is-on' : ''}
                onClick={() => setTab('menu')}
              >
                🍽️ Menu
              </button>

              <button
                type="button"
                className={tab === 'gallery' ? 'is-on' : ''}
                onClick={() => setTab('gallery')}
              >
                🖼️ Gallery
              </button>
            </div>

            {tab === 'menu' ? (
              <MenuManager onAuthFail={logout} />
            ) : (
              <GalleryManager onAuthFail={logout} />
            )}
          </>
        )}
      </div>
    </section>
  )
}
