import { useState, useMemo } from 'react'

const RELATED_KEYS = ['places', 'npcs', 'items', 'factions', 'chapters', 'scenes', 'sessions', 'adversaries', 'threads', 'events'] as const
type RelatedKey = typeof RELATED_KEYS[number]

const TYPE_TO_KEY: Record<string, RelatedKey> = {
  place: 'places',
  npc: 'npcs',
  item: 'items',
  faction: 'factions',
  chapter: 'chapters',
  'chapter-outline': 'chapters',
  scene: 'scenes',
  session: 'sessions',
  'session-outline': 'sessions',
  adversary: 'adversaries',
  encounter: 'adversaries',
  event: 'events',
  thread: 'threads',
}

interface CorpusEntity {
  id: string
  type?: string
  title?: string
  summary?: string
}

interface Props {
  related: Record<string, string[]>
  onChange: (related: Record<string, string[]>) => void
  corpusEntities: CorpusEntity[]
}

export function RelatedEntityPicker({ related, onChange, corpusEntities }: Props) {
  const [search, setSearch] = useState('')
  const [activeKey, setActiveKey] = useState<RelatedKey>('places')

  const linkedIds = useMemo(() => new Set(Object.values(related).flat()), [related])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return []
    return corpusEntities
      .filter((e) => {
        if (linkedIds.has(e.id)) return false
        return (
          e.id.toLowerCase().includes(q) ||
          (e.title ?? '').toLowerCase().includes(q) ||
          (e.summary ?? '').toLowerCase().includes(q)
        )
      })
      .slice(0, 12)
  }, [search, corpusEntities, linkedIds])

  function add(entity: CorpusEntity) {
    const key: RelatedKey = (TYPE_TO_KEY[entity.type ?? ''] as RelatedKey | undefined) ?? activeKey
    const current = related[key] ?? []
    if (current.includes(entity.id)) return
    onChange({ ...related, [key]: [...current, entity.id] })
    setSearch('')
  }

  function remove(key: string, id: string) {
    const current = (related[key] ?? []).filter((x) => x !== id)
    onChange({ ...related, [key]: current })
  }

  const linkedEntries = RELATED_KEYS.flatMap((key) =>
    (related[key] ?? []).map((id) => ({ key, id }))
  )

  return (
    <div className="related-picker">
      <div className="related-picker-linked">
        {linkedEntries.length === 0 && (
          <span className="related-picker-empty">No linked entities</span>
        )}
        {linkedEntries.map(({ key, id }) => (
          <span key={`${key}:${id}`} className="related-chip">
            <span className="related-chip-key">{key.replace(/s$/, '')}</span>
            <span className="related-chip-id">{id.split('/').pop()}</span>
            <button
              type="button"
              className="related-chip-remove"
              onClick={() => remove(key, id)}
              title={`Remove ${id}`}
            >×</button>
          </span>
        ))}
      </div>

      <div className="related-picker-search-row">
        <input
          type="text"
          className="related-picker-input"
          placeholder="Search corpus entities to link…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="related-picker-key-select"
          value={activeKey}
          onChange={(e) => setActiveKey(e.target.value as RelatedKey)}
          title="Bucket to add to when type is ambiguous"
        >
          {RELATED_KEYS.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>

      {filtered.length > 0 && (
        <ul className="related-picker-results">
          {filtered.map((e) => (
            <li key={e.id}>
              <button type="button" className="related-picker-result-btn" onClick={() => add(e)}>
                <span className="related-result-type">{e.type ?? '?'}</span>
                <span className="related-result-title">{e.title ?? e.id.split('/').pop()}</span>
                <span className="related-result-id">{e.id}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
