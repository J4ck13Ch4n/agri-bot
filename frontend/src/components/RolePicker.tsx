import { ROLES, type RoleKey } from '../roles'
import { Icon } from './Icon'

interface Props {
  /** Vai trò đang dùng (nếu có) để đánh dấu khi người dùng mở lại màn chọn. */
  current?: RoleKey | null
  onPick: (key: RoleKey) => void
  /** Có khi đã bật đăng nhập: hiện nút Đăng xuất. */
  onLogout?: () => void
}

export function RolePicker({ current = null, onPick, onLogout }: Props) {
  return (
    <section className="picker" aria-labelledby="picker-title">
      <h2 id="picker-title">Bạn là ai?</h2>

      <div className="roles">
        {ROLES.map((role) => (
          <button
            key={role.key}
            type="button"
            className={[role.wide ? 'role role-wide' : 'role', current === role.key ? 'role-current' : '']
              .filter(Boolean)
              .join(' ')}
            aria-current={current === role.key ? 'true' : undefined}
            onClick={() => onPick(role.key)}
          >
            <span className="role-icon">
              <Icon name={role.icon} size={26} />
            </span>
            <span className="role-text">
              <span className="role-name">{role.name}</span>
              <span className="role-desc">{role.desc}</span>
            </span>
          </button>
        ))}
      </div>

      <details className="privacy">
        <summary>
          <Icon name="info" size={16} />
          Quyền riêng tư
        </summary>
        <p>
          Không cần đăng nhập, không lưu họ tên hay số điện thoại. Xin đừng nhập thông tin cá nhân
          vào ô chat. Câu hỏi được gửi tới mô hình AI qua nhà cung cấp API để tạo câu trả lời. Máy chỉ nhớ vai trò và mã truy cập bạn đã nhập. Khi
          bấm Nghe, nội dung câu trả lời được gửi tới nhà cung cấp API để tạo giọng đọc. Khi
          dùng micro, giọng nói được trình duyệt (Chrome) gửi tới Google để nhận dạng. Dữ liệu trả
          lời đang là bản demo chờ thẩm định chuyên môn; thông tin chỉ mang tính tham khảo, hãy hỏi
          cán bộ khuyến nông/kiểm lâm trước khi áp dụng.
        </p>
      </details>

      {onLogout && (
        <button type="button" className="logout" onClick={onLogout}>
          <Icon name="logout" size={18} />
          <span>Đăng xuất</span>
        </button>
      )}
    </section>
  )
}
