import { z } from 'zod'
import { db } from '@/lib/db'
import { records, settings, type Collection } from './schema'

type Row = Record<string, unknown> & { id: string; updatedAt: Date }
type Table = {
  findMany(options: object): Promise<Row[]>
  create(options: object): Promise<Row>
  updateMany(options: object): Promise<{ count: number }>
  deleteMany(options: object): Promise<{ count: number }>
}
type RecordName = keyof typeof records
type SettingName = keyof typeof settings
export const isSetting = (key: Collection): key is SettingName => Object.hasOwn(settings, key)

// Only models explicitly listed in the editor schema can reach this adapter.
function table(name: RecordName) {
  return db[name] as unknown as Table
}

export async function rows<K extends RecordName>(name: K, where = {}) {
  const schema = records[name]
  const orderBy = 'order' in schema.shape ? [{ order: 'asc' }, { id: 'asc' }] : { updatedAt: 'desc' }
  const result = await table(name).findMany({ where, orderBy })
  return result.map((row) => {
    const fields = { ...row }
    for (const [key, field] of Object.entries(schema.shape)) {
      if (field instanceof z.ZodArray) fields[key] = JSON.parse(String(row[key]))
      if (name === 'project' && row[key] == null && field instanceof z.ZodString) fields[key] = ''
    }
    if (name === 'project') fields.category ??= 'Web Apps'
    return {
      id: row.id,
      revision: row.updatedAt.toISOString(),
      data: schema.parse(fields) as z.output<(typeof records)[K]>,
    }
  })
}
export async function setting<K extends SettingName>(key: K) {
  const row = await db.siteSetting.findUniqueOrThrow({ where: { key } })
  return {
    id: key,
    revision: row.updatedAt.toISOString(),
    data: settings[key].parse(JSON.parse(row.value)) as z.output<(typeof settings)[K]>,
  }
}
export async function saveRecord(
  key: Collection,
  id: string | undefined,
  revision: string | undefined,
  data: unknown,
  remove: boolean,
) {
  const updatedAt = revision ? new Date(revision) : undefined
  const next = new Date(Math.max(Date.now(), (updatedAt?.getTime() ?? 0) + 1))
  if (isSetting(key)) {
    if (remove || id !== key || !updatedAt) throw new Error('Invalid page operation')
    const value = JSON.stringify(settings[key].parse(data))
    return (
      await db.siteSetting.updateMany({ where: { key, updatedAt }, data: { value, updatedAt: next } })
    ).count
  }
  if (key === 'contactInfo' && (remove || id !== 'main')) throw new Error('Contact is a single page')
  const model = table(key)
  if (id && !updatedAt) throw new Error('Missing revision')
  if (remove) {
    if (!id) throw new Error('Missing record')
    return (await model.deleteMany({ where: { id, updatedAt } })).count
  }
  const parsed = records[key].parse(data)
  const fields = Object.fromEntries(
    Object.entries(parsed).map(([k, v]) => [k, Array.isArray(v) ? JSON.stringify(v) : v]),
  )
  if (id)
    return (await model.updateMany({ where: { id, updatedAt }, data: { ...fields, updatedAt: next } }))
      .count
  await model.create({ data: fields })
  return 1
}
