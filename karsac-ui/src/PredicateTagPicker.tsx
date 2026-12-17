import { useState, useMemo } from 'react'
import { TAG_PREDICATES, type TagPredicate } from './tagPredicates'

interface CorpusEntity {
  id: string
  type?: string
  title?: string
  summary?: string
}

interface Props {
  tags: Record<string, string[]>
  onChange: (tags: Record<string, string[]>) => void
  corpusEntities: CorpusEntity[]
}

const PREDICATE_LABEL: Record<TagPredicate, string> = {
  about: 'About',
  mentions: 'Mentions',
}

export function PredicateTagPicker({ tags, onChange, corpusEntities }: Props) {
  const [search, setSearch] = useState('')
  const [activePredicate, setActivePredicate] = useState<TagPredicate>('about')

  const activeValues = tags[activePredicate] ?? []

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return []
    return corpusEntities
      .filter((e) => {
        if (activeValues.includes(e.id)) return false
        return (
          e.id.toLowerCase().includes(q) ||
          (e.title ?? '').toLowerCase().includes(q) ||
          (e.summary ?? '').toLowerCase().includes(q)
        )
      })
      .slice(0, 12)
  }, [search, corpusEntities, activeValues])

  function addEntity(entity: CorpusEntity) {
    const current = tags[activePredicate] ?? []
    if (current.includes(entity.id)) return
    onChange({ ...tags, [activePredicate]: [...current, entity.id] })
    setSearch('')
  }

  function addFreetext() {
    const value = search.trim()
    if (!value) return
    const current = tags[activePredicate] ?? []
    if (current.includes(value)) {
      setSearch('')
      return
    }
    onChange({ ...tags, [activePredicate]: [...current, value] })
    setSearch('')
  }

  function remove(predicate: string, value: string) {
    const current = (tags[predicate] ?? []).filter((v) => v !== value)
    onChange({ ...tags, [predicate]: current })
  }

  function isEntityValue(value: string): boolean {
    return corpusEntities.some((e) => e.id === value)
  }

  return (
    <div className="related-picker">
      {TAG_PREDICATES.map((predicate) => {
        const values = tags[predicate] ?? []
        return (
          <div key={predicate} className="tag-predicate-group">
            <div className="tag-predicate-group-label">{PREDICATE_LABEL[predicate]}</div>
            <div className="related-picker-linked">
              {values.length === 0 && (
                <span className="related-picker-empty">No {PREDICATE_LABEL[predicate].toLowerCase()} tags</span>
              )}
              {values.map((value) => (
                <span key={value} className="related-chip">
                  <span className="related-chip-id">{isEntityValue(value) ? value.split('/').pop() : value}</span>
                  <button
                    type="button"
                    className="related-chip-remove"
                    onClick={() => remove(predicate, value)}
                    title={`Remove ${value}`}
                  >×</button>
                </span>
              ))}
            </div>
          </div>
        )
      })}

      <div className="related-picker-search-row">
        <select
          className="related-picker-key-select"
          value={activePredicate}
          onChange={(e) => setActivePredicate(e.target.value as TagPredicate)}
          title="Tag type to add to"
        >
          {TAG_PREDICATES.map((p) => <option key={p} value={p}>{PREDICATE_LABEL[p]}</option>)}
        </select>
        <input
          type="text"
          className="related-picker-input"
          placeholder="Search corpus entities or type a freetext tag…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addFreetext()
            }
          }}
        />
        <button type="button" className="action-btn" onClick={addFreetext} disabled={!search.trim()}>
          Add as tag
        </button>
      </div>

      {filtered.length > 0 && (
        <ul className="related-picker-results">
          {filtered.map((e) => (
            <li key={e.id}>
              <button type="button" className="related-picker-result-btn" onClick={() => addEntity(e)}>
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
