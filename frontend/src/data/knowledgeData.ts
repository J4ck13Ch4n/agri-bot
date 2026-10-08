export interface ArticleItem {
  id: string
  title: string
  categoryId: string
  categoryName: string
  readTime: string
  targetCrops: string[]
  authorOrSource: string
  summary: string
  contentSteps: {
    heading: string
    body: string
  }[]
  keyTakeaways: string[]
}

export const KNOWLEDGE_CATEGORIES = [
  { id: 'all', label: 'Tất cả chuyên đề' },
  { id: 'ky_thuat_trong', label: 'Kỹ thuật trồng' },
  { id: 'cham_soc_phan_bon', label: 'Kỹ thuật chăm sóc' },
  { id: 'thu_hoach_so_che', label: 'Thu hoạch & Sơ chế' },
  { id: 'bao_quan_che_bien', label: 'Bảo quản nông sản' },
  { id: 'phong_tru_sau_benh', label: 'Phòng trừ sâu bệnh' },
  { id: 'canh_tac_ben_vung', label: 'Canh tác bền vững' },
] as const

export const KNOWLEDGE_ARTICLES: ArticleItem[] = [
  {
    id: 'quy-trinh-ngam-u-lua-dong-xuan',
    title: 'Quy trình ngâm ủ mạ lúa vụ Đông Xuân thích ứng rét đậm Quảng Trị',
    categoryId: 'ky_thuat_trong',
    categoryName: 'Kỹ thuật trồng',
    readTime: '4 phút đọc',
    targetCrops: ['Lúa hữu cơ', 'Lúa thuần ST25', 'Lúa RVT'],
    authorOrSource: 'Trung tâm Khuyến nông tỉnh Quảng Trị',
    summary: 'Hướng dẫn chi tiết kỹ thuật ngâm ủ hạt giống và che phủ nilon chống rét cho mạ lúa non vụ Đông Xuân, đảm bảo tỷ lệ nảy mầm trên 95%.',
    contentSteps: [
      {
        heading: 'Bước 1: Làm sạch và phân loại hạt giống',
        body: 'Pha nước muối nồng độ 15% (khoảng 1.5kg muối ăn hòa tan trong 10 lít nước). Đổ hạt giống vào khuấy đều, vớt bỏ toàn bộ hạt lửng, hạt lép và hạt cỏ dại nổi lên trên. Sau đó đãi sạch muối bằng nước lã 3 lần.'
      },
      {
        heading: 'Bước 2: Xử lý nước ấm diệt nấm khuẩn',
        body: 'Ngâm hạt giống trong nước ấm 54°C (pha theo tỷ lệ 3 bát nước sôi + 2 bát nước lạnh) trong thời gian 15 phút để tiêu diệt mầm mống nấm bệnh đạo ôn và vi khuẩn bám trên vỏ trấu.'
      },
      {
        heading: 'Bước 3: Ngâm nước và thay nước định kỳ',
        body: 'Ngâm hạt giống lúa thuần từ 48 - 54 giờ tùy thời tiết rét đậm. Cứ 6-8 giờ thay nước một lần và đãi sạch chua để hạt thở tốt, không bị thối mầm.'
      },
      {
        heading: 'Bước 4: Ủ ấm và che phủ nilon',
        body: 'Rửa sạch nhớt, để ráo nước, bọc vào bao tải gai hoặc rơm rạ sạch. Khi gặp đợt gió mùa đông bắc rét đậm, cần ủ ấm bằng tro trấu hoai hoặc bọc túi nilon giữ nhiệt 30-32°C. Khi mầm nhú dài bằng 1/3 hạt thóc thì đem gieo ngay.'
      }
    ],
    keyTakeaways: [
      'Xử lý nước ấm 3 sôi 2 lạnh diệt trừ nấm bệnh ban đầu.',
      'Rửa chua định kỳ tránh hạt bị men chua làm thối mầm.',
      'Luôn chuẩn bị nilon trắng che phủ luống mạ khi nhiệt độ ngoài trời xuống dưới 15°C.'
    ]
  },
  {
    id: 'ky-thuat-bon-phan-can-doi-ho-tieu',
    title: 'Bón phân cân đối NPK & vi sinh cho hồ tiêu Vĩnh Linh đạt chuẩn xuất khẩu',
    categoryId: 'cham_soc_phan_bon',
    categoryName: 'Kỹ thuật chăm sóc',
    readTime: '5 phút đọc',
    targetCrops: ['Hồ tiêu Vĩnh Linh'],
    authorOrSource: 'Viện Khoa học Kỹ thuật Nông Lâm nghiệp miền Trung',
    summary: 'Giải pháp bón phân theo 3 thời kỳ vàng kết hợp phân chuồng hoai mục giúp trụ tiêu xanh bền vững, chống rụng hoa chuỗi và tăng kích cỡ hạt.',
    contentSteps: [
      {
        heading: 'Thời kỳ 1: Phục hồi sau thu hoạch (Tháng 4 - 5)',
        body: 'Bón 15-20kg phân chuồng hoai mục đã ủ nấm Trichoderma + 0.5kg lân nung chảy trên mỗi trụ. Bón theo đường rãnh vành khăn quanh mép tán lá, tránh bón sát gốc làm tổn thương cổ rễ tiêu.'
      },
      {
        heading: 'Thời kỳ 2: Đón hoa và đậu quả non (Tháng 7 - 8)',
        body: 'Bón phân NPK chuyên dùng cho hồ tiêu tỷ lệ 16-16-8 kết hợp phun bổ sung vi lượng Bo và Kẽm dạng hữu cơ để tăng sức sống hạt phấn, chống rụng gié hoa.'
      },
      {
        heading: 'Thời kỳ 3: Nuôi quả chắc hạt (Tháng 10 - 11)',
        body: 'Tăng cường bón Kali hữu cơ (từ tro trấu hoặc dịch chuối ủ men) giúp hạt tiêu no tròn, vỏ bóng bẩy và tăng hàm lượng tinh dầu piperine đặc sản Vĩnh Linh.'
      }
    ],
    keyTakeaways: [
      'Không dùng phân hóa học giàu đạm vào cuối mùa mưa vì dễ kích thích nấm Phytophthora phát triển.',
      'Luôn ủ hoai mục phân hữu cơ ít nhất 45 ngày trước khi bón ra vườn tiêu.'
    ]
  },
  {
    id: 'thu-hoach-so-che-ca-phe-dac-san-khe-sanh',
    title: 'Thu hoạch và sơ chế ướt cà phê Arabica Khe Sanh nâng tầm giá trị OCOP',
    categoryId: 'thu_hoach_so_che',
    categoryName: 'Thu hoạch & Sơ chế',
    readTime: '6 phút đọc',
    targetCrops: ['Cà phê Arabica Khe Sanh', 'Cà phê Catimor'],
    authorOrSource: 'Hiệp hội Cà phê Khe Sanh Quảng Trị',
    summary: 'Quy trình thu hái quả chín 100% bằng tay kết hợp kỹ thuật lên men tự nhiên và phơi giàn lưới giúp cà phê đạt điểm thử nếm đặc sản Specialty Coffee (>80 điểm).',
    contentSteps: [
      {
        heading: '1. Tiêu chuẩn thu hái chọn lọc',
        body: 'Chỉ thu hái những quả cà phê chín mọng có màu đỏ sẫm đồng đều. Tuyệt đối không tuốt cành làm gãy chồi hoa vụ sau và không lẫn quả xanh non có vị chát đắng.'
      },
      {
        heading: '2. Thử nổi và bóc vỏ thịt quả trong 12 giờ',
        body: 'Ngâm toàn bộ quả vào bể nước để vớt bỏ quả sâu nổi lềnh bềnh. Đưa qua máy xát vỏ trong vòng 12 giờ kể từ khi hái để tránh hiện tượng lên men chua không kiểm soát.'
      },
      {
        heading: '3. Quá trình lên men ướt có kiểm soát',
        body: 'Ngâm khối hạt nhớt trong bồn ủ kín sạch sẽ từ 24 - 36 giờ ở nhiệt độ mát mẻ vùng Khe Sanh (20-22°C) cho đến khi lớp chất nhầy pectin tan hoàn toàn.'
      },
      {
        heading: '4. Phơi khô chậm trên giàn cách ly mặt đất',
        body: 'Rửa sạch hạt cà phê thóc bằng nước nguồn trong, phơi trên giàn lưới cách mặt đất 0.8m trong nhà màng thông gió. Đảo đều 2 giờ/lần đến khi độ ẩm đạt chuẩn 11 - 12%.'
      }
    ],
    keyTakeaways: [
      'Tỷ lệ quả chín phải đạt từ 95-100% để đảm bảo vị ngọt tự nhiên của Arabica Khe Sanh.',
      'Phơi trên giàn lưới ngăn ngừa triệt để độc tố nấm mốc Ochratoxin A do tiếp xúc nền đất.'
    ]
  },
  {
    id: 'bao-quan-thoc-chong-am-moc-mua-lu',
    title: 'Giải pháp bảo quản thóc lúa an toàn chống ẩm mốc mùa mưa lũ miền Trung',
    categoryId: 'bao_quan_che_bien',
    categoryName: 'Bảo quản nông sản',
    readTime: '4 phút đọc',
    targetCrops: ['Lúa hữu cơ', 'Thóc thương phẩm'],
    authorOrSource: 'Chi cục Trồng trọt và Bảo vệ thực vật Quảng Trị',
    summary: 'Ứng dụng túi bảo quản kín khí Hermetic và kỹ thuật kê gác chống ngập úng giúp bà con nông dân bảo quản thóc suốt 12 tháng không lo sâu mọt hay nấm mốc.',
    contentSteps: [
      {
        heading: '1. Sấy hạ độ ẩm an toàn',
        body: 'Thóc trước khi lưu kho bắt buộc phải đạt độ ẩm dưới 13.5%. Cắn hạt thóc nghe tiếng giòn đanh, vết vỡ sắc nét.'
      },
      {
        heading: '2. Sử dụng túi bảo quản kín khí Hermetic',
        body: 'Đóng thóc vào bao màng PE đa lớp kín khí chuyên dụng. Cơ chế tự nhiên hạt thóc và côn trùng hô hấp tiêu thụ oxy sẽ tạo môi trường yếm khí diệt sạch mọt mà không cần thuốc xông hơi hóa học.'
      },
      {
        heading: '3. Kê gác cao phòng ngập lũ cục bộ',
        body: 'Xếp bao thóc lên kệ gỗ hoặc giàn gác cao cách mặt sàn nhà ít nhất 50cm và cách tường 40cm để tránh ẩm thấp mùa nồm.'
      }
    ],
    keyTakeaways: [
      'Độ ẩm dưới 13.5% là chìa khóa vàng chống nấm men mốc hạt gạo.',
      'Túi kín khí bảo vệ hạt giống hữu cơ an toàn không cần bất kỳ hóa chất diệt mọt độc hại nào.'
    ]
  },
  {
    id: 'che-pham-trichoderma-tri-nam-re',
    title: 'Kỹ thuật tự nhân nuôi nấm Trichoderma phòng trị nấm thối rễ sinh học',
    categoryId: 'phong_tru_sau_benh',
    categoryName: 'Phòng trừ sâu bệnh',
    readTime: '5 phút đọc',
    targetCrops: ['Hồ tiêu', 'Cà phê', 'Cây có múi', 'Rau màu'],
    authorOrSource: 'Trung tâm Ứng dụng Tiến bộ Khoa học & Công nghệ Quảng Trị',
    summary: 'Cách nhân sinh khối nấm đối kháng Trichoderma từ cám gạo và phân chuồng với chi phí cực rẻ ngay tại trang trại để xử lý nấm đất gây hại.',
    contentSteps: [
      {
        heading: '1. Chuẩn bị nguyên liệu nhân sinh khối',
        body: '1 gói men giống Trichoderma 1kg + 50kg cám gạo/cám ngô + 500kg phân chuồng hoai mục + nước sạch giữ ẩm độ 55%.'
      },
      {
        heading: '2. Phối trộn và ủ ấm',
        body: 'Trộn đều cám và men giống, sau đó đảo đều vào đống phân chuồng. Nắm chặt hỗn hợp trong tay thấy dính khối không chảy nước là độ ẩm đạt chuẩn.'
      },
      {
        heading: '3. Che đậy và đảo đống ủ',
        body: 'Dùng bạt tối màu phủ kín đống ủ. Sau 3-5 ngày đống ủ sẽ bốc hơi nóng 50-60°C diệt sạch mầm bệnh. Sau 15-20 ngày thấy xuất hiện lớp mốc trắng xanh dày đặc và có mùi thơm nấm là đạt.'
      }
    ],
    keyTakeaways: [
      'Nấm Trichoderma đối kháng cạnh tranh dinh dưỡng và tiết enzyme tiêu diệt nấm Phytophthora, Fusarium.',
      'Bón bổ sung 2 lần mỗi vụ vào đầu mùa mưa và giữa mùa mưa để giữ hệ vi sinh vật đất luôn khỏe mạnh.'
    ]
  },
  {
    id: 'mo-hinh-nong-lam-ket-hop-dat-doc',
    title: 'Mô hình nông lâm kết hợp chống rửa trôi đất dốc tại Hướng Hóa & Đakrông',
    categoryId: 'canh_tac_ben_vung',
    categoryName: 'Canh tác bền vững',
    readTime: '6 phút đọc',
    targetCrops: ['Cây sắn', 'Keo lai', 'Cà phê', 'Cây cỏ Vetiver', 'Đậu nho nhe'],
    authorOrSource: 'Dự án Phát triển Lâm nghiệp Bền vững Quảng Trị',
    summary: 'Giải pháp trồng cây theo đường đồng mức kết hợp hàng rào cỏ Vetiver và cây họ đậu che phủ đất giúp giảm 80% lượng đất màu bị xói mòn trong mùa bão lũ.',
    contentSteps: [
      {
        heading: '1. Xác định đường đồng mức bằng thước chữ A',
        body: 'Sử dụng thước chữ A để vạch các đường ranh giới có cùng độ cao chạy ngang qua sườn đồi dốc trước khi làm đất xuống giống.'
      },
      {
        heading: '2. Trồng hàng rào sinh học cỏ Vetiver',
        body: 'Trồng hàng cỏ Vetiver dày đặc theo đường đồng mức. Bộ rễ ăn sâu 3-4 mét của cỏ sẽ tạo thành đập chắn sống giữ lại toàn bộ đất màu và phân bón trôi xuống.'
      },
      {
        heading: '3. Xen canh cây họ đậu che phủ đất',
        body: 'Gieo xen hạt đậu triều hoặc đậu đen giữa các hàng sắn đồi. Lá cây họ đậu che bóng giữ ẩm đất vào mùa nắng và cố định đạm tự nhiên cải tạo đất nghèo dinh dưỡng.'
      }
    ],
    keyTakeaways: [
      'Canh tác đường đồng mức là bắt buộc trên đất dốc có độ dốc trên 15 độ tại vùng miền núi phía tây Quảng Trị.',
      'Cắt tỉa thân lá cỏ Vetiver làm vật liệu tủ gốc giữ ẩm tuyệt vời cho cà phê và hồ tiêu.'
    ]
  }
]
