import { PageHeader } from '../components/PageHeader'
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
    <>
    <PageHeader
      title="Trợ lý AI nông nghiệp"
      description="Hỏi đáp về cây trồng, vật nuôi, hướng dẫn kỹ thuật canh tác và phân tích vấn đề bạn mô tả — trả lời bằng tiếng Việt dễ hiểu."
      icon="ri-robot-2-line"
    />
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-12 sm:px-6 lg:px-8">
      {role && (
      <div className="mb-6 flex justify-end border-b border-background-200 pb-5">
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
      )}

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
            <p className="text-xs md:text-[11px] md:leading-normal text-foreground-600 mt-1 line-clamp-1">{r.desc}</p>
          </button>
        ))}
      </div>
    </div>
    </>
  )
}
