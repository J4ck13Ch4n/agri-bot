import { ROLES, type RoleKey } from './roles'

// Chỉ lưu hai lựa chọn giao diện (vai trò, cỡ chữ), không lưu nội dung hỏi đáp.
// Mọi thao tác bọc try/catch vì chế độ riêng tư hoặc bị chặn có thể làm storage ném lỗi.

const ROLE_KEY = 'nonglam.role'
const SIZE_KEY = 'nonglam.size'

export type TextSize = 'md' | 'lg' | 'xl'
export const TEXT_SIZES: TextSize[] = ['md', 'lg', 'xl']
export const TEXT_SIZE_LABEL: Record<TextSize, string> = {
  md: 'vừa',
  lg: 'lớn',
  xl: 'rất lớn',
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Không lưu được thì bỏ qua: ứng dụng vẫn chạy bình thường.
  }
}

export function loadRole(): RoleKey | null {
  const value = read(ROLE_KEY)
  const role = ROLES.find((r) => r.key === value)
  return role ? role.key : null
}

export function saveRole(key: RoleKey): void {
  write(ROLE_KEY, key)
}

export function loadTextSize(): TextSize {
  const value = read(SIZE_KEY)
  return TEXT_SIZES.find((s) => s === value) ?? 'md'
}

export function saveTextSize(size: TextSize): void {
  write(SIZE_KEY, size)
}
