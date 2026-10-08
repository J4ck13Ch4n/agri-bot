import { Icon } from './Icon'

export function Footer() {
  const districts = [
    'TP Đông Hà',
    'TX Quảng Trị',
    'Vĩnh Linh',
    'Gio Linh',
    'Hướng Hóa',
    'Cam Lộ',
    'Đakrông',
    'Triệu Phong',
    'Hải Lăng',
    'Đảo Cồn Cỏ',
  ]

  return (
    <footer className="border-t border-emerald-900/10 bg-[#1b3d22] text-emerald-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white shadow-inner">
                <Icon name="logo" size={24} />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">Nông Nghiệp AI Quảng Trị</h3>
                <p className="text-xs text-emerald-300">Trợ lý & Cổng thông tin canh tác thông minh</p>
              </div>
            </div>
            <p className="text-sm text-emerald-200/90 leading-relaxed max-w-md">
              Hệ thống hỗ trợ bà con nông dân, cán bộ khuyến nông và học sinh STEM ứng dụng trí tuệ
              nhân tạo trong chẩn đoán sâu bệnh, dự báo thời tiết mùa vụ và tư vấn kỹ thuật nông - lâm nghiệp bản địa Quảng Trị.
            </p>
            <div className="pt-2">
              <p className="text-xs font-semibold text-emerald-300 mb-2 uppercase tracking-wider">
                Địa bàn phục vụ trọng điểm:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {districts.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-emerald-800/60 px-2 py-0.5 text-xs text-emerald-200 border border-emerald-700/40"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Chức năng chính</h4>
            <ul className="space-y-2 text-sm text-emerald-200">
              <li>
                <a href="#/tro-ly-ai" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="sparkles" size={14} />
                  <span>Trợ lý AI 24/7</span>
                </a>
              </li>
              <li>
                <a href="#/nhan-dien-anh" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="camera" size={14} />
                  <span>Chụp ảnh chẩn đoán bệnh</span>
                </a>
              </li>
              <li>
                <a href="#/cay-trong" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="plant" size={14} />
                  <span>Thư viện cây trồng chủ lực</span>
                </a>
              </li>
              <li>
                <a href="#/sau-benh" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="bug" size={14} />
                  <span>Tra cứu sâu bệnh & IPM</span>
                </a>
              </li>
              <li>
                <a href="#/thoi-tiet" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="sun" size={14} />
                  <span>Thời tiết nông vụ Quảng Trị</span>
                </a>
              </li>
              <li>
                <a href="#/kien-thuc" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Icon name="book" size={14} />
                  <span>Kho kiến thức canh tác</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Khuyến nông & Hỗ trợ</h4>
            <p className="text-sm text-emerald-200/90 leading-relaxed">
              Dự án tích hợp tài liệu hướng dẫn kỹ thuật canh tác tỉnh Quảng Trị, liên tục cập nhật theo mùa vụ sản xuất.
            </p>
            <div className="rounded-xl bg-emerald-950/60 p-3 border border-emerald-700/40 text-xs text-emerald-200 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-300 font-semibold">
                <Icon name="shield" size={16} />
                <span>An toàn BVTV & Môi trường</span>
              </div>
              <p>
                Tuân thủ danh mục hóa chất BVTV cho phép của Bộ NN&PTNT. Tuyệt đối không sử dụng hóa chất cấm gây hại sức khỏe và đất đai.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-8 border-t border-emerald-800/80 pt-6 text-xs text-emerald-300/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Nông Nghiệp AI Quảng Trị. Phát triển phục vụ cộng đồng nông nghiệp địa phương.</p>
          <p className="text-center sm:text-right">
            Lưu ý: Thông tin do AI tổng hợp mang tính tham khảo kỹ thuật. Bà con hãy đối chiếu thực địa trước khi áp dụng trên diện rộng.
          </p>
        </div>
      </div>
    </footer>
  )
}
