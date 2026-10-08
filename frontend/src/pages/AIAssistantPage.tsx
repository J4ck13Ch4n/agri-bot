import { useState, useEffect } from 'react'
import { Chat } from '../components/Chat'
import { Icon } from '../components/Icon'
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

  // Nếu người dùng chưa chọn vai trò nhưng bấm từ link có câu hỏi sang, mặc định chọn 'nong_dan'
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
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header bar for Chat Assistant */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#2f6b3a] shadow-inner">
            <Icon name="sparkles" size={26} />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Trợ Lý AI Nông Nghiệp Quảng Trị
              </h1>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#2f6b3a]">
                GPT-4o + RAG
              </span>
            </div>
            <p className="text-xs text-gray-500">
              Tra cứu kỹ thuật, chẩn đoán sâu hại &amp; cảnh báo an toàn BVTV
            </p>
          </div>
        </div>

        {/* Role switch button if in chat */}
        {role && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs border border-gray-200 shadow-2xs">
              <span className="text-gray-500">Vai trò:</span>
              <span className="font-bold text-[#2f6b3a] flex items-center gap-1">
                <Icon name={role.icon} size={15} />
                <span>{role.short ?? role.name}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRoleKey(null)}
              className="flex items-center gap-1 rounded-xl border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs"
            >
              <Icon name="refresh" size={13} />
              <span>Đổi vai trò</span>
            </button>
          </div>
        )}
      </div>

      {/* Main chat or role selection */}
      <div className="rounded-3xl border border-emerald-900/10 bg-white shadow-sm overflow-hidden flex flex-col min-h-[640px]">
        {role ? (
          <Chat key={role.key} role={role} initialQuestion={initialQuestion} />
        ) : (
          <div className="p-6">
            <div className="mb-4 text-center max-w-md mx-auto">
              <h2 className="text-lg font-bold text-gray-900">Chọn vai trò của bạn</h2>
              <p className="text-xs text-gray-600 mt-1">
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
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs text-gray-600">
        {ROLES.slice(0, 4).map((r) => (
          <div
            key={r.key}
            onClick={() => pickRole(r.key)}
            className={`cursor-pointer rounded-2xl border p-3 transition-colors ${
              roleKey === r.key
                ? 'border-emerald-500 bg-emerald-50/60 font-semibold text-[#2f6b3a]'
                : 'border-gray-200 bg-white hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <Icon name={r.icon} size={16} />
              <span className="font-bold text-gray-900">{r.name}</span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1 line-clamp-1">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
