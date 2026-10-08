import { Link } from './Link'

export function Footer() {
  return (
    <footer className="bg-primary-950 text-background-100">
      <div className="w-full px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-11 h-11 flex items-center justify-center rounded-lg bg-primary-500">
                <i className="ri-plant-line text-2xl text-background-50" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-heading font-bold text-lg text-background-50">
                  Nông Nghiệp AI
                </span>
                <span className="text-xs text-secondary-300 font-medium tracking-wide">
                  Quảng Trị
                </span>
              </span>
            </div>
            <p className="text-sm text-background-200 leading-relaxed">
              Trợ lý AI đồng hành cùng nông dân Quảng Trị: hỏi đáp kỹ thuật canh tác, nhận diện sâu bệnh qua ảnh và tra cứu cây trồng, thời tiết mỗi ngày.
            </p>
          </div>

          {/* Chức năng */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              Chức năng
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/tro-ly-ai" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Trợ lý AI nông nghiệp
                </Link>
              </li>
              <li>
                <Link to="/nhan-dien-anh" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Nhận diện hình ảnh
                </Link>
              </li>
              <li>
                <Link to="/cay-trong" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Thư viện cây trồng
                </Link>
              </li>
              <li>
                <Link to="/thoi-tiet" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Thông tin thời tiết
                </Link>
              </li>
            </ul>
          </div>

          {/* Tra cứu */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              Tra cứu
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/sau-benh" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Tra cứu sâu bệnh
                </Link>
              </li>
              <li>
                <Link to="/kien-thuc" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Kho kiến thức
                </Link>
              </li>
              <li>
                <Link to="/dang-nhap" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Tài khoản của tôi
                </Link>
              </li>
              <li>
                <Link to="/quan-tri" className="inline-flex items-center min-h-10 md:min-h-0 text-background-200 hover:text-secondary-300 cursor-pointer transition-colors">
                  Trang quản trị
                </Link>
              </li>
            </ul>
          </div>

          {/* Khu vực phục vụ */}
          <div>
            <h4 className="font-heading font-semibold text-background-50 mb-4 text-sm uppercase tracking-wide">
              Khu vực phục vụ
            </h4>
            <p className="text-sm text-background-200 leading-relaxed mb-4">
              Toàn tỉnh Quảng Trị — Vĩnh Linh, Gio Linh, Cam Lộ, Hải Lăng, Đông Hà và các huyện miền núi.
            </p>
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-800 text-secondary-300">
                <i className="ri-facebook-circle-line text-lg" />
              </span>
              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-800 text-secondary-300">
                <i className="ri-youtube-line text-lg" />
              </span>
              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-800 text-secondary-300">
                <i className="ri-mail-line text-lg" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-10 pt-6 border-t border-primary-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-background-300 text-center sm:text-left">
            © 2026 Nông Nghiệp AI Quảng Trị. Nội dung AI chỉ mang tính tham khảo, không thay thế chuyên gia nông nghiệp.
          </p>
          <p className="text-xs text-background-300">
            Phát triển vì nông dân Quảng Trị
          </p>
        </div>
      </div>
    </footer>
  )
}
