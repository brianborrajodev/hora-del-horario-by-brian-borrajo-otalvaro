export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
export const MAX_HOURS = 10
export const INITIAL_HOURS = 5

export interface ScheduleData {
  hours: string[]
  cells: string[][] // [fila de hora][columna de día]
}

export interface SavedSchedule {
  id: string
  name: string
  updatedAt: string // ISO
  data: ScheduleData
}

const SCHEDULES_KEY = 'hora-del-horario:schedules:v1'
const LEGACY_SCHEDULE_KEY = 'hora-del-horario:schedule:v2'
const LEGACY_SCHEDULE_V1_KEY = 'hora-del-horario:schedule:v1'
const LEGACY_SCHEDULE_NAME_KEY = 'hora-del-horario:schedule-name:v1'
const MAIN_SCHEDULE_KEY = 'hora-del-horario:main-schedule-id:v1'

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `sch_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export function createEmptyScheduleData(): ScheduleData {
  return {
    hours: Array.from({ length: INITIAL_HOURS }, (_, i) => `${String(8 + i).padStart(2, '0')}:00`),
    cells: Array.from({ length: INITIAL_HOURS }, () => Array<string>(DAYS.length).fill(''))
  }
}

function isValidScheduleData(value: unknown): value is ScheduleData {
  if (typeof value !== 'object' || value === null) return false
  const { hours, cells } = value as Partial<ScheduleData>
  if (!Array.isArray(hours) || !Array.isArray(cells)) return false
  if (hours.length < 1 || hours.length > MAX_HOURS) return false
  if (!hours.every((h) => typeof h === 'string')) return false
  if (cells.length !== hours.length) return false
  return cells.every(
    (row) =>
      Array.isArray(row) && row.length === DAYS.length && row.every((c) => typeof c === 'string')
  )
}

function isValidLegacyDayRows(
  value: unknown
): value is { hours: string[]; cells: string[][] } {
  if (typeof value !== 'object' || value === null) return false
  const { hours, cells } = value as { hours?: unknown; cells?: unknown }
  if (!Array.isArray(hours) || !Array.isArray(cells)) return false
  if (hours.length < 1 || hours.length > MAX_HOURS) return false
  if (!hours.every((h) => typeof h === 'string')) return false
  if (cells.length !== DAYS.length) return false
  return cells.every(
    (row) =>
      Array.isArray(row) &&
      row.length === hours.length &&
      row.every((c) => typeof c === 'string')
  )
}

function readLegacyScheduleData(): ScheduleData | null {
  try {
    const raw = localStorage.getItem(LEGACY_SCHEDULE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isValidScheduleData(parsed)) return parsed
    }

    const legacyRaw = localStorage.getItem(LEGACY_SCHEDULE_V1_KEY)
    if (legacyRaw) {
      const parsed: unknown = JSON.parse(legacyRaw)
      if (typeof parsed === 'object' && parsed !== null) {
        const { headers, cells } = parsed as { headers?: unknown; cells?: unknown }
        const legacy = { hours: headers, cells }
        if (isValidLegacyDayRows(legacy)) {
          const hours = legacy.hours
          const migratedCells = Array.from({ length: hours.length }, (_, h) =>
            DAYS.map((_, d) => legacy.cells[d][h])
          )
          return { hours, cells: migratedCells }
        }
      }
    }
  } catch {
    return null
  }
  return null
}

function normalizeSavedSchedule(value: unknown): SavedSchedule | null {
  if (typeof value !== 'object' || value === null) return null
  const v = value as Partial<SavedSchedule> & { data?: unknown }
  if (typeof v.id !== 'string' || !v.id) return null
  if (typeof v.name !== 'string') return null
  if (typeof v.updatedAt !== 'string' || !v.updatedAt) return null
  if (!isValidScheduleData(v.data)) return null
  return { id: v.id, name: v.name, updatedAt: v.updatedAt, data: v.data }
}

function persistSchedules(schedules: SavedSchedule[]): void {
  localStorage.setItem(SCHEDULES_KEY, JSON.stringify(schedules))
}

export function listSchedules(): SavedSchedule[] {
  try {
    const raw = localStorage.getItem(SCHEDULES_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        const seen = new Set<string>()
        const normalized = parsed
          .map(normalizeSavedSchedule)
          .filter((s): s is SavedSchedule => s !== null)
          .filter((s) => {
            if (seen.has(s.id)) return false
            seen.add(s.id)
            return true
          })
        if (normalized.length !== parsed.length) persistSchedules(normalized)
        return normalized.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      }
    }
  } catch {
    // fall through to migration
  }

  const legacy = readLegacyScheduleData()
  if (legacy) {
    const name = localStorage.getItem(LEGACY_SCHEDULE_NAME_KEY) ?? ''
    const migrated: SavedSchedule = {
      id: createId(),
      name,
      updatedAt: new Date().toISOString(),
      data: legacy
    }
    persistSchedules([migrated])
    // Clean up legacy keys so migration never runs again.
    localStorage.removeItem(LEGACY_SCHEDULE_KEY)
    localStorage.removeItem(LEGACY_SCHEDULE_V1_KEY)
    localStorage.removeItem(LEGACY_SCHEDULE_NAME_KEY)
    return [migrated]
  }

  return []
}

export function getSchedule(id: string): SavedSchedule | null {
  return listSchedules().find((s) => s.id === id) ?? null
}

export function upsertSchedule(entry: SavedSchedule): SavedSchedule[] {
  const schedules = listSchedules()
  const index = schedules.findIndex((s) => s.id === entry.id)
  if (index >= 0) {
    schedules[index] = entry
  } else {
    schedules.push(entry)
  }
  const sorted = schedules.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  persistSchedules(sorted)
  return sorted
}

export function deleteSchedule(id: string): SavedSchedule[] {
  const next = listSchedules().filter((s) => s.id !== id)
  persistSchedules(next)
  if (getMainScheduleId() === id) {
    localStorage.removeItem(MAIN_SCHEDULE_KEY)
  }
  return next
}

export function deleteAllSchedules(): void {
  localStorage.removeItem(SCHEDULES_KEY)
  localStorage.removeItem(LEGACY_SCHEDULE_KEY)
  localStorage.removeItem(LEGACY_SCHEDULE_V1_KEY)
  localStorage.removeItem(LEGACY_SCHEDULE_NAME_KEY)
  localStorage.removeItem(MAIN_SCHEDULE_KEY)
}

export function getMainScheduleId(): string | null {
  const value = localStorage.getItem(MAIN_SCHEDULE_KEY)
  return value && value.trim() ? value : null
}

export function setMainScheduleId(id: string): void {
  localStorage.setItem(MAIN_SCHEDULE_KEY, id)
}

export function getMainSchedule(): SavedSchedule | null {
  const id = getMainScheduleId()
  if (!id) return null
  return getSchedule(id)
}

export function countFilledCells(data: ScheduleData): number {
  let count = 0
  for (const row of data.cells) {
    for (const cell of row) {
      if (cell.trim()) count++
    }
  }
  return count
}

export function formatUpdatedAt(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return 'Fecha desconocida'
  return date.toLocaleString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
