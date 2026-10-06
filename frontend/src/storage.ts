import { ROLES, type RoleKey } from './roles'

// Chỉ lưu vai trò đã chọn, không lưu nội dung hỏi đáp.
// Mọi thao tác bọc try/catch vì chế độ riêng tư hoặc bị chặn có thể làm storage ném lỗi.

const ROLE_KEY = 'nonglam.role'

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

const TOKEN_KEY = 'nonglam.token'

export function loadToken(): string | null {
  return read(TOKEN_KEY)
}

export function saveToken(token: string): void {
  write(TOKEN_KEY, token)
}

export function clearToken(): void {
  try {
    window.localStorage.removeItem(TOKEN_KEY)
  } catch {
    // Bỏ qua nếu storage bị chặn.
  }
}
