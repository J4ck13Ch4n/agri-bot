import { Link } from './Link'

interface Props {
  title: string
  description: string
  icon: string
}

export function PageHeader({ title, description, icon }: Props) {
  return (
    <div className="w-full px-4 md:px-8 py-10 md:py-14 bg-background-50 border-b border-background-200/80">
      <div className="max-w-2xl mx-auto text-center">
        <span className="w-16 h-16 mx-auto flex items-center justify-center rounded-lg bg-primary-100 text-primary-700 mb-6">
          <i className={`${icon} text-3xl`} />
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          {title}
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed mb-6">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary-500 text-background-50 font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-home-line" />
            Về trang chủ
          </Link>
          <Link
            to="/cay-trong"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-primary-300 text-primary-700 font-semibold hover:bg-primary-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-plant-line" />
            Xem thư viện cây trồng
          </Link>
        </div>
      </div>
    </div>
  )
}
