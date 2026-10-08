export interface CropItem {
  id: string
  name: string
  scientificName: string
  category: 'luong_thuc' | 'cong_nghiep' | 'an_qua_rau' | 'duoc_lieu_lam'
  categoryLabel: string
  regions: string[]
  imageUrl: string
  season: string
  soil: string
  soilDesc: string
  yield: string
  summary: string
  plantingTechnique: string[]
  fertilizing: string[]
  watering: string[]
  harvest: string[]
  pests: string[]
}

export const CROPS_DATA: CropItem[] = [
  {
    id: 'lua-huu-co',
    name: 'Lúa hữu cơ Quảng Trị',
    scientificName: 'Oryza sativa L.',
    category: 'luong_thuc',
    categoryLabel: 'Cây lương thực',
    regions: ['Vĩnh Linh', 'Triệu Phong', 'Hải Lăng', 'Gio Linh'],
    imageUrl: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&auto=format&fit=crop&q=80',
    season: 'Vụ Đông Xuân (tháng 12 - tháng 5) và Vụ Hè Thu (tháng 5 - tháng 9)',
    soil: 'Đất phù sa bồi, đất thịt nhẹ pha cát thoát nước tốt',
    soilDesc: 'Độ pH 5.5 - 6.5, tầng canh tác dày trên 20cm, giàu chất hữu cơ.',
    yield: '55 - 65 tạ/ha',
    summary: 'Mô hình lúa hữu cơ liên kết chuỗi giá trị, không phân bón vô cơ, không thuốc hóa học, tạo thương hiệu gạo sạch Quảng Trị nổi tiếng toàn quốc.',
    plantingTechnique: [
      'Chọn giống ST24, ST25 hoặc RVT nguyên chủng, sàng lọc hạt lép lửng qua nước muối 15%.',
      'Xử lý hạt giống bằng nước ấm 54°C (3 sôi 2 lạnh) trong 15 phút để diệt nấm khuẩn.',
      'Mật độ cấy thưa 30-35 khóm/m², mỗi khóm 1-2 dảnh khỏe mạnh.',
      'Làm đất kỹ, san phẳng mặt ruộng giúp kiểm soát cỏ dại tự nhiên bằng mực nước.'
    ],
    fertilizing: [
      'Bón lót: 100% phân chuồng hoai mục (8-10 tấn/ha) + vôi bột cải tạo chua phèn.',
      'Bón thúc đẻ nhánh: Phân hữu cơ vi sinh giàu đạm hữu cơ kết hợp men vi sinh trichoderma.',
      'Bón thúc đòng: Bổ sung kali hữu cơ (tro trấu, dịch chuối ủ men) giúp hạt no tròn, cứng cây.'
    ],
    watering: [
      'Giai đoạn đẻ nhánh: Giữ mực nước nông 2-3cm để kích thích đẻ nhánh hữu hiệu.',
      'Giai đoạn cuối đẻ nhánh: Rút cạn phơi ruộng nứt chân chim 7-10 ngày giúp rễ ăn sâu.',
      'Giai đoạn làm đòng - trổ bông: Giữ nước liên tục 3-5cm để nuôi đòng và nuôi hạt.'
    ],
    harvest: [
      'Thu hoạch khi ruộng lúa chín vàng 85-90% số hạt trên bông.',
      'Cắt vào ngày nắng ráo, phơi trên bạt sạch hoặc sấy lạnh chậm đạt ẩm độ 13-14% để bảo quản.'
    ],
    pests: ['rầy nâu', 'sâu cuốn lá nhỏ', 'bệnh đạo ôn lá', 'bệnh khô vằn']
  },
  {
    id: 'ho-tieu-vinh-linh',
    name: 'Hồ tiêu Vĩnh Linh',
    scientificName: 'Piper nigrum L.',
    category: 'cong_nghiep',
    categoryLabel: 'Cây công nghiệp',
    regions: ['Vĩnh Linh', 'Gio Linh', 'Cam Lộ'],
    imageUrl: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80',
    season: 'Trồng đầu mùa mưa (tháng 9 - 10), thu hoạch tháng 2 - 4 hàng năm',
    soil: 'Đất đỏ bazan, đất thịt pha sét tầng dày, tơi xốp',
    soilDesc: 'Thoát nước cực kỳ tốt, tuyệt đối không đọng úng gốc rễ trong mùa mưa lũ.',
    yield: '2.5 - 3.5 tấn hạt khô/ha',
    summary: 'Hồ tiêu Vĩnh Linh hạt chắc mẩy, vị cay nồng đặc trưng, hàm lượng piperine cao nhất cả nước, đạt chứng nhận Chỉ dẫn địa lý.',
    plantingTechnique: [
      'Trồng trên trụ sống (cây muồng đen, lồng mức) để tạo tiểu khí hậu mát mẻ, giảm bốc hơi.',
      'Đào hố 60x60x60cm trước 1 tháng, xử lý vôi bột và nấm đối kháng Trichoderma.',
      'Đặt 2 hom giống/hố nghiêng 45 độ hướng vào thân trụ, buộc dây giữ hom chắc chắn.'
    ],
    fertilizing: [
      'Bón phân hữu cơ hoai mục 15-20kg/trụ/năm kết hợp vi sinh phân giải lân.',
      'Bón đợt 1 sau thu hoạch (tháng 5): Phân hữu cơ + lân vi sinh giúp phục hồi rễ.',
      'Bón đợt 2 đón hoa (tháng 8-9) và đợt 3 nuôi quả (tháng 11-12) với phân NPK cân đối sinh học.'
    ],
    watering: [
      'Siết nước kiệt 1-2 tháng sau thu hoạch để kích thích phân hóa mầm hoa đồng loạt.',
      'Tưới đẫm khi ra chuỗi hoa, áp dụng hệ thống tưới nhỏ giọt tiết kiệm nước và giữ ẩm rễ.',
      'Mùa mưa: Đào rãnh thoát nước sâu 40-50cm xung quanh vườn chống úng thối rễ.'
    ],
    harvest: [
      'Thu hoạch tiêu đen: Khi chùm quả xuất hiện 1-2 quả chín đỏ.',
      'Thu hoạch tiêu đỏ (tiêu sọ chất lượng cao): Khi trên 70% quả chín đỏ tươi.'
    ],
    pests: ['bệnh chết nhanh (Phytophthora)', 'bệnh chết chậm (Tuyến trùng)', 'rệp sáp gốc', 'tuyến trùng rễ']
  },
  {
    id: 'ca-phe-khe-sanh',
    name: 'Cà phê Arabica Khe Sanh',
    scientificName: 'Coffea arabica L.',
    category: 'cong_nghiep',
    categoryLabel: 'Cây công nghiệp',
    regions: ['Hướng Hóa (Khe Sanh, Hướng Phùng, Hướng Linh)'],
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
    season: 'Ra hoa tháng 2 - 4, thu hoạch rộ tháng 10 - tháng 1 năm sau',
    soil: 'Đất đỏ bazan màu mỡ vùng cao nguyên Hướng Hóa (độ cao 600 - 800m)',
    soilDesc: 'Đất giàu dinh dưỡng khoáng, khí hậu mát mẻ quanh năm, biên độ nhiệt ngày đêm lớn.',
    yield: '12 - 16 tấn quả tươi/ha',
    summary: 'Cà phê Catimor Khe Sanh hương thơm hoa trái nhiệt đới, hậu vị ngọt thanh, thương hiệu cà phê đặc sản Quảng Trị vươn ra thị trường quốc tế.',
    plantingTechnique: [
      'Khoảng cách trồng 2m x 1m hoặc 2.5m x 1.2m, trồng theo đường đồng mức sườn đồi dốc.',
      'Trồng xen cây che bóng (muồng đen, bơ) và đai rừng chắn gió Tây Nam (gió Lào khô nóng).',
      'Đốn tỉa cành vô hiệu, tạo tán hở để ánh sáng phân bố đều, chống ẩm mốc nấm bệnh.'
    ],
    fertilizing: [
      'Tận dụng vỏ trấu cà phê ủ hoai cùng chế phẩm sinh học bón lại cho vườn cây.',
      'Bón thúc phân hữu cơ khoáng cân đối đạm, lân, kali và trung vi lượng Bo, Kẽm.',
      'Phun phân bón lá hữu cơ bổ sung vi lượng Bo giúp chống rụng hoa và đậu trái đồng đều.'
    ],
    watering: [
      'Giai đoạn mùa khô Khe Sanh: Tưới giữ ẩm định kỳ 15-20 ngày/lần.',
      'Giai đoạn trút lá ngủ đông: Giảm nước để phân hóa nụ hoa tốt nhất.'
    ],
    harvest: [
      'Chỉ hái quả chín đỏ 100% bằng tay, không tuốt cành làm tổn thương mắt hoa năm sau.',
      'Sơ chế ướt hoặc sơ chế lên men tự nhiên (Natural/Honey) trong vòng 12 giờ sau hái.'
    ],
    pests: ['sâu đục thân mình trắng', 'mọt đục quả cà phê', 'bệnh rỉ sắt', 'bệnh thán thư quả']
  },
  {
    id: 'cao-su-cam-lo',
    name: 'Cao su Cam Lộ & Gio Linh',
    scientificName: 'Hevea brasiliensis',
    category: 'cong_nghiep',
    categoryLabel: 'Cây công nghiệp',
    regions: ['Cam Lộ', 'Gio Linh', 'Vĩnh Linh', 'Đakrông'],
    imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&auto=format&fit=crop&q=80',
    season: 'Trồng tháng 7 - 9 hàng năm; Mở cạo mủ sau 6-7 năm kiến thiết',
    soil: 'Đất đỏ vàng, đất phiến sét bazan feralit',
    soilDesc: 'Tầng đất dày trên 1m, không ngập úng, mực nước ngầm sâu.',
    yield: '1.4 - 1.8 tấn mủ khô/ha/năm',
    summary: 'Cây cao su là nguồn thu nhập chủ lực cho các hộ nông dân vùng gò đồi Quảng Trị, chịu đựng được mùa khô hạn khắc nghiệt.',
    plantingTechnique: [
      'Chọn giống cao su chịu gió bão tốt như RRIV 106, RRIV 124, PB 260.',
      'Thiết kế đai rừng chắn gió bão miền Trung, trồng hàng cách hàng 6m, cây cách cây 3m.',
      'Trồng cây phủ đất họ đậu (Mucuna, Pueraria) giữ ẩm đất, chống rửa trôi màu mỡ.'
    ],
    fertilizing: [
      'Bón lót phân lân nung chảy và phân hữu cơ vi sinh vào hố trồng.',
      'Thời kỳ khai thác: Bón thúc phân NPK tỷ lệ 2:1:2 kết hợp magiê giúp tăng chất lượng mủ.',
      'Bón định kỳ 2 lần/năm vào đầu mùa mưa (tháng 5) và cuối mùa mưa (tháng 9-10).'
    ],
    watering: [
      'Tận dụng mùa mưa tự nhiên; thiết kế hệ thống mương thoát nước chống ngập úng rễ.',
      'Ngừng cạo mủ vào mùa thay lá (tháng 1 - tháng 3) để cây phục hồi sinh lực.'
    ],
    harvest: [
      'Mở cạo khi chu vi thân đạt >50cm ở độ cao 1m.',
      'Cạo mủ vào sáng sớm (3h - 5h sáng) khi áp suất trương nước của cây cao nhất.'
    ],
    pests: ['bệnh phấn trắng lá', 'bệnh loét sọc miệng cạo', 'bệnh nấm hồng', 'bệnh vàng lá rụng lá rễ']
  },
  {
    id: 'san-nguyen-lieu',
    name: 'Sắn nguyên liệu KM94',
    scientificName: 'Manihot esculenta Crantz',
    category: 'luong_thuc',
    categoryLabel: 'Cây lương thực & chế biến',
    regions: ['Hướng Hóa', 'Đakrông', 'Cam Lộ', 'Gio Linh'],
    imageUrl: 'https://readdy.ai/api/search-image?query=Cassava%20field%20with%20broad%20green%20palmate%20leaves%20growing%20in%20red%20soil%20in%20central%20Vietnam%2C%20sunny%20open%20farm%20landscape%2C%20editorial%20agricultural%20photography%2C%20vibrant%20natural%20colors%2C%20clean%20composition&width=600&height=450&seq=crop-san-01&orientation=landscape',
    season: 'Trồng tháng 1 - 2 hoặc tháng 5 - 6; Thu hoạch sau 9 - 11 tháng',
    soil: 'Đất đồi dốc, đất xám bạc màu, đất cát pha',
    soilDesc: 'Dễ canh tác trên các sườn đồi, chịu hạn cực tốt nhưng cần chống xói mòn.',
    yield: '25 - 32 tấn củ tươi/ha (chữ bột 28-30%)',
    summary: 'Cung cấp nguyên liệu chế biến tinh bột sắn xuất khẩu cho nhà máy Hướng Hóa, cây xóa đói giảm nghèo vùng đồng bào thiểu số.',
    plantingTechnique: [
      'Chọn giống sạch bệnh khảm lá, sử dụng hom bánh tẻ dài 15-20cm, mắt mầm mập.',
      'Trồng hàng đơn 1m x 0.8m hoặc trồng xen cây đậu đen, lạc theo đường đồng mức để giữ đất.',
      'Đặt hom nằm ngang hoặc nghiêng 15-30 độ, lấp đất sâu 4-6cm.'
    ],
    fertilizing: [
      'Bón lót phân chuồng hoai hoặc phân hữu cơ vi sinh vi lượng.',
      'Bón thúc lần 1 (sau 20-25 ngày): Đạm và kali giúp cây đâm chồi phát triển rễ củ.',
      'Bón thúc lần 2 (sau 50-60 ngày): Bón kali clorua giúp tăng hàm lượng tinh bột trong củ.'
    ],
    watering: [
      'Chủ yếu dựa vào nước mưa tự nhiên; làm cỏ xới xáo 2 lần đầu vụ giúp đất thông thoáng.'
    ],
    harvest: [
      'Thu hoạch khi lá chân vàng rụng gần hết, hàm lượng tinh bột đạt đỉnh điểm.',
      'Nhổ củ bằng máy hoặc thủ công, chuyển về nhà máy trong vòng 48 giờ để tránh hư thối.'
    ],
    pests: ['bệnh khảm lá sắn (do bọ phấn trắng truyền)', 'nhện đỏ', 'rệp sáp bột hồng', 'bệnh chổi rồng']
  },
  {
    id: 'duoc-lieu-quang-tri',
    name: 'Cây dược liệu (Chè Vằng & Cà Gai Leo)',
    scientificName: 'Jasminum subtriplinerve Blume / Solanum procumbens',
    category: 'duoc_lieu_lam',
    categoryLabel: 'Dược liệu & Lâm nghiệp',
    regions: ['Cam Lộ', 'Đakrông', 'Vĩnh Linh', 'Gio Linh'],
    imageUrl: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80',
    season: 'Trồng quanh năm khi có mưa; Thu hoạch định kỳ 2-3 tháng/lứa',
    soil: 'Đất gò đồi Cam Lộ, đất sỏi son pha sét nhẹ',
    soilDesc: 'Thoát nước nhanh, ánh nắng dồi dào giúp tích lũy dược tính cao.',
    yield: '8 - 12 tấn cành lá tươi/ha/năm',
    summary: 'Thương hiệu Cao Chè Vằng và Cà Gai Leo Cam Lộ nức tiếng cả nước, chuỗi liên kết OCOP 4 sao đem lại thu nhập bền vững.',
    plantingTechnique: [
      'Nhân giống bằng giâm cành hoặc ươm hạt trong bầu túi xơ dừa.',
      'Lên luống cao 25-30cm, căng bạt phủ nông nghiệp chống cỏ dại và giữ ẩm.',
      'Thiết kế giàn leo thấp cho chè vằng hoặc cọc đỡ giúp thu hái tiện lợi.'
    ],
    fertilizing: [
      'Tuyệt đối sử dụng phân hữu cơ vi sinh và phân trùn quế để đảm bảo tiêu chuẩn dược liệu sạch.',
      'Tưới phân bón sinh học đậu tương ủ lên men sau mỗi đợt cắt cành.'
    ],
    watering: [
      'Tưới phun sương định kỳ hàng ngày vào mùa khô gió Lào.',
      'Giữ ẩm đều mặt luống, không để ngập úng gốc.'
    ],
    harvest: [
      'Thu hoạch cành bánh tẻ vào ngày nắng ráo để phơi hoặc chiết xuất cao dược liệu đạt dược tính tối đa.'
    ],
    pests: ['sâu ăn lá non', 'rệp muội', 'bệnh thối gốc lở cổ rễ']
  },
  {
    id: 'ngo-lai-sinh-khoi',
    name: 'Ngô lai sinh khối',
    scientificName: 'Zea mays L.',
    category: 'luong_thuc',
    categoryLabel: 'Cây lương thực & thức ăn',
    regions: ['Triệu Phong', 'Hải Lăng', 'Cam Lộ'],
    imageUrl: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600&auto=format&fit=crop&q=80',
    season: 'Vụ Đông Xuân và Vụ Hè Thu',
    soil: 'Đất bãi bồi ven sông Thạch Hãn, sông Bến Hải',
    soilDesc: 'Tầng đất dày, giàu phù sa, độ ẩm tự nhiên cao.',
    yield: '40 - 45 tấn thân lá tươi/ha',
    summary: 'Phục vụ chăn nuôi bò sữa, bò thịt chất lượng cao, luân canh cải tạo đất phù sa bãi bồi Quảng Trị.',
    plantingTechnique: [
      'Gieo mật độ 6.5 - 7 vạn cây/ha, khoảng cách hàng 70cm, cây cách cây 20-25cm.',
      'Gieo hạt sâu 3-5cm khi đất đủ độ ẩm.'
    ],
    fertilizing: [
      'Bón lót phân chuồng hoai mục và lân nung chảy.',
      'Bón thúc 2 lần khi ngô 4-5 lá và 8-9 lá bằng đạm và kali.'
    ],
    watering: [
      'Tưới đủ ẩm vào giai đoạn cây con và giai đoạn xoáy nõn trổ cờ.'
    ],
    harvest: [
      'Thu hoạch toàn bộ thân lá bắp khi hạt ngô chín sáp đạt sinh khối cao nhất.'
    ],
    pests: ['sâu keo mùa thu', 'bệnh khô vằn']
  },
  {
    id: 'cay-an-qua-quang-tri',
    name: 'Cây ăn quả (Bơ Booth & Cam Khe Sanh)',
    scientificName: 'Persea americana / Citrus sinensis',
    category: 'an_qua_rau',
    categoryLabel: 'Cây ăn quả',
    regions: ['Hướng Hóa', 'Cam Lộ', 'Vĩnh Linh'],
    imageUrl: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&auto=format&fit=crop&q=80',
    season: 'Ra hoa tháng 1 - 3, thu hoạch tháng 8 - 11',
    soil: 'Đất đỏ bazan đồi dốc thoát nước tốt',
    soilDesc: 'Tầng canh tác dày, độ pH 5.0 - 6.0.',
    yield: '15 - 20 tấn/ha',
    summary: 'Trái ngọt vùng đất đỏ Hướng Hóa và Cam Lộ, đạt tiêu chuẩn VietGAP cung ứng siêu thị và xuất khẩu.',
    plantingTechnique: [
      'Trồng cây ghép chất lượng cao, hố đào 80x80x80cm xử lý vôi bột trước 1 tháng.',
      'Trồng chắn gió xung quanh vườn bằng cây muồng đen hoặc keo tai tượng.'
    ],
    fertilizing: [
      'Bón phân hữu cơ vi sinh 20-30kg/cây/năm, bổ sung trung vi lượng Bo, Kẽm.'
    ],
    watering: [
      'Tưới tiết kiệm nhỏ giọt gốc, giữ cỏ phủ gốc chống bốc hơi nước mùa khô.'
    ],
    harvest: [
      'Thu hoạch khi quả đạt độ già chuyển màu vỏ tự nhiên.'
    ],
    pests: ['ruồi đục quả', 'sâu vẽ bùa', 'bệnh nứt thân xì mủ']
  }
]
