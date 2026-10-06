import { useState } from 'react'
import { Chat } from './components/Chat'
import { RolePicker } from './components/RolePicker'
import { roleByKey, type RoleKey } from './roles'

export default function App() {
  const [roleKey, setRoleKey] = useState<RoleKey | null>(null)
  const role = roleKey ? roleByKey(roleKey) : null

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <h1>Nông Lâm AI</h1>
            <p>Trợ lý nông-lâm nghiệp &amp; STEM Quảng Trị</p>
          </div>
          {role && (
            <button type="button" className="role-switch" onClick={() => setRoleKey(null)}>
              <span className="role-switch-label">Vai trò</span>
              <span className="role-switch-name">{role.short ?? role.name}</span>
              <span className="role-switch-action">Đổi</span>
            </button>
          )}
        </div>
      </header>

      <main className="main">
        {role ? <Chat key={role.key} role={role} /> : <RolePicker onPick={setRoleKey} />}
      </main>
    </div>
  )
}
