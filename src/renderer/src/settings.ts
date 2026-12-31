export interface AppSettings {
  notificationsEnabled: boolean
  highlightToday: boolean
  backgroundMusicVolume: number
  backgroundMusicMuted: boolean
}

export const SETTINGS_KEY = 'hora-del-horario:settings:v1'

export const DEFAULT_SETTINGS: AppSettings = {
  notificationsEnabled: true,
  highlightToday: true,
  backgroundMusicVolume: 50,
  backgroundMusicMuted: false
}

function normalizeVolume(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return DEFAULT_SETTINGS.backgroundMusicVolume
  }
  return Math.min(100, Math.max(0, Math.round(value)))
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const parsed = JSON.parse(raw) as Partial<AppSettings>
    return {
      notificationsEnabled:
        typeof parsed.notificationsEnabled === 'boolean'
          ? parsed.notificationsEnabled
          : DEFAULT_SETTINGS.notificationsEnabled,
      highlightToday:
        typeof parsed.highlightToday === 'boolean'
          ? parsed.highlightToday
          : DEFAULT_SETTINGS.highlightToday,
      backgroundMusicVolume: normalizeVolume(parsed.backgroundMusicVolume),
      backgroundMusicMuted:
        typeof parsed.backgroundMusicMuted === 'boolean'
          ? parsed.backgroundMusicMuted
          : DEFAULT_SETTINGS.backgroundMusicMuted
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: AppSettings): void {
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify({
      ...settings,
      backgroundMusicVolume: normalizeVolume(settings.backgroundMusicVolume)
    })
  )
}
