export interface DailyForecast {
  day: string
  date: string
  tempMax: number
  tempMin: number
  condition: string
  rainProbability: number
  icon: string
  windSpeed: number
}

export interface DistrictWeather {
  id: string
  name: string
  type: 'dong_bang' | 'mien_nui' | 'ven_bien_dao'
  temp: number
  feelsLike: number
  condition: string
  humidity: number
  wind: string
  windSpeedKmh: number
  rainfallMm: number
  uvIndex: number
  airQuality: string
  updateTime: string
  alerts: string[]
  advisories: {
    recommended: string[]
    avoid: string[]
    urgentAlert?: string
  }
}

export const DISTRICTS_WEATHER: Record<string, DistrictWeather> = {
  'dong-ha': {
    id: 'dong-ha',
    name: 'TP Đông Hà',
    type: 'dong_bang',
    temp: 29,
    feelsLike: 32,
    condition: 'Trời nắng ráo, mây thưa',
    humidity: 74,
    wind: 'Gió Đông Nam 12 km/h',
    windSpeedKmh: 12,
    rainfallMm: 0,
    uvIndex: 7,
    airQuality: 'Tốt (AQI 38)',
    updateTime: '08:00 sáng nay',
    alerts: ['Nắng ráo thuận lợi làm đất và phơi nông sản', 'Chiều tối có khả năng dông nhiệt cục bộ nhẹ'],
    advisories: {
      recommended: [
        'Bón thúc phân đợt 1 cho lúa và cây màu vào buổi sáng sớm khi trời mát dịu.',
        'Tranh thủ thu hoạch nông sản đã đến kỳ chín và phơi sấy ngay trên sân bạt sạch.',
        'Bật hệ thống tưới nhỏ giọt định kỳ cho các vườn hồ tiêu và cây ăn quả.'
      ],
      avoid: [
        'Tránh bón đạm urê vào giữa trưa nắng gắt gây bốc hơi đạm và cháy lá cây con.',
        'Không phun thuốc sinh học khi trời nắng chói chang làm giảm hoạt lực vi sinh.'
      ]
    }
  },
  'huong-hoa': {
    id: 'huong-hoa',
    name: 'Huyện Hướng Hóa (Khe Sanh)',
    type: 'mien_nui',
    temp: 23,
    feelsLike: 23,
    condition: 'Mát mẻ, sương mù nhẹ buổi sớm',
    humidity: 86,
    wind: 'Gió Tây Nam 9 km/h',
    windSpeedKmh: 9,
    rainfallMm: 2.5,
    uvIndex: 5,
    airQuality: 'Trong lành (AQI 22)',
    updateTime: '08:00 sáng nay',
    alerts: ['Sương mù ẩm buổi sớm tạo điều kiện cho nấm rỉ sắt cà phê phát sinh'],
    advisories: {
      recommended: [
        'Tiến hành rong tỉa cành cây che bóng trong vườn cà phê để đón ánh sáng xua tan ẩm độ.',
        'Kiểm tra định kỳ các vườn sắn đồi phát hiện sớm bọ phấn trắng truyền bệnh khảm lá.',
        'Tưới rễ phân hữu cơ vi sinh giữ ấm cổ rễ cho cây ăn quả ôn đới.'
      ],
      avoid: [
        'Tránh để đọng nước ẩm kéo dài dưới gốc cà phê sau các đợt sương ẩm mù đặc.'
      ]
    }
  },
  'vinh-linh': {
    id: 'vinh-linh',
    name: 'Huyện Vĩnh Linh',
    type: 'dong_bang',
    temp: 28,
    feelsLike: 31,
    condition: 'Nắng nhẹ, gió biển nhẹ',
    humidity: 78,
    wind: 'Gió Đông Đông Nam 14 km/h',
    windSpeedKmh: 14,
    rainfallMm: 0,
    uvIndex: 6,
    airQuality: 'Tốt (AQI 32)',
    updateTime: '08:00 sáng nay',
    alerts: ['Độ ẩm đất vườn tiêu đang ở mức tối ưu 75%'],
    advisories: {
      recommended: [
        'Bổ sung nấm đối kháng Trichoderma quanh vùng rễ tiêu Vĩnh Linh để ngừa nấm chết nhanh.',
        'Dẫn nước vào chân ruộng lúa hữu cơ giữ mực nước 3cm kiểm soát cỏ tự nhiên.',
        'Thăm bẫy đèn kiểm tra lứa rầy nâu trưởng thành vào đèn.'
      ],
      avoid: [
        'Không đào bới làm đứt rễ hồ tiêu đang trong thời kỳ dưỡng hoa trái non.'
      ]
    }
  },
  'cam-lo': {
    id: 'cam-lo',
    name: 'Huyện Cam Lộ',
    type: 'dong_bang',
    temp: 30,
    feelsLike: 33,
    condition: 'Nắng ấm, khô ráo',
    humidity: 70,
    wind: 'Gió Nam 11 km/h',
    windSpeedKmh: 11,
    rainfallMm: 0,
    uvIndex: 8,
    airQuality: 'Tốt (AQI 42)',
    updateTime: '08:00 sáng nay',
    alerts: ['Đất gò đồi thoát ẩm nhanh, cần chú ý độ ẩm gốc cây dược liệu'],
    advisories: {
      recommended: [
        'Tưới ẩm phun mưa cho các luống chè vằng và cà gai leo lúc sáng sớm.',
        'Kiểm tra vườn cao su chuẩn bị cạo mủ, vệ sinh máng cạo và chén hứng mủ sạch sẽ.'
      ],
      avoid: [
        'Không cạo mủ cao su khi mặt thân còn đọng ướt sương đêm tránh bệnh loét sọc miệng cạo.'
      ]
    }
  },
  'gio-linh': {
    id: 'gio-linh',
    name: 'Huyện Gio Linh',
    type: 'dong_bang',
    temp: 28,
    feelsLike: 31,
    condition: 'Nắng ráo, nhiều mây',
    humidity: 76,
    wind: 'Gió Đông Nam 13 km/h',
    windSpeedKmh: 13,
    rainfallMm: 0,
    uvIndex: 7,
    airQuality: 'Tốt (AQI 35)',
    updateTime: '08:00 sáng nay',
    alerts: ['Thuận lợi cho chăm sóc cây cao su và cây hồ tiêu vùng đỏ'],
    advisories: {
      recommended: [
        'Xới xáo nhẹ mặt đất gốc tiêu và bón phân chuồng hoai mục đã ủ men Trichoderma.',
        'Điều tiết nước hệ thống mương máng vùng trũng Gio Mỹ, Gio Mai.'
      ],
      avoid: [
        'Tránh lạm dụng phân bón lá hóa học có hàm lượng đạm cao.'
      ]
    }
  },
  'trieu-phong': {
    id: 'trieu-phong',
    name: 'Huyện Triệu Phong',
    type: 'dong_bang',
    temp: 29,
    feelsLike: 32,
    condition: 'Nắng ấm, gió nhẹ',
    humidity: 75,
    wind: 'Gió Đông Nam 10 km/h',
    windSpeedKmh: 10,
    rainfallMm: 0,
    uvIndex: 7,
    airQuality: 'Tốt (AQI 33)',
    updateTime: '08:00 sáng nay',
    alerts: ['Vùng rau an toàn Triệu Phong sinh trưởng thuận lợi'],
    advisories: {
      recommended: [
        'Che lưới giảm nắng cho vườn ươm cây giống rau màu xuất ruộng.',
        'Tưới rãnh thấm cho các dải ruộng lúa giống mới.'
      ],
      avoid: [
        'Không phun thuốc bảo vệ thực vật sát ngày thu hoạch rau củ.'
      ]
    }
  },
  'hai-lang': {
    id: 'hai-lang',
    name: 'Huyện Hải Lăng',
    type: 'dong_bang',
    temp: 29,
    feelsLike: 33,
    condition: 'Nắng đẹp, mây rải rác',
    humidity: 73,
    wind: 'Gió Đông Nam 11 km/h',
    windSpeedKmh: 11,
    rainfallMm: 0,
    uvIndex: 7,
    airQuality: 'Tốt (AQI 30)',
    updateTime: '08:00 sáng nay',
    alerts: ['Vựa lúa Hải Lăng đang giai đoạn đẻ nhánh rộ'],
    advisories: {
      recommended: [
        'Bón đón đòng đúng thời điểm lúa thắt eo lá công.',
        'Duy trì mực nước nông 2-3cm điều hòa nhiệt độ gốc lúa.'
      ],
      avoid: [
        'Tránh để ruộng cạn nước nứt nẻ trong giai đoạn phân hóa mầm hoa.'
      ]
    }
  },
  'dakrong': {
    id: 'dakrong',
    name: 'Huyện Đakrông',
    type: 'mien_nui',
    temp: 25,
    feelsLike: 26,
    condition: 'Trời nhiều mây, gió thoảng',
    humidity: 82,
    wind: 'Gió Nam 8 km/h',
    windSpeedKmh: 8,
    rainfallMm: 1.0,
    uvIndex: 6,
    airQuality: 'Rất tốt (AQI 18)',
    updateTime: '08:00 sáng nay',
    alerts: ['Cần chú ý che phủ đất dốc chống xói mòn nương sắn và keo'],
    advisories: {
      recommended: [
        'Trồng cỏ voi và cây họ đậu xen dải bảo vệ bờ taluy nương rẫy.',
        'Kiểm tra diện tích rừng trồng keo lai và phát dọn thực bì chống cháy rừng mùa khô.'
      ],
      avoid: [
        'Nghiêm cấm đốt nương rẫy vào những ngày hanh khô gió mạnh.'
      ]
    }
  },
  'con-co': {
    id: 'con-co',
    name: 'Huyện đảo Cồn Cỏ',
    type: 'ven_bien_dao',
    temp: 27,
    feelsLike: 29,
    condition: 'Gió biển trong lành, nắng dịu',
    humidity: 80,
    wind: 'Gió Đông Đông Nam 18 km/h',
    windSpeedKmh: 18,
    rainfallMm: 0,
    uvIndex: 8,
    airQuality: 'Tuyệt vời (AQI 12)',
    updateTime: '08:00 sáng nay',
    alerts: ['Gió biển cấp 3-4, biển êm, thuận lợi canh tác rau xanh nhà lưới đảo'],
    advisories: {
      recommended: [
        'Chăm sóc hệ thống trồng rau xanh trong nhà màng chắn gió mặn trên đảo.',
        'Tích trữ nước mưa phục vụ tưới tiêu cây trồng những tháng cao điểm.'
      ],
      avoid: [
        'Tránh mở toang rèm chắn gió mặn khi có gió chướng hướng biển.'
      ]
    }
  }
}

