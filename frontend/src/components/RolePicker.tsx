import { ROLES, type RoleKey } from '../roles'

interface Props {
  onPick: (key: RoleKey) => void
}

export function RolePicker({ onPick }: Props) {
  return (
    <section className="picker" aria-labelledby="picker-title">
      <h2 id="picker-title">Bạn là ai?</h2>
      <p className="picker-lead">Chọn để nhận câu trả lời phù hợp với bạn.</p>

      <div className="roles">
        {ROLES.map((role) => (
          <button
            key={role.key}
            type="button"
            className={role.wide ? 'role role-wide' : 'role'}
            onClick={() => onPick(role.key)}
          >
            <span className="role-name">{role.name}</span>
            <span className="role-desc">{role.desc}</span>
          </button>
        ))}
      </div>

      <details className="privacy">
        <summary>Quyền riêng tư và lưu ý khi sử dụng</summary>
        <p>
          Không cần đăng nhập, không lưu họ tên hay số điện thoại. Xin đừng nhập thông tin cá nhân
          vào ô chat. Câu hỏi được gửi tới mô hình AI qua nhà cung cấp API để tạo câu trả lời. Khi
          dùng nút Nói, giọng nói được trình duyệt (Chrome) gửi tới Google để nhận dạng. Dữ liệu trả
          lời đang là bản demo chờ thẩm định chuyên môn; thông tin chỉ mang tính tham khảo, hãy hỏi
          cán bộ khuyến nông/kiểm lâm trước khi áp dụng.
        </p>
      </details>
    </section>
  )
}
