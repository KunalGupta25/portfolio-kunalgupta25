'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export type Field = {
  type?: string
  properties?: Record<string, Field>
  items?: Field
  anyOf?: Field[]
  enum?: string[]
  format?: string
}
type Value = string | number | boolean | null | Value[] | { [key: string]: Value }
export type Entry = { id: string; revision: string; data: Value }
const inputClass = 'block w-full rounded-md border bg-background px-3 py-2'
function shape(field: Field): Field {
  return field.anyOf?.find((f) => f.type !== 'null') ?? field
}
function initial(field: Field): Value {
  const f = shape(field)
  if (f.properties)
    return Object.fromEntries(Object.entries(f.properties).map(([k, v]) => [k, initial(v)]))
  if (f.items) return []
  if (f.type === 'boolean') return false
  if (f.type === 'integer' || f.type === 'number') return 0
  return f.enum?.[0] ?? (field.anyOf ? null : '')
}
function Fields({
  name,
  field,
  value,
  change,
}: {
  name: string
  field: Field
  value: Value
  change: (v: Value) => void
}) {
  const f = shape(field)
  if (f.properties) {
    const obj = (value ?? {}) as Record<string, Value>
    return (
      <fieldset className="space-y-3">
        {Object.entries(f.properties).map(([k, s]) => (
          <Fields
            key={k}
            name={k}
            field={s}
            value={obj[k] ?? null}
            change={(v) => change({ ...obj, [k]: v })}
          />
        ))}
      </fieldset>
    )
  }
  if (f.items) {
    const arr = Array.isArray(value) ? value : []
    return (
      <fieldset className="space-y-2 border-l pl-4">
        <legend>{name}</legend>
        {arr.map((v, i) => (
          <div key={i} className="space-y-1">
            <Fields
              name={name + ' ' + (i + 1)}
              field={f.items!}
              value={v}
              change={(n) => change(arr.map((old, j) => (i === j ? n : old)))}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => change(arr.filter((_, j) => j !== i))}
            >
              Remove item
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => change([...arr, initial(f.items!)])}
        >
          Add item
        </Button>
      </fieldset>
    )
  }
  const label = name.replace(/([a-z])([A-Z])/g, '$1 $2')
  if (f.type === 'boolean')
    return (
      <label className="block">
        <input type="checkbox" checked={value === true} onChange={(e) => change(e.target.checked)} />{' '}
        {label}
      </label>
    )
  return (
    <label className="block">
      {label}
      {f.enum ? (
        <select
          className={inputClass}
          value={String(value ?? '')}
          onChange={(e) => change(e.target.value)}
        >
          {f.enum.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      ) : f.type === 'integer' || f.type === 'number' ? (
        <input
          className={inputClass}
          type="number"
          value={Number(value)}
          onChange={(e) => change(Number(e.target.value))}
        />
      ) : (
        <textarea
          className={inputClass}
          rows={String(value ?? '').length > 100 ? 4 : 1}
          value={String(value ?? '')}
          onChange={(e) => change(e.target.value || (field.anyOf ? null : ''))}
        />
      )}
    </label>
  )
}
export function Editor({
  collection,
  field,
  entries,
  single,
}: {
  collection: string
  field: Field
  entries: Entry[]
  single: boolean
}) {
  const router = useRouter()
  const [entry, setEntry] = useState<Entry | null>(single ? entries[0] : null)
  const [draft, setDraft] = useState<Value | undefined>(single ? entries[0]?.data : undefined)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  function open(row?: Entry) {
    setEntry(row ?? null)
    setDraft(row?.data ?? initial(field))
    setMessage('')
  }
  async function submit(action: 'save' | 'delete') {
    if (action === 'delete' && !window.confirm('Delete this record permanently?')) return
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          collection,
          id: entry?.id,
          revision: entry?.revision,
          action,
          data: draft,
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? 'Sign in again to save.')
      setDraft(undefined)
      setMessage(action === 'save' ? 'Saved.' : 'Deleted.')
      router.refresh()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Save failed.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="space-y-4">
      <p role="status" className="whitespace-pre-wrap">
        {message}
      </p>
      {draft === undefined ? (
        <>
          {!single && <Button onClick={() => open()}>New record</Button>}
          <ul className="divide-y">
            {entries.map((row) => {
              const v = row.data as Record<string, Value>
              return (
                <li key={row.id}>
                  <button className="w-full py-3 text-left underline" onClick={() => open(row)}>
                    {String(v.title || v.name || v.number || v.client || row.id)}
                    {v.published === false ? ' (draft)' : ''}
                  </button>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            void submit('save')
          }}
        >
          <fieldset disabled={busy} className="space-y-5">
            <Fields name={collection} field={field} value={draft} change={setDraft} />
            <div className="flex gap-3">
              <Button type="submit">Save</Button>
              <Button variant="outline" type="button" onClick={() => setDraft(undefined)}>
                Close
              </Button>
              {entry && !single && (
                <Button variant="destructive" type="button" onClick={() => void submit('delete')}>
                  Delete
                </Button>
              )}
            </div>
          </fieldset>
        </form>
      )}
    </div>
  )
}
