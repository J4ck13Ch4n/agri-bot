import { useState } from 'react'
import { Icon } from '../components/Icon'
import {
  DISTRICTS_WEATHER,
  FIVE_DAY_FORECAST,
  TOP_3_FARMING_TASKS,
  type DistrictWeather,
} from '../data/weatherData'

export function WeatherPage() {
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('dong-ha')

  const districtList = Object.values(DISTRICTS_WEATHER)
  const current: DistrictWeather = DISTRICTS_WEATHER[selectedDistrictId] || DISTRICTS_WEATHER['dong-ha']

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2f6b3a]">
          <Icon name="sun" size={16} />
          <span>Khí Tượng &amp; Lịch Nông Vụ Địa Phương</span>
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-4xl">
          Thời Tiết Nông Nghiệp Tỉnh Quảng Trị
        </h1>
        <p className="mt-2 text-sm text-gray-600 max-w-3xl">
          Cập nhật điều kiện thời tiết tại 10 huyện thị thành phố thuộc tỉnh Quảng Trị.
          Tích hợp khuyến cáo kỹ thuật đồng ruộng giúp bà con chủ động tưới tiêu, bón phân và phòng trừ sâu hại thích ứng khí hậu.
        </p>

        {/* District Selector pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {districtList.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDistrictId(d.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedDistrictId === d.id
                  ? 'bg-[#2f6b3a] text-white shadow-xs'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Weather Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* District Big Card */}
        <div className="lg:col-span-6 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50/50 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-[#2f6b3a]">
                  {current.type === 'mien_nui' ? 'Khu vực miền núi' : current.type === 'ven_bien_dao' ? 'Khu vực đảo tiền tiêu' : 'Vùng đồng bằng gò đồi'}
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900">
                  {current.name}
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">Cập nhật: {current.updateTime}</p>
              </div>

              <div className="text-right">
                <span className="inline-block rounded-2xl bg-white px-3 py-1.5 text-xs font-bold text-[#2f6b3a] border border-emerald-200 shadow-2xs">
                  {current.condition}
                </span>
              </div>
            </div>

            <div className="mt-8 flex items-baseline gap-4">
              <span className="text-6xl font-extrabold text-[#2f6b3a]">{current.temp}°C</span>
              <div className="text-xs text-gray-600 space-y-0.5">
                <p>Nhiệt độ cảm nhận: <span className="font-bold text-gray-900">{current.feelsLike}°C</span></p>
                <p>Chỉ số UV: <span className="font-bold text-gray-900">{current.uvIndex} / 11</span></p>
                <p>Chất lượng không khí: <span className="font-bold text-emerald-800">{current.airQuality}</span></p>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-emerald-100 pt-5 text-center">
              <div className="rounded-2xl bg-white p-3 border border-emerald-100 shadow-2xs">
                <div className="flex justify-center text-emerald-700 mb-1">
                  <Icon name="droplet" size={18} />
                </div>
                <p className="text-[10px] text-gray-500">Độ ẩm đất/khí</p>
                <p className="text-sm font-bold text-gray-900">{current.humidity}%</p>
              </div>

              <div className="rounded-2xl bg-white p-3 border border-emerald-100 shadow-2xs">
                <div className="flex justify-center text-emerald-700 mb-1">
                  <Icon name="wind" size={18} />
                </div>
                <p className="text-[10px] text-gray-500">Gió thực tế</p>
                <p className="text-sm font-bold text-gray-900">{current.windSpeedKmh} km/h</p>
              </div>

              <div className="rounded-2xl bg-white p-3 border border-emerald-100 shadow-2xs">
                <div className="flex justify-center text-emerald-700 mb-1">
                  <Icon name="rain" size={18} />
                </div>
                <p className="text-[10px] text-gray-500">Lượng mưa</p>
                <p className="text-sm font-bold text-gray-900">{current.rainfallMm} mm</p>
              </div>
            </div>
          </div>

          {/* District alerts */}
          {current.alerts.length > 0 && (
            <div className="mt-6 rounded-2xl bg-amber-50 p-4 border border-amber-200 text-xs text-amber-900">
              <p className="font-bold flex items-center gap-1.5 mb-1 text-amber-950">
                <Icon name="info" size={15} />
                <span>Ghi chú thời tiết địa phương:</span>
              </p>
              <ul className="list-disc pl-4 space-y-0.5">
                {current.alerts.map((al, idx) => (
                  <li key={idx}>{al}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Recommendations & Advisories */}
        <div className="lg:col-span-6 space-y-6">
          {/* Recommended Tasks */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[#2f6b3a]">
                <Icon name="check" size={14} />
              </span>
              <span>Việc nên làm tại đồng ruộng hôm nay:</span>
            </h3>
            <ul className="space-y-2 text-xs text-gray-700 pl-8 list-disc">
              {current.advisories.recommended.map((rec, i) => (
                <li key={i} className="leading-relaxed">{rec}</li>
              ))}
            </ul>
          </div>

          {/* Things to Avoid */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xs space-y-3">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-100 text-rose-700">
                <Icon name="alert" size={14} />
              </span>
              <span>Việc cần tránh để không tổn thất:</span>
            </h3>
            <ul className="space-y-2 text-xs text-gray-700 pl-8 list-disc">
              {current.advisories.avoid.map((av, i) => (
                <li key={i} className="leading-relaxed">{av}</li>
              ))}
            </ul>
          </div>

          {/* Extreme weather reminder */}
          <div className="rounded-3xl border border-emerald-900/10 bg-[#1f4a28] p-6 text-white shadow-xs">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <Icon name="shield" size={16} />
              <span>Cảnh báo thời tiết đặc thù Quảng Trị</span>
            </div>
            <p className="text-xs text-emerald-100 leading-relaxed">
              Vào mùa hè (tháng 5-8), gió Tây Nam khô nóng (Gió Lào) gây mất nước tầng đất mặt rất nhanh.
              Vào mùa mưa lũ (tháng 9-11), cần chủ động khơi thông rãnh thoát nước chống thối rễ tiêu và úng lúa.
            </p>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast Row */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs">
        <h3 className="text-lg font-bold text-gray-900 mb-6">Dự Báo Xu Hướng Thời Tiết 7 Ngày Tới</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 text-center">
          {FIVE_DAY_FORECAST.map((fc, i) => (
            <div
              key={i}
              className={`rounded-2xl p-4 border text-xs transition-colors ${
                i === 0
                  ? 'border-emerald-300 bg-emerald-50/50 font-medium'
                  : 'border-gray-200 bg-gray-50/50 hover:bg-emerald-50/20'
              }`}
            >
              <p className="font-bold text-gray-900">{fc.day}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{fc.date}</p>
              <div className="my-3 flex justify-center text-[#2f6b3a]">
                <Icon name={fc.icon} size={28} />
              </div>
              <p className="text-sm font-extrabold text-gray-900">{fc.tempMax}° / {fc.tempMin}°</p>
              <p className="text-[11px] text-gray-600 mt-1 line-clamp-1">{fc.condition}</p>
              <span className="mt-2 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                {fc.rainProbability}% mưa
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3 Tasks Footer Bar */}
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/30 p-6 space-y-4">
        <h3 className="text-base font-bold text-gray-900">
          Khuyến Nghị Mùa Vụ Đồng Ruộng Tỉnh Quảng Trị
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOP_3_FARMING_TASKS.map((t, idx) => (
            <div key={idx} className="rounded-2xl bg-white p-4 border border-emerald-100 shadow-2xs">
              <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-[#2f6b3a]">
                {t.tag}
              </span>
              <h4 className="mt-2 text-sm font-bold text-gray-900">{t.title}</h4>
              <p className="mt-1 text-xs text-gray-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
