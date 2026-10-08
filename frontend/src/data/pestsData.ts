export interface PestItem {
  id: string
  name: string
  scientificName: string
  cropTarget: string
  cropId: string
  symptomKeys: ('vang_la' | 'dom_nau' | 'heo_ru' | 'thoi_re' | 'sau_an_la' | 'qua_san' | 'duc_than')[]
  symptoms: string[]
  severity: 'cao' | 'trung_binh' | 'nguy_hiem'
  damageDesc: string
  bioRemedies: string[]
  culturalControl: string[]
  chemicalCaution: string
  suggestedPrompt: string
  imageUrl: string
}

export const PEST_SYMPTOMS_MAP = [
  { key: 'vang_la', label: 'Vàng lá' },
  { key: 'dom_nau', label: 'Đốm nâu / thán thư' },
  { key: 'heo_ru', label: 'Héo rũ / chết nhanh' },
  { key: 'thoi_re', label: 'Thối rễ / lở cổ rễ' },
  { key: 'sau_an_la', label: 'Sâu ăn lá / cuốn lá' },
  { key: 'qua_san', label: 'Quả sần / Khảm lá' },
  { key: 'duc_than', label: 'Đục thân / đục cành' },
] as const

export const PESTS_DATA: PestItem[] = [
  {
    id: 'ray-nau-hai-lua',
    name: 'Rầy nâu hại lúa',
    scientificName: 'Nilaparvata lugens Stal',
    cropTarget: 'Lúa hữu cơ & lúa lai',
    cropId: 'lua-huu-co',
    symptomKeys: ['vang_la', 'heo_ru'],
    symptoms: [
      'Gốc lúa xuất hiện các đám rầy mật độ dày, chích hút nhựa làm khô gốc.',
      'Lá lúa ngả sang màu vàng cam từ chóp lá lan dần vào phiến lá.',
      'Cả khóm lúa héo rụi khô cháy, tạo thành các vệt tròn "cháy rầy" loang lổ trên đồng.',
      'Môi giới truyền virus gây bệnh vàng lùn và lùn xoắn lá cực kỳ nguy hiểm.'
    ],
    severity: 'nguy_hiem',
    damageDesc: 'Rầy nâu chích hút nhựa làm cây lúa suy kiệt, dẫn đến hiện tượng cháy rầy từng đám và lan rộng toàn ruộng chỉ sau vài ngày thời tiết nồm ẩm.',
    bioRemedies: [
      'Bảo vệ thiên địch tự nhiên: bọ xít nước, nhện ăn thịt, bọ rùa đỏ, nấm ký sinh Metarhizium anisopliae (nấm xanh).',
      'Phun chế phẩm sinh học Nấm xanh (Metarhizium) hoặc Nấm trắng (Beauveria bassiana) khi rầy tuổi 1-2 mới nở.',
      'Dùng dịch chiết gừng tỏi ớt xua đuổi rầy nếu diện tích nhỏ.'
    ],
    culturalControl: [
      'Gieo cấy đúng lịch thời vụ tập trung né rầy của ngành Nông nghiệp tỉnh Quảng Trị.',
      'Cấy mật độ vừa phải, bón phân cân đối, tuyệt đối không bón thừa đạm làm lá xanh tốt béo ngậy thu hút rầy.',
      'Điều tiết nước: Giữ mực nước ruộng 3-5cm để che chắn gốc hoặc tháo nước ngập gốc ngắn ngày làm ung trứng rầy.'
    ],
    chemicalCaution: 'Nếu mật độ vượt ngưỡng 3.000 con/m²: Chỉ dùng hoạt chất được phép (Pymetrozine, Buprofezin), TUYỆT ĐỐI KHÔNG dùng hóa chất cấm như Chlorpyrifos, Paraquat.',
    suggestedPrompt: 'Ruộng lúa của tôi bị rầy nâu nhiều ở gốc lá vàng úa, cách dùng nấm xanh sinh học xử lý thế nào?',
    imageUrl: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'chet-nhanh-ho-tieu',
    name: 'Bệnh chết nhanh hồ tiêu (Phytophthora)',
    scientificName: 'Phytophthora capsici Leonian',
    cropTarget: 'Hồ tiêu Vĩnh Linh',
    cropId: 'ho-tieu-vinh-linh',
    symptomKeys: ['vang_la', 'heo_ru', 'thoi_re'],
    symptoms: [
      'Lá tiêu héo rũ đột ngột nhưng vẫn giữ nguyên màu xanh nhạt rồi chuyển thâm đen rụng hàng loạt.',
      'Cổ rễ ngầm dưới mặt đất bị thối đen nhũn, vỏ rễ bong tróc bốc mùi thối chua.',
      'Cây chết lụi toàn bộ từ gốc lên ngọn chỉ trong 7 - 15 ngày sau đợt mưa lớn ngập úng.'
    ],
    severity: 'nguy_hiem',
    damageDesc: 'Bệnh do nấm Phytophthora phát triển mạnh trong mùa mưa lũ Quảng Trị, lây lan theo dòng nước ngầm giết chết trụ tiêu nhanh chóng.',
    bioRemedies: [
      'Tưới phòng ngừa định kỳ bằng nấm đối kháng Trichoderma viride / harzianum kết hợp xạ khuẩn Streptomyces.',
      'Sử dụng phân chuồng ủ hoai mục cùng bã neem bánh dầu để ức chế tuyến trùng và nấm đất.',
      'Tưới gốc bằng nano đồng sinh học kích kháng hệ miễn dịch của cây tiêu.'
    ],
    culturalControl: [
      'Xẻ rãnh thoát nước sâu giữa các hàng tiêu (40-50cm), đảm bảo không bị ứ đọng nước mưa quanh gốc quá 2 giờ.',
      'Rong tỉa cành cây trụ sống vào đầu mùa mưa để vườn thông thoáng, đón ánh nắng mặt trời chiếu xuống gốc tiêu.',
      'Cây bị bệnh nặng phải nhổ bỏ đào cả bầu đất đưa ra xa tiêu hủy bằng cách rải vôi đốt xác.'
    ],
    chemicalCaution: 'Trong trường hợp dịch bùng phát đầu vụ: Dùng Fosetyl-Aluminium hoặc Metalaxyl gốc hữu cơ tưới bao vây vùng đệm, không đổ chất diệt cỏ gốc cấm gây chết đất.',
    suggestedPrompt: 'Trụ tiêu ở Vĩnh Linh bị héo lá rụng đột ngột thối cổ rễ, làm sao để chặn lây lan cho cả vườn?',
    imageUrl: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'than-thu-ca-phe',
    name: 'Bệnh thán thư cà phê',
    scientificName: 'Colletotrichum gloeosporioides',
    cropTarget: 'Cà phê Arabica Khe Sanh',
    cropId: 'ca-phe-khe-sanh',
    symptomKeys: ['dom_nau', 'qua_san'],
    symptoms: [
      'Trên lá xuất hiện các đốm tròn màu nâu đậm có vòng tròn đồng tâm đặc trưng.',
      'Cành bị khô đen từ đầu cành giật lùi vào trong, rụng hết lá trơ cành.',
      'Quả bị vết đốm lõm màu nâu đen, vỏ quả sần sùi chai sượng làm rụng quả non hoặc lép hạt.'
    ],
    severity: 'cao',
    damageDesc: 'Nấm gây hại nghiêm trọng vào thời kỳ nuôi quả và đầu mùa mưa gió lạnh tại Khe Sanh, làm giảm 30-50% sản lượng cà phê nhân.',
    bioRemedies: [
      'Phun dịch nấm đối kháng Bacillus subtilis hoặc tinh dầu tràm quế kháng khuẩn.',
      'Tăng cường phân bón hữu cơ giàu Kali và Silic giúp thành tế bào vỏ quả cứng cáp chống xâm nhiễm.'
    ],
    culturalControl: [
      'Cắt tỉa tạo tán thông thoáng sau mỗi vụ thu hoạch, tiêu hủy triệt để cành lá bệnh rơi rụng.',
      'Trồng đai cây chắn gió rừng để hạn chế gió lạnh thổi làm rách biểu bì lá cà phê.',
      'Tránh hái quả bạo lực làm trầy xước mắt cành tạo vết thương hở cho nấm xâm nhập.'
    ],
    chemicalCaution: 'Phun phòng khi quả non mới kết: Hoạt chất gốc đồng sinh học (Booc-đô 1%), Azoxystrobin liều lượng chuẩn, tuân thủ thời gian cách ly 21 ngày.',
    suggestedPrompt: 'Cây cà phê Khe Sanh bị đốm đen thán thư trên quả non và cành bị khô giật, cách phòng trừ hữu cơ ra sao?',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'kham-la-san',
    name: 'Bệnh khảm lá sắn',
    scientificName: 'Sri Lankan cassava mosaic virus (SLCMV)',
    cropTarget: 'Sắn nguyên liệu KM94',
    cropId: 'san-nguyen-lieu',
    symptomKeys: ['vang_la', 'qua_san'],
    symptoms: [
      'Lá sắn non bị loang lổ xen kẽ các vệt xanh nhạt và vàng sáng (khảm).',
      'Phiến lá biến dạng quăn queo, nhăn nheo, thu hẹp diện tích quang hợp.',
      'Cây còi cọc lùn hẳn so với cây thường, củ sắn nhỏ hoặc không hình thành củ bột.'
    ],
    severity: 'nguy_hiem',
    damageDesc: 'Do virus SLCMV lây truyền qua bọ phấn trắng (Bemisia tabaci) và qua hom giống bệnh, có thể làm giảm 70-100% năng suất củ sắn nếu nhiễm sớm.',
    bioRemedies: [
      'Đặt bẫy dính màu vàng trên ruộng để bắt bọ phấn trắng trưởng thành.',
      'Phun chế phẩm sinh học diệt trừ bọ phấn bằng dầu khoáng nông nghiệp hoặc nấm ký sinh sâu hại.'
    ],
    culturalControl: [
      'Tuyệt đối không dùng hom sắn lấy từ các vùng đã công bố dịch khảm lá sắn.',
      'Chuyển đổi sang giống sắn kháng bệnh được cấp phép như HN1, HN3, HN5 theo hướng dẫn khuyến nông tỉnh.',
      'Thường xuyên kiểm tra đồng ruộng, phát hiện cây chớm nhiễm phải nhổ bỏ chôn sâu tiêu hủy ngay.'
    ],
    chemicalCaution: 'Không có thuốc hóa học trị virus. Chỉ được xử lý bọ phấn trắng bằng thuốc sinh học hoặc bẫy bả.',
    suggestedPrompt: 'Ruộng sắn Hướng Hóa bị xoăn lá vàng khảm, làm thế nào để ngăn bọ phấn trắng lây sang ruộng bên?',
    imageUrl: 'https://readdy.ai/api/search-image?query=Cassava%20field%20with%20broad%20green%20palmate%20leaves%20growing%20in%20red%20soil%20in%20central%20Vietnam%2C%20sunny%20open%20farm%20landscape%2C%20editorial%20agricultural%20photography%2C%20vibrant%20natural%20colors%2C%20clean%20composition&width=600&height=450&seq=crop-san-01&orientation=landscape'
  },
  {
    id: 'phan-trang-cao-su',
    name: 'Bệnh phấn trắng cao su',
    scientificName: 'Oidium heveae Steinm',
    cropTarget: 'Cao su Cam Lộ',
    cropId: 'cao-su-cam-lo',
    symptomKeys: ['vang_la', 'dom_nau'],
    symptoms: [
      'Lá non mới ra trong mùa thay lá phủ một lớp bột mịn màu trắng như phấn ở cả hai mặt lá.',
      'Lá biến dạng cong queo, héo rũ chuyển sang nâu đen rồi rụng trơ cành non.',
      'Cây phải ra lá non nhiều lần dẫn đến kiệt sức, giảm sản lượng mủ tới 30-40%.'
    ],
    severity: 'cao',
    damageDesc: 'Bệnh phát triển mạnh vào mùa rụng lá và ra lá mới (tháng 1 đến tháng 3) khi gặp thời tiết lạnh có sương mù ẩm ướt ở vùng gò đồi Quảng Trị.',
    bioRemedies: [
      'Bón thúc phân Kali và Lân vi sinh kích thích lá thuần thục sớm, vượt qua giai đoạn mẫn cảm.',
      'Phun bột lưu huỳnh sinh học dạng xông khói vào sáng sớm khi gió êm để bám đều mặt tán lá.'
    ],
    culturalControl: [
      'Trồng dòng vô tính cao su kháng hoặc né bệnh phấn trắng.',
      'Tỉa cành tạo tán vườn thông thoáng, tránh để sương ẩm đọng lâu trên lá non.'
    ],
    chemicalCaution: 'Phun Hexaconazole hoặc lưu huỳnh vi hạt phòng khi tán lá mới nhú 10%, tuân thủ an toàn bảo hộ lao động cho công nhân.',
    suggestedPrompt: 'Cây cao su Cam Lộ vào mùa thay lá bị bột trắng bám phủ rụng trụi lá non, xử lý cách nào hiệu quả?',
    imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'sau-duc-than-lua',
    name: 'Sâu đục thân lúa bướm hai chấm',
    scientificName: 'Scirpophaga incertulas Walker',
    cropTarget: 'Lúa hữu cơ Quảng Trị',
    cropId: 'lua-huu-co',
    symptomKeys: ['duc_than', 'heo_ru'],
    symptoms: [
      'Giai đoạn đẻ nhánh: Sâu non đục vào bẹ thân cắn đứt mạch dẫn làm nõn lúa bị héo khô (dảnh héo).',
      'Giai đoạn trổ bông: Sâu cắn đứt cuống bông làm bông lúa trổ ra bạc trắng xơ xác không có hạt (bông bạc).',
      'Trên thân cây rải rác có lỗ đục nhỏ đùn phân sâu màu nâu nhạt ra ngoài.'
    ],
    severity: 'cao',
    damageDesc: 'Làm giảm trực tiếp số bông hữu hiệu và tỷ lệ chắc hạt của ruộng lúa, nguy cơ mất mùa nặng nếu xuất hiện lúc lúa ôm đòng trổ.',
    bioRemedies: [
      'Thả ong ký sinh mắt đỏ (Trichogramma) tiêu diệt ổ trứng sâu đục thân.',
      'Sử dụng bẫy đèn vào ban đêm đón đầu bắt bướm sâu đục thân trước khi chúng kịp đẻ trứng.',
      'Phun chế phẩm sinh học vi khuẩn BT (Bacillus thuringiensis) diệt sâu non mới nở.'
    ],
    culturalControl: [
      'Cày lật gốc rạ phơi ruộng ngay sau khi thu hoạch vụ trước để diệt nhộng ẩn nấp.',
      'Cắt sát gốc rạ khi thu hoạch lúa để loại bỏ nơi trú ẩn của sâu qua đông.'
    ],
    chemicalCaution: 'Tránh dùng thuốc kích thích sâu bộc phát mạnh hơn. Ưu tiên biện pháp bẫy đèn và chế phẩm sinh học vi sinh BT an toàn.',
    suggestedPrompt: 'Ruộng lúa trổ bông bị bạc trắng do sâu đục thân cắn rỗng cuống, làm sao xử lý dứt điểm cho vụ tới?',
    imageUrl: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&auto=format&fit=crop&q=80'
  }
]
