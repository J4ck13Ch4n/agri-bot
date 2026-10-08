import type { ReactNode } from 'react'

export type IconName =
  | 'logo'
  | 'mic'
  | 'send'
  | 'stop'
  | 'chevron-down'
  | 'chevron-up'
  | 'chevron-right'
  | 'chevron-left'
  | 'arrow-left'
  | 'arrow-right'
  | 'book'
  | 'speaker'
  | 'copy'
  | 'check'
  | 'alert'
  | 'info'
  | 'refresh'
  | 'student'
  | 'teacher'
  | 'farmer'
  | 'forest'
  | 'coop'
  | 'key'
  | 'logout'
  | 'search'
  | 'camera'
  | 'sun'
  | 'cloud'
  | 'rain'
  | 'cloud-rain'
  | 'cloud-sun'
  | 'bug'
  | 'leaf'
  | 'plant'
  | 'shield'
  | 'menu'
  | 'close'
  | 'map-pin'
  | 'thermometer'
  | 'droplet'
  | 'wind'
  | 'sparkles'
  | 'user'
  | 'settings'
  | 'compass'
  | 'calendar'
  | 'file-text'
  | 'image'
  | 'upload'
  | 'external-link'
  | 'check-circle'
  | 'activity'
  | 'database'
  | 'help-circle'
  | string

const SVG_PATHS: Record<string, ReactNode> = {
  logo: (
    <>
      <path d="M5 19C5 10 10.5 5 20 5c0 9.500-5 15-13 15" />
      <path d="M5 19c3-5 6-8 10-10" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  send: <path d="M12 19V5M5.500 11.500 12 5l6.500 6.500" />,
  stop: <rect x="6.500" y="6.500" width="11" height="11" rx="2" />,
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  'chevron-up': <path d="m6 15 6-6 6 6" />,
  'chevron-right': <path d="m9 6 6 6-6 6" />,
  'chevron-left': <path d="m15 18-6-6 6-6" />,
  'arrow-left': <path d="M19 12H5M11.500 5.500 5 12l6.500 6.500" />,
  'arrow-right': <path d="M5 12h14M12.5 5.5 19 12l-6.5 6.5" />,
  book: (
    <>
      <path d="M2.500 5.500C5 4.500 8.500 4.500 12 6.500c3.500-2 7-2 9.500-1V19c-2.500-1-6-1-9.500 1-3.500-2-7-2-9.500-1z" />
      <path d="M12 6.500V20" />
    </>
  ),
  speaker: (
    <>
      <path d="M4 9.500v5h3.500L13 19V5L7.500 9.500z" />
      <path d="M16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  check: <path d="m5 12.500 4.500 4.500L19 7.500" />,
  alert: (
    <>
      <path d="M12 3.500 2.500 20h19z" />
      <path d="M12 10v4.500M12 17.200v.1" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.800v.1" />
    </>
  ),
  refresh: <path d="M20 11a8 8 0 1 0-2.300 5.700M20 4.500V11h-6.500" />,
  student: (
    <>
      <path d="m2 9 10-5 10 5-10 5z" />
      <path d="M6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6" />
    </>
  ),
  teacher: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M12 16v4M8 20h8M7 9h6M7 12h4" />
    </>
  ),
  farmer: (
    <>
      <path d="M12 21v-8" />
      <path d="M12 13c0-4-3-6.500-7-6.500 0 4 3 6.500 7 6.500ZM12 15.500c0-3.500 2.500-6 7-6 0 3.500-2.500 6-7 6Z" />
    </>
  ),
  forest: (
    <>
      <path d="M12 21v-5" />
      <path d="m12 3 6 8h-3.500l4 6H5.500l4-6H6z" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 8-8M16 7l3 3M14 9l2 2" />
    </>
  ),
  logout: (
    <>
      <path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3" />
      <path d="m16 8 4 4-4 4M20 12H9" />
    </>
  ),
  coop: (
    <>
      <path d="m3 11 9-7 9 7" />
      <path d="M5 10v10h14V10M10 20v-6h4v6" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </>
  ),
  camera: (
    <>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </>
  ),
  cloud: (
    <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
  ),
  rain: (
    <>
      <path d="M16 13a4 4 0 0 0-8 0" />
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
      <path d="m8 19-2 3M12 19l-2 3M16 19l-2 3" />
    </>
  ),
  'cloud-rain': (
    <>
      <path d="M16 13a4 4 0 0 0-8 0" />
      <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
      <path d="m8 19-2 3M12 19l-2 3M16 19l-2 3" />
    </>
  ),
  'cloud-sun': (
    <>
      <path d="M12 2v2M4.93 4.93l1.41 1.41M2 12h2M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 0 0 7 14.5" />
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </>
  ),
  bug: (
    <>
      <path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6 13H2M22 13h-4M6 17H3M21 17h-3M6 9H3M21 9h-3" />
    </>
  ),
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </>
  ),
  plant: (
    <>
      <path d="M7 20h10M12 20V10" />
      <path d="M12 10a4 4 0 0 1 4-4c0 3-2 4-4 4Z" />
      <path d="M12 14a4 4 0 0 0-4-4c0 3 2 4 4 4Z" />
    </>
  ),
  shield: (
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  close: (
    <>
      <path d="M18 6 6 18M6 6l12 12" />
    </>
  ),
  'map-pin': (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  thermometer: (
    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
  ),
  droplet: (
    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
  ),
  wind: (
    <>
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.91 5.09L19 10l-5.09 1.91L12 17l-1.91-5.09L5 10l5.09-1.91zM5 3l.86 2.14L8 6l-2.14.86L5 9l-.86-2.14L2 6l2.14-.86zM19 15l.86 2.14L22 18l-2.14.86L19 21l-.86-2.14L16 18l2.14-.86z" />
    </>
  ),
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </>
  ),
  'file-text': (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </>
  ),
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </>
  ),
  'external-link': (
    <>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </>
  ),
  'check-circle': (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </>
  ),
  activity: (
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  ),
  'help-circle': (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </>
  ),
}

interface Props {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 22, className }: Props) {
  const path = SVG_PATHS[name]
  if (path) {
    return (
      <svg
        className={className}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {path}
      </svg>
    )
  }

  // Fallback to RemixIcon class if available
  const riClass = name.startsWith('ri-') ? name : `ri-${name}-line`
  return <i className={`${riClass} ${className ?? ''}`} style={{ fontSize: size }} aria-hidden="true" />
}
