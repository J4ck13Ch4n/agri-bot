import { useState, useEffect } from 'react'
import { Chat } from '../components/Chat'
import { RolePicker } from '../components/RolePicker'
import { ROLES, roleByKey, type RoleKey } from '../roles'
import { loadRole, saveRole } from '../storage'

interface Props {
  authOn: boolean
  onLogout?: () => void
  initialQuestion?: string
}

export function AIAssistantPage({ authOn, onLogout, initialQuestion }: Props) {
  const [roleKey, setRoleKey] = useState<RoleKey | null>(loadRole)
  const [lastRole, setLastRole] = useState<RoleKey | null>(roleKey)

  // Nếu người dùng bấm từ link có câu hỏi sang nhưng chưa chọn vai trò, mặc định chọn 'nong_dan'
  useEffect(() => {
    if (initialQuestion && !roleKey) {
      setRoleKey('nong_dan')
      saveRole('nong_dan')
    }
  }, [initialQuestion, roleKey])

  const role = roleKey ? roleByKey(roleKey) : null

  function pickRole(key: RoleKey) {
    saveRole(key)
    setLastRole(key)
    setRoleKey(key)
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-12 sm:px-6 lg:px-8">
      {/* Header bar */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-background-200 pb-5">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary-100 text-primary-700">
            <i className="ri-robot-2-line text-2xl" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-bold text-xl sm:text-2xl text-foreground-950">
                Trợ lý AI nông nghiệp
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-secondary-100 text-secondary-800 text-xs font-semibold">
                Quảng Trị 24/7
              </span>
            </div>
            <p className="text-xs text-foreground-600 mt-0.5">
              Hỏi đáp kỹ thuật canh tác, nhận diện sâu bệnh và giải đáp mọi vấn đề nông nghiệp bằng tiếng Việt.
            </p>
          </div>
        </div>

        {/* Role switch button if in chat */}
        {role && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-background-100 border border-background-200 text-xs">
              <span className="text-foreground-600">Vai trò:</span>
              <span className="font-semibold text-primary-700">
                {role.short ?? role.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRoleKey(null)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-background-200 bg-background-50 text-xs font-medium text-foreground-700 hover:bg-background-100 transition-colors cursor-pointer"
            >
              <i className="ri-refresh-line" />
              <span>Đổi vai trò</span>
            </button>
          </div>
        )}
      </div>

      {/* Main chat or role selection */}
      <div className="rounded-lg border border-background-200 bg-background-50 shadow-xs overflow-hidden flex flex-col min-h-[640px]">
        {role ? (
          <Chat key={role.key} role={role} initialQuestion={initialQuestion} />
        ) : (
          <div className="p-6 md:p-8">
            <div className="mb-6 text-center max-w-md mx-auto">
              <h2 className="font-heading font-bold text-lg text-foreground-950">Chọn vai trò của bạn</h2>
              <p className="text-xs text-foreground-600 mt-1">
                Trợ lý AI sẽ điều chỉnh văn phong, thuật ngữ và gợi ý câu hỏi phù hợp nhất với nhu cầu của bạn.
              </p>
            </div>
            <RolePicker
              current={lastRole}
              onPick={pickRole}
              onLogout={authOn ? onLogout : undefined}
            />
          </div>
        )}
      </div>

      {/* Role explanation drawer at bottom */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
        {ROLES.slice(0, 4).map((r) => (
          <button
            key={r.key}
            type="button"
            onClick={() => pickRole(r.key)}
            className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
              roleKey === r.key
                ? 'border-primary-500 bg-primary-50 text-primary-900 font-semibold'
                : 'border-background-200 bg-background-100 hover:border-primary-300 text-foreground-700'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <i className="ri-user-follow-line text-primary-700 text-sm" />
              <span className="font-semibold text-foreground-950">{r.name}</span>
            </div>
            <p className="text-[11px] text-foreground-600 mt-1 line-clamp-1">{r.desc}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
