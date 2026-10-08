import { useState } from 'react'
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
    <div className="mx-auto max-w-7xl px-4 md:px-8 py-8 md:py-12 space-y-8">
      {/* Header */}
      <div className="border-b border-background-200 pb-8">
        <span className="inline-flex items-center gap-2 text-secondary-700 text-sm font-semibold mb-3">
          <i className="ri-sun-cloudy-line" />
          Thông tin thời tiết nông nghiệp
        </span>
        <h1 className="font-heading font-bold text-2xl md:text-4xl text-foreground-950 mb-4">
          Thời tiết Quảng Trị hôm nay
        </h1>
        <p className="text-foreground-600 text-base md:text-lg leading-relaxed max-w-3xl">
          Cảnh báo điều kiện thời tiết bất lợi cho sản xuất và gợi ý công việc nông nghiệp theo từng ngày tại 10 huyện thị thành phố.
        </p>

        {/* District Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {districtList.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDistrictId(d.id)}
              className={`px-3.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                selectedDistrictId === d.id
                  ? 'bg-primary-500 text-background-50 font-semibold'
                  : 'bg-background-100 border border-background-200 text-foreground-700 hover:bg-background-200'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

      {/* Weather Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
        {/* Left Dark Card */}
        <div className="rounded-lg bg-primary-950 text-background-50 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <p className="text-background-200 text-sm mb-1">{current.name}, Quảng Trị</p>
            <p className="text-xs text-background-300 mb-6">Cập nhật lúc {current.updateTime}</p>
            <div className="flex items-center gap-4 mb-6">
              <span className="w-16 h-16 flex items-center justify-center rounded-full bg-primary-500">
                <i className="ri-sun-line text-4xl text-background-50" />
              </span>
              <div>
                <p className="font-heading font-bold text-4xl">{current.temp}°</p>
                <p className="text-background-200 text-sm">{current.condition}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-background-100">
            <span className="inline-flex items-center gap-2">
              <i className="ri-drop-line text-secondary-300" /> Độ ẩm {current.humidity}%
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-windy-line text-secondary-300" /> Gió {current.windSpeedKmh} km/h
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="ri-sun-line text-secondary-300" /> UV {current.uvIndex}
            </span>
          </div>
        </div>

        {/* Right Card: 5 Days + Tasks */}
        <div className="lg:col-span-2 rounded-lg bg-background-50 border border-background-200/70 p-5 md:p-7">
          <h3 className="font-heading font-semibold text-lg text-foreground-950 mb-5">
            Dự báo 5 ngày tới
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-7">
            {FIVE_DAY_FORECAST.slice(0, 5).map((f) => (
              <div
                key={f.day}
                className="flex flex-col items-center p-3 rounded-lg bg-background-100 border border-background-200/60 text-center"
              >
                <span className="text-xs font-semibold text-foreground-700 mb-2">{f.day}</span>
                <span className="w-10 h-10 flex items-center justify-center mb-2">
                  <i className="ri-sun-cloudy-line text-2xl text-accent-600" />
                </span>
                <span className="text-sm font-semibold text-foreground-950">{f.tempMax}° / {f.tempMin}°</span>
                <span className="text-[11px] text-foreground-500 mt-1">{f.condition}</span>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-secondary-50 border border-secondary-200/70 p-4 md:p-5">
            <p className="flex items-center gap-2 font-semibold text-secondary-800 text-sm mb-3">
              <i className="ri-task-line" />
              Gợi ý công việc nông nghiệp
            </p>
            <ul className="space-y-2.5">
              {TOP_3_FARMING_TASKS.map((tip) => (
                <li key={tip.title} className="flex items-start gap-3 text-sm text-foreground-700">
                  <i className="ri-shield-cross-line text-secondary-600 text-lg mt-0.5 shrink-0" />
                  <span>{tip.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
