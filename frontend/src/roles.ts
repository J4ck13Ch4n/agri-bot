export type RoleKey = 'hoc_sinh' | 'giao_vien' | 'nong_dan' | 'lam_dan' | 'htx'

export interface Role {
  key: RoleKey
  name: string
  /** Tên ngắn hiển thị ở nút đổi vai trò trên thanh trên cùng. */
  short?: string
  desc: string
  greet: string
  suggestions: string[]
  wide?: boolean
}

export const ROLES: Role[] = [
  {
    key: 'hoc_sinh',
    name: 'Học sinh',
    desc: 'Kiến thức sinh học, thí nghiệm STEM',
    greet: 'Chào em! Em muốn tìm hiểu bài học hay thí nghiệm nào về cây trồng, đất, nước?',
    suggestions: [
      'Quang hợp ở cây lúa diễn ra thế nào?',
      'Thí nghiệm đo pH đất tại nhà',
      'Vì sao cây keo cải tạo được đất?',
    ],
  },
  {
    key: 'giao_vien',
    name: 'Giáo viên',
    desc: 'Giáo án, kịch bản trải nghiệm STEM',
    greet:
      'Chào thầy/cô! Tôi có thể gợi ý giáo án, dự án STEM gắn với nông-lâm nghiệp địa phương.',
    suggestions: [
      'Gợi ý dự án STEM tưới nhỏ giọt lớp 8',
      'Kịch bản trải nghiệm vườn trường 45 phút',
      'Bài học ủ phân hữu cơ cho THCS',
    ],
  },
  {
    key: 'nong_dan',
    name: 'Nông dân',
    desc: 'Kỹ thuật canh tác, lịch thời vụ',
    greet:
      'Chào bà con! Bà con cần hỏi về lúa, hồ tiêu, cao su hay cây gì? Bà con có thể bấm nút Nói để hỏi bằng giọng nói.',
    suggestions: [
      'Bón phân lúa Đông Xuân thế nào?',
      'Hồ tiêu bị vàng lá phải làm sao?',
      'Lịch thời vụ lúa Hè Thu',
    ],
  },
  {
    key: 'lam_dan',
    name: 'Lâm dân',
    desc: 'Trồng rừng, cây dược liệu',
    greet: 'Chào bà con! Bà con muốn hỏi về trồng keo, tràm hay cây dược liệu dưới tán rừng?',
    suggestions: [
      'Kỹ thuật trồng keo lai',
      'Trồng đinh lăng dưới tán rừng',
      'Phòng cháy rừng mùa khô',
    ],
  },
  {
    key: 'htx',
    name: 'Hợp tác xã / trang trại',
    short: 'Hợp tác xã',
    desc: 'Quản lý kỹ thuật, đào tạo xã viên',
    greet: 'Xin chào! Tôi có thể hỗ trợ quy trình kỹ thuật và nội dung tập huấn cho xã viên.',
    suggestions: [
      'Quy trình VietGAP cho lúa',
      'Nội dung tập huấn bón phân cân đối',
      'Ghi chép nhật ký đồng ruộng',
    ],
    wide: true,
  },
]

export function roleByKey(key: RoleKey): Role {
  const role = ROLES.find((r) => r.key === key)
  if (!role) throw new Error(`Vai trò không tồn tại: ${key}`)
  return role
}
