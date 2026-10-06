import type { ReactNode } from 'react'

export type IconName =
  | 'logo'
  | 'mic'
  | 'send'
  | 'stop'
  | 'chevron-down'
  | 'chevron-up'
  | 'chevron-right'
  | 'arrow-left'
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

// Icon nét mảnh tự vẽ trên lưới 24x24: dùng chung stroke nên đổi màu bằng `color`.
const PATHS: Record<IconName, ReactNode> = {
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
  'arrow-left': <path d="M19 12H5M11.500 5.500 5 12l6.500 6.500" />,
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
}

interface Props {
  name: IconName
  size?: number
  className?: string
}

/** Icon trang trí: luôn ẩn với trình đọc màn hình, nhãn nằm ở nút chứa nó. */
export function Icon({ name, size = 22, className }: Props) {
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
      {PATHS[name]}
    </svg>
  )
}
