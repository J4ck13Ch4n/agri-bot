import { useEffect, useState } from 'react'
import { Chat } from './components/Chat'
import { Icon } from './components/Icon'
import { RolePicker } from './components/RolePicker'
import { roleByKey, type RoleKey } from './roles'
import {
  loadRole,
  loadTextSize,
  saveRole,
  saveTextSize,
  TEXT_SIZE_LABEL,
  TEXT_SIZES,
} from './storage'

export default function App() {
  // Người dùng cũ vào thẳng khung chat với vai trò đã chọn lần trước.
  const [roleKey, setRoleKey] = useState<RoleKey | null>(loadRole)
  const [lastRole, setLastRole] = useState<RoleKey | null>(roleKey)
  const [textSize, setTextSize] = useState(loadTextSize)
  const role = roleKey ? roleByKey(roleKey) : null

  useEffect(() => {
    document.documentElement.dataset.size = textSize
  }, [textSize])

  function pickRole(key: RoleKey) {
    saveRole(key)
    setLastRole(key)
    setRoleKey(key)
  }

  function cycleTextSize() {
    const next = TEXT_SIZES[(TEXT_SIZES.indexOf(textSize) + 1) % TEXT_SIZES.length] ?? 'md'
    setTextSize(next)
    saveTextSize(next)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <span className="logo">
            <Icon name="logo" size={24} />
          </span>
          <div className="brand">
            <h1>Nông Lâm AI</h1>
            <p>Trợ lý nông-lâm nghiệp &amp; STEM Quảng Trị</p>
          </div>

          <button
            type="button"
            className="size-switch"
            onClick={cycleTextSize}
            data-size={textSize}
            aria-label={`Cỡ chữ: ${TEXT_SIZE_LABEL[textSize]}. Bấm để đổi cỡ chữ`}
          >
            <span aria-hidden="true">Aa</span>
          </button>

          {role && (
            <button
              type="button"
              className="role-switch"
              onClick={() => setRoleKey(null)}
              aria-label={`Đổi vai trò, hiện tại: ${role.name}`}
            >
              <Icon name={role.icon} size={20} />
              <span className="role-switch-name">{role.short ?? role.name}</span>
              <Icon name="chevron-down" size={18} />
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {role ? (
          <Chat key={role.key} role={role} />
        ) : (
          <RolePicker current={lastRole} onPick={pickRole} />
        )}
      </main>
    </div>
  )
}