export const FIVE_DAY_FORECAST: DailyForecast[] = [
  { day: 'Hôm nay', date: 'T5, 08/10', tempMax: 31, tempMin: 24, condition: 'Nắng ráo, mây thưa', rainProbability: 10, icon: 'sun', windSpeed: 12 },
  { day: 'Ngày mai', date: 'T6, 09/10', tempMax: 32, tempMin: 25, condition: 'Nắng ấm cả ngày', rainProbability: 15, icon: 'sun', windSpeed: 14 },
  { day: 'Thứ Bảy', date: 'T7, 10/10', tempMax: 30, tempMin: 24, condition: 'Nhiều mây, dịu mát', rainProbability: 25, icon: 'cloud', windSpeed: 11 },
  { day: 'Chủ Nhật', date: 'CN, 11/10', tempMax: 29, tempMin: 23, condition: 'Có mưa rào rải rác chiều tối', rainProbability: 60, icon: 'rain', windSpeed: 16 },
  { day: 'Thứ Hai', date: 'T2, 12/10', tempMax: 28, tempMin: 23, condition: 'Mưa rào ngắt quãng', rainProbability: 70, icon: 'rain', windSpeed: 18 },
  { day: 'Thứ Ba', date: 'T3, 13/10', tempMax: 29, tempMin: 24, condition: 'Trời hửng nắng sau mưa', rainProbability: 30, icon: 'cloud-sun', windSpeed: 12 },
  { day: 'Thứ Tư', date: 'T4, 14/10', tempMax: 30, tempMin: 24, condition: 'Nắng ráo trở lại', rainProbability: 20, icon: 'sun', windSpeed: 10 },
]

export const TOP_3_FARMING_TASKS = [
  {
    title: 'Bón phân thúc đợt 1 khi trời râm mát',
    desc: 'Tranh thủ buổi sáng nắng dịu để bón thúc cân đối phân NPK và hữu cơ sinh học, tránh bốc thoát dinh dưỡng.',
    tag: 'Khuyến nghị ưu tiên'
  },
  {
    title: 'Che chắn giữ ẩm hồ tiêu khi gió khô',
    desc: 'Đảm bảo tủ gốc cây tiêu bằng rơm rạ hoặc xác bã thực vật dày 5-10cm, kích hoạt tưới nhỏ giọt tiết kiệm.',
    tag: 'Chống hạn gò đồi'
  },
  {
    title: 'Hoãn phun thuốc BVTV nếu dự báo mưa dông',
    desc: 'Ngày Chủ Nhật và Thứ Hai tới có xác suất mưa 60-70%, tạm hoãn phun thuốc phòng trừ để tránh bị rửa trôi lãng phí.',
    tag: 'Tiết kiệm chi phí'
  }
]
