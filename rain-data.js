// Complete All-Indoor Rainy-Day Plan B Itinerary (7 curated rainproof stops)
// Verified Singapore coordinates + 4-language VIP editorial copy (en, vi, id, zh)

window.SG_RAIN_STOPS = [
  // Stop 1: Ya Kun @ Margaret Market (fully enclosed AC 1956 heritage market)
  {
    num: 1,
    time: "09:30 – 10:25",
    startMin: 570,
    endMin: 625,
    postal: "141038",
    originPostal: "140161",
    destQuery: "Ya Kun Kaya Toast Margaret Market 38 Margaret Drive Singapore 141038",
    mode: "walking",
    transitType: "walk",
    coords: [103.804329, 1.297751],
    camera: { center: [103.804329, 1.297751], zoom: 16.0, pitch: 24, bearing: -10 },
    legColor: "#1E3A8A",
    legDashed: true,
    routeCoords: [
      [103.803511, 1.291589],
      [103.8054, 1.2943],
      [103.804329, 1.297751]
    ],
    photo: "./images/stop-1.jpg",
    photoFallback: "linear-gradient(135deg,#1e3a5f,#14181f)",
    timing: {
      en: { commute: "12 min walk / 4m ride", stay: "43 min stay", leg: "Walk 12m (or 4m Grab in heavy rain)" },
      vi: { commute: "12p đi bộ / 4p xe", stay: "43p ăn sáng", leg: "Đi bộ 12p (hoặc Grab 4p nếu mưa lớn)" },
      id: { commute: "12m jalan / 4m mobil", stay: "43 mnt sarapan", leg: "Jalan 12m (atau Grab 4m saat hujan deras)" },
      zh: { commute: "步行 12 分 / 打车 4 分", stay: "停留 43 分钟", leg: "步行 12 分钟（大雨可直接打车 4 分钟）" }
    },
    i18n: {
      en: {
        short: "Ya Kun Breakfast",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Fully indoor 1956 heritage market breakfast before our civic-district museum circuit",
        why: "Even on a monsoon morning, Singapore's 1944 breakfast ritual stays completely dry inside Margaret Market—Singapore's restored 1956 heritage wet market with full air-conditioning, just 4 minutes by car from your stay and a direct Green Line ride straight to City Hall.",
        highlights: [
          "Order Set A: charcoal-toasted kaya butter toast paired with soft-boiled eggs and hot sock-brewed kopi.",
          "Fully enclosed, air-conditioned 1956 heritage market—stay dry while checking the morning rain radar.",
          "Just 6 minutes from Queenstown MRT for a zero-transfer Green Line ride straight to City Hall & National Museum."
        ],
        transit: "12 min walk from 140161 (or a quick 4-minute Grab straight to 38 Margaret Drive drop-off if pouring).",
        note: "Open 07:30 – 19:00 on Sundays (#02-05). Relaxed 09:30 start with zero outdoor rush.",
        warn: false
      },
      vi: {
        short: "Bữa sáng Ya Kun",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Bữa sáng hoàn toàn trong nhà tại chợ di sản 1956 trước hành trình bảo tàng",
        why: "Dù trời mưa gió mùa, bữa sáng bánh mì nướng kaya & kopi nóng từ năm 1944 tại Margaret Market vẫn hoàn toàn khô ráo trong không gian di sản 1956 có điều hòa, chỉ cách chỗ ở 4 phút đi xe và nối thẳng tuyến MRT Xanh tới trung tâm.",
        highlights: [
          "Gọi Set A bánh mì kaya bơ trứng lòng đào và ly kopi nóng giữa tiết trời mưa mát.",
          "Chợ di sản 1956 khép kín có điều hòa, không lo ướt giày.",
          "Cách ga Queenstown 6 phút—đi thẳng tuyến Xanh EW không cần đổi tàu tới City Hall."
        ],
        transit: "Từ 140161 đi bộ 12 phút tới 38 Margaret Drive (141038); nếu mưa lớn gọi Grab 4 phút thẳng tới cửa.",
        note: "Mở cửa Chủ nhật 07:30 – 19:00 (#02-05). Khởi hành thong thả lúc 09:30.",
        warn: false
      },
      id: {
        short: "Sarapan Ya Kun",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Sarapan hangat sepenuhnya indoor di pasar warisan 1956 sebelum tur museum",
        why: "Meski hujan deras, sarapan klasik kaya toast dan kopi panas di Margaret Market tetap kering di dalam bangunan warisan 1956 ber-AC penuh—hanya 4 menit naik mobil dari penginapan dengan akses langsung Jalur Hijau MRT ke City Hall.",
        highlights: [
          "Pesan Set A kaya toast hangat, telur setengah matang, dan kopi panas yang pas untuk cuaca hujan.",
          "Bangunan warisan 1956 sepenuhnya tertutup dan ber-AC menjaga rombongan tetap nyaman.",
          "Dekat MRT Queenstown untuk perjalanan langsung Jalur Hijau tanpa transit ke City Hall."
        ],
        transit: "Jalan 12 mnt dari 140161 ke 38 Margaret Drive (141038), atau naik Grab 4 menit bila hujan deras.",
        note: "Buka Minggu 07:30 – 19:00 (#02-05). Tetap mulai santai jam 09:30.",
        warn: false
      },
      zh: {
        short: "亚坤早餐",
        name: "亚坤咖椰吐司 · Margaret Market",
        subtitle: "1956 年全室内冷气保育老巴刹，从容开启避雨路线",
        why: "即便下起 12 月季风大雨，Margaret Market 作为全室内冷气的 1956 年保育老巴刹也完全不受天气影响；离住处打车仅 4 分钟，喝完热 Kopi 从 Queenstown 站乘绿线一站式直达市中心博物馆群，无需换乘。",
        highlights: [
          "雨天最治愈的 Set A：热炭烤咖椰黄油吐司、半熟蛋配热南洋咖啡。",
          "全室内冷气环境从容用完早餐，完全避免淋湿鞋子。",
          "步行 6 分钟即到 Queenstown 地铁站，绿线直达 City Hall 零换乘。"
        ],
        transit: "从 140161 步行 12 分钟至 38 Margaret Drive（141038）；若出门正逢大雨，直接打车 4 分钟直达门口。",
        note: "周日营业 07:30 – 19:00（#02-05），09:30 轻松出发，全天零户外奔波。",
        warn: false
      }
    }
  },
  // Stop 2: National Museum of Singapore (Replaces Botanic Gardens)
  {
    num: 2,
    time: "10:25 – 12:00",
    startMin: 625,
    endMin: 720,
    postal: "178897",
    originPostal: "141038",
    destQuery: "National Museum of Singapore 93 Stamford Road 178897",
    mode: "transit",
    transitType: "mrt",
    coords: [103.848317, 1.296548],
    camera: { center: [103.848317, 1.296548], zoom: 16.2, pitch: 24, bearing: 10 },
    legColor: "#1E3A8A",
    legDashed: false,
    routeCoords: [
      [103.804329, 1.297751],
      [103.8060, 1.2945],
      [103.8395, 1.2804],
      [103.8525, 1.2932],
      [103.848317, 1.296548]
    ],
    photo: "./images/rain-2.jpg",
    photoFallback: "linear-gradient(135deg,#2c3e50,#14181f)",
    timing: {
      en: { commute: "24 min transit", stay: "71 min visit", leg: "EW Green Line direct to City Hall · 24 min" },
      vi: { commute: "24p tàu MRT", stay: "71p tham quan", leg: "Tuyến Xanh EW thẳng tới City Hall · 24 phút" },
      id: { commute: "24 mnt MRT", stay: "71 mnt kunjungan", leg: "Jalur Hijau EW langsung ke City Hall · 24 mnt" },
      zh: { commute: "通勤 24 分钟", stay: "参观 71 分钟", leg: "绿线 EW 零换乘直达 City Hall 站 · 24 分钟" }
    },
    i18n: {
      en: {
        short: "National Museum",
        name: "National Museum of Singapore",
        subtitle: "1887 neoclassical rotunda telling 700 years of island history, completely indoors",
        why: "Replacing the outdoor Botanic Gardens on a wet morning, Singapore's oldest museum (opened 1887) gives visiting colleagues the sharpest single overview of how a 14th-century trading port evolved into modern Singapore—housed beneath a soaring colonial glass-and-plaster rotunda.",
        highlights: [
          "The Glass Rotunda & Beaux-Arts Dome: dramatic architectural photography without stepping into the rain.",
          "Singapore History Gallery: immersive storytelling from ancient Temasek through colonial life to independence.",
          "Story of the Forest / rotating digital installations: lush tropical flora brought indoors on a grand scale."
        ],
        transit: "Walk 6 min to Queenstown MRT → EW Green Line direct (6 stops, no transfer) to City Hall MRT (Exit A) → 7 min sheltered walk via Capitol Piazza to 93 Stamford Rd (or 12 min Grab door-to-door in heavy rain).",
        note: "Completely air-conditioned with luggage/umbrella lockers at the lobby. Reserve ~70 minutes before moving 6 minutes south to National Gallery.",
        warn: false
      },
      vi: {
        short: "Bảo tàng Quốc gia",
        name: "Bảo tàng Quốc gia Singapore (National Museum)",
        subtitle: "Kiến trúc mái vòm cổ điển năm 1887 kể trọn 700 năm lịch sử đảo quốc",
        why: "Thay thế hoàn hảo cho Vườn Bách Thảo khi trời mưa: bảo tàng lâu đời nhất Singapore mang đến cái nhìn mạch lạc và cuốn hút nhất về hành trình từ thương cảng cổ Temasek đến Singapore hiện đại.",
        highlights: [
          "Sảnh Mái Vòm Kính & kiến trúc tân cổ điển 1887 cực kỳ trang trọng và ăn ảnh.",
          "Phòng trưng bày Lịch sử Singapore: cách kể chuyện sống động, hiện đại, dễ theo dõi.",
          "Không gian triển lãm số tương tác mát mẻ, tách biệt hoàn toàn với cơn mưa bên ngoài."
        ],
        transit: "Đi bộ 6 phút ra ga Queenstown → tuyến Xanh EW đi thẳng (6 trạm, không đổi tàu) tới City Hall (Lối ra A) → đi bộ có mái che 7 phút qua Capitol Piazza (hoặc Grab 12 phút nếu mưa to).",
        note: "Có tủ gửi ô/đồ miễn phí tại sảnh; dành khoảng 70 phút trước khi sang National Gallery.",
        warn: false
      },
      id: {
        short: "National Museum",
        name: "National Museum of Singapore",
        subtitle: "Rotunda neoklasik 1887 yang merangkum 700 tahun sejarah Singapura sepenuhnya indoor",
        why: "Pengganti terbaik Botanic Gardens saat hujan: museum tertua di Singapura ini menyajikan kisah evolusi pulau dari pelabuhan abad ke-14 hingga kota modern dalam gedung bersejarah ber-AC penuh.",
        highlights: [
          "Kubah Rotunda & arsitektur kolonial 1887 yang megah untuk berfoto tanpa kehujanan.",
          "Singapore History Gallery: narasi imersif yang ringkas dan menarik bagi tamu luar negeri.",
          "Instalasi visual kontemporer bertema alam tropis di dalam ruangan."
        ],
        transit: "Jalan 6 mnt ke MRT Queenstown → Jalur Hijau EW langsung (6 stop, tanpa transit) ke City Hall (Exit A) → jalan teduh 7 mnt via Capitol Piazza (atau Grab 12 mnt bila hujan deras).",
        note: "Tersedia loker payung di lobi. Luangkan ~70 menit sebelum bergeser ke National Gallery.",
        warn: false
      },
      zh: {
        short: "新加坡国家博物馆",
        name: "新加坡国家博物馆",
        subtitle: "1887 年新古典穹顶建筑，全室内纵览 700 年岛国变迁",
        why: "雨天替代户外植物园的最佳首站：建于 1887 年的新加坡最古老博物馆，用极高水准的沉浸式展陈，让远道而来的客人一小时读懂新加坡从古淡马锡港到现代都市的脉络，建筑穹顶本身就非常高级。",
        highlights: [
          "百年白色穹顶与玻璃圆厅（Glass Rotunda）：建筑光影绝美，室内就能拍出大片质感。",
          "新加坡历史常设展厅：动线清晰、配音与实物考究，非常适合招待海外宾客。",
          "雨天从容体验：全馆冷气与免费寄存伞具，完全告别淋雨狼狈。"
        ],
        transit: "步行 6 分钟至 Queenstown 站 → 绿线 EW 零换乘直达（6 站）City Hall 站（A 口）→ 经 Capitol Piazza 遮雨步行约 7 分钟至 93 Stamford Rd（大雨可直接打车 12 分钟门到门）。",
        note: "预留约 70 分钟，结束后步行或短驳几分钟即达国家美术馆。",
        warn: false
      }
    }
  },
  // Stop 3: National Gallery Singapore (Replaces Fort Canning Park)
  {
    num: 3,
    time: "12:00 – 13:15",
    startMin: 720,
    endMin: 795,
    postal: "178957",
    originPostal: "178897",
    destQuery: "National Gallery Singapore 1 St Andrew's Road 178957",
    mode: "transit",
    transitType: "walk",
    coords: [103.851471, 1.290256],
    camera: { center: [103.851471, 1.290256], zoom: 16.4, pitch: 24, bearing: 15 },
    legColor: "#1E3A8A",
    legDashed: true,
    routeCoords: [
      [103.848317, 1.296548],
      [103.8526, 1.2930],
      [103.851471, 1.290256]
    ],
    photo: "./images/rain-3.jpg",
    photoFallback: "linear-gradient(135deg,#3f3f46,#14181f)",
    timing: {
      en: { commute: "10 min walk/bus", stay: "65 min visit", leg: "Sheltered civic walk / City Hall link · 10 min" },
      vi: { commute: "10p đi chuyển", stay: "65p tham quan", leg: "Đi bộ hành lang / nối ga City Hall · 10 phút" },
      id: { commute: "10 mnt jalan/bus", stay: "65 mnt kunjungan", leg: "Koridor teduh via City Hall · 10 mnt" },
      zh: { commute: "通行 10 分钟", stay: "参观 65 分钟", leg: "遮雨步行 / City Hall 连廊 · 10 分钟" }
    },
    i18n: {
      en: {
        short: "National Gallery",
        name: "National Gallery Singapore",
        subtitle: "Former Supreme Court & City Hall housing Southeast Asia's premier art collection",
        why: "Instead of queuing in the rain at Fort Canning Hill, step into the grandest civic landmark in Singapore—two restored 1930s national monuments unified by a soaring filigree metal-and-glass canopy, showcasing modern art from Singapore, Vietnam, and Indonesia.",
        highlights: [
          "Southeast Asian Modern Art Galleries: Vietnamese lacquerware and Indonesian masters alongside Singapore's Nanyang pioneers—deeply resonant for our guests.",
          "Former Supreme Court Rotunda Library & Marble Staircase: museum-grade heritage architecture.",
          "Padang Atrium & Rooftop Views: sheltered panoramic views across the Padang toward Marina Bay Sands."
        ],
        transit: "10 min walk via Capitol Piazza / City Hall underpass (or 3 min ride in heavy rain) to 1 St Andrew's Road.",
        note: "Depart promptly by 13:15 so we reach Red Star Restaurant before 13:40—well ahead of the 14:00 dim sum pushcart cutoff.",
        warn: true,
        warnTag: "Leave by 13:15"
      },
      vi: {
        short: "Phòng trưng bày Quốc gia",
        name: "National Gallery Singapore",
        subtitle: "Tòa án Tối cao & Tòa thị chính cổ lưu giữ bộ sưu tập mỹ thuật lớn nhất Đông Nam Á",
        why: "Thay cho Fort Canning ngoài trời mưa, đây là công trình kiến trúc di sản lộng lẫy nhất Singapore—trưng bày rất nhiều tác phẩm mỹ thuật hiện đại của cả Việt Nam, Indonesia và Singapore.",
        highlights: [
          "Khu Mỹ thuật Đông Nam Á: có tranh sơn mài Việt Nam và các bậc thầy Indonesia đặt cạnh nghệ thuật Nanyang.",
          "Thư viện Mái Vòm Tòa án Tối cao cũ: không gian di sản cực kỳ tinh tế và yên tĩnh.",
          "Mái kính Padang Atrium: ngắm toàn cảnh sân Padang hướng ra Marina Bay Sands ngay trong nhà."
        ],
        transit: "Đi bộ ~10 phút qua hầm ngầm Capitol / City Hall (hoặc bắt xe 3 phút nếu mưa to).",
        note: "Rời đi đúng 13:15 để kịp ngồi bàn tại Red Star trước 13:40 (xe đẩy dim sum nghỉ lúc 14:00).",
        warn: true,
        warnTag: "Rời lúc 13:15"
      },
      id: {
        short: "National Gallery",
        name: "National Gallery Singapore",
        subtitle: "Eks Mahkamah Agung & Balai Kota dengan koleksi seni modern terbesar di Asia Tenggara",
        why: "Sebagai pengganti Fort Canning saat hujan, dua monumen bersejarah 1930-an ini menampilkan karya seni modern Indonesia, Vietnam, dan Singapura di bawah kanopi kaca yang megah.",
        highlights: [
          "Galeri Seni Modern Asia Tenggara: memuat karya maestro Indonesia (Raden Saleh, Affandi) dan seniman Vietnam.",
          "Perpustakaan Rotunda eks Mahkamah Agung: arsitektur warisan paling elegan di Civic District.",
          "Pemandangan Padang & Marina Bay dari atrium berteduh yang terang dan tenang."
        ],
        transit: "Jalan ~10 mnt via jalur bawah tanah City Hall / Capitol (atau mobil 3 menit saat hujan deras).",
        note: "Berangkat tepat pukul 13:15 agar tiba di Red Star sebelum 13:40 (kereta dim sum tutup ~14:00).",
        warn: true,
        warnTag: "Berangkat 13:15"
      },
      zh: {
        short: "新加坡国家美术馆",
        name: "新加坡国家美术馆",
        subtitle: "前最高法院与市政厅改建，坐拥东南亚最顶级的现当代艺术馆藏",
        why: "雨天完美替代福康宁公园：由两座 1930 年代国家级古迹改建，巨型金色金属蕾丝玻璃穹顶串联中庭；馆内珍藏大量**新加坡、越南与印尼**现当代艺术大师真迹，接待越南和印尼同事格外有共鸣。",
        highlights: [
          "东南亚现当代艺术展厅：可看到越南漆画与印尼大师名作，贵宾体验感拉满。",
          "前最高法院圆形穹顶图书馆与大理石大厅：新加坡最具格调的建筑空间之一。",
          "顶层观景连廊：在完全避雨的玻璃廊桥下远眺政府大厦大草场与滨海湾天际线。"
        ],
        transit: "经 Capitol Piazza / City Hall 地下连廊步行约 10 分钟（大雨可打车 3 分钟直达正门）。",
        note: "请务必 13:15 准时离馆前往红星酒家，确保 13:40 前落座赶上 14:00 推车截单。",
        warn: true,
        warnTag: "13:15 准时出发"
      }
    }
  },
  // Stop 4: Red Star Restaurant (KEPT — 100% indoor heritage lunch!)
  {
    num: 4,
    time: "13:15 – 15:00",
    startMin: 795,
    endMin: 900,
    postal: "160054",
    originPostal: "178957",
    destQuery: "Red Star Restaurant 54 Chin Swee Road Singapore 160054",
    mode: "transit",
    transitType: "mrt",
    coords: [103.841171, 1.287459],
    camera: { center: [103.841171, 1.287459], zoom: 16.4, pitch: 24, bearing: -12 },
    legColor: "#1E3A8A",
    legDashed: false,
    routeCoords: [
      [103.851471, 1.290256],
      [103.8465, 1.2886],
      [103.841171, 1.287459]
    ],
    photo: "./images/stop-4.jpg",
    photoFallback: "linear-gradient(135deg,#4a1d1d,#14181f)",
    timing: {
      en: { commute: "15 min transit", stay: "80 min lunch", leg: "Short ride / NE Line via Clarke Quay · 15 min" },
      vi: { commute: "15p di chuyển", stay: "80p ăn trưa", leg: "Xe 6p hoặc MRT qua Clarke Quay · 15 phút" },
      id: { commute: "15 mnt perjalanan", stay: "80 mnt makan", leg: "Mobil 6 mnt / MRT via Clarke Quay · 15 mnt" },
      zh: { commute: "通行 15 分钟", stay: "用餐 80 分钟", leg: "短途打车 6 分钟 / 紫线经克拉码头 · 15 分钟" }
    },
    i18n: {
      en: {
        short: "Red Star Dim Sum",
        name: "Red Star Restaurant · Heritage Dim Sum",
        subtitle: "Warm steaming pushcart dim sum—the ultimate rainy-day Chinatown lunch",
        why: "Nothing pairs better with tropical rain outside than hot Chinese tea and steaming bamboo baskets inside Singapore's classic 1974 banquet hall. Leaving National Gallery at 13:15 gets us seated comfortably by 13:30—with plenty of time before the 14:00 cart wrap-up.",
        highlights: [
          "Flag down passing steam carts for hot har gow, siew mai, char siew bao, and braised chicken feet.",
          "Order crispy yam puffs (wu gok), freshly baked egg tarts, and silky prawn cheong fun.",
          "Relax for 80 unhurried minutes in warm, lively heritage comfort."
        ],
        transit: "Direct 6-minute Grab from National Gallery drop-off (recommended in rain) or 15 min via Clarke Quay / Chinatown MRT.",
        note: "Pushcart cutoff is ~14:00 (lunch closes 15:00). Arriving by 13:30 gives us the best selection—book a Sunday table ahead.",
        warn: true,
        warnTag: "14:00 cart cutoff"
      },
      vi: {
        short: "Dim Sum Red Star",
        name: "Nhà hàng Red Star · Dim Sum Xe Đẩy 1974",
        subtitle: "Trà nóng & xửng hấp nghi ngút khói—bữa trưa ngày mưa tuyệt vời nhất",
        why: "Giữa cơn mưa nhiệt đới, ngồi thưởng thức trà nóng và dim sum xe đẩy cổ điển từ năm 1974 là trải nghiệm ấm cúng khó quên. Rời National Gallery lúc 13:15 giúp cả đoàn kịp ngồi bàn từ 13:30, dư dả trước giờ nghỉ xe đẩy 14:00.",
        highlights: [
          "Chọn trực tiếp há cảo tôm, xíu mại, bánh bao xá xíu nóng hổi từ xe đẩy.",
          "Thử bánh khoai môn chiên giòn, bánh trứng nướng và bánh cuốn tôm.",
          "80 phút ăn trưa ấm cúng, hoàn toàn khô ráo giữa ngày."
        ],
        transit: "Gọi Grab 6 phút thẳng từ sảnh National Gallery (khuyên dùng khi trời mưa) hoặc MRT qua Clarke Quay (~15p).",
        note: "Xe đẩy ngừng khoảng 14:00 (đóng cửa 15:00). Nên đặt bàn trước cho Chủ nhật.",
        warn: true,
        warnTag: "14:00 nghỉ xe đẩy"
      },
      id: {
        short: "Dim Sum Red Star",
        name: "Red Star Restaurant · Dim Sum Klasik 1974",
        subtitle: "Teh hangat dan dim sum kereta dorong—makan siang terbaik di hari hujan",
        why: "Tak ada yang menandingi teh panas dan keranjang bambu hangat di aula Kanton 1974 saat hujan turun di luar. Berangkat dari National Gallery jam 13:15 membuat kita duduk nyaman pukul 13:30, aman sebelum kereta berhenti jam 14:00.",
        highlights: [
          "Pilih hakau, siomay, dan bakpao hangat langsung dari kereta dorong uap.",
          "Cicipi wu gok (talas goreng renyah), egg tart, dan cheong fun udang.",
          "Istirahat makan siang 80 menit yang hangat dan akrab."
        ],
        transit: "Naik Grab 6 menit dari lobi National Gallery (paling kering saat hujan) atau MRT via Clarke Quay (~15 mnt).",
        note: "Kereta dim sum berhenti sekitar 14:00 (tutup 15:00). Reservasi meja Minggu sebelumnya.",
        warn: true,
        warnTag: "Kereta tutup 14:00"
      },
      zh: {
        short: "红星酒家饮茶",
        name: "红星酒家 Red Star · 1974 怀旧推车点心",
        subtitle: "雨天最暖胃的经典热茶与推车粤式午市",
        why: "外面越是下雨，钻进 1974 年老字号大酒楼喝壶热普洱、拦车拿冒着热气的竹笼点心就越惬意。13:15 从国家美术馆出发，13:30 前就能稳稳落座，比晴天方案还充裕，完全赶在 14:00 推车截单前。",
        highlights: [
          "现场拦推车现选虾饺、烧卖、叉烧包与凤爪，热腾腾最解雨天湿气。",
          "必点酥脆蜂巢芋角、蛋挞与鲜虾肠粉。",
          "充裕的 80 分钟午市时光，安心聊天歇脚。"
        ],
        transit: "雨天推荐从国家美术馆落客区直接打车 6 分钟直达楼下，或乘地铁经克拉码头约 15 分钟。",
        note: "手推车约 14:00 收车（午市 15:00 结束），提前订位体验最佳。",
        warn: true,
        warnTag: "14:00 推车截单"
      }
    }
  },
  // Stop 5: ArtScience Museum & The Shoppes at Marina Bay Sands (Replaces outdoor Tiong Bahru Walk)
  {
    num: 5,
    time: "15:00 – 16:45",
    startMin: 900,
    endMin: 1005,
    postal: "018974",
    originPostal: "160054",
    destQuery: "ArtScience Museum Marina Bay Sands Singapore 018974",
    mode: "transit",
    transitType: "mrt",
    coords: [103.859230, 1.286138],
    camera: { center: [103.859230, 1.286138], zoom: 16.2, pitch: 26, bearing: -14 },
    legColor: "#1E3A8A",
    legDashed: false,
    routeCoords: [
      [103.841171, 1.287459],
      [103.8435, 1.2842],
      [103.8556, 1.2818],
      [103.859230, 1.286138]
    ],
    photo: "./images/rain-5.jpg",
    photoFallback: "linear-gradient(135deg,#1e3a5f,#14181f)",
    timing: {
      en: { commute: "20 min transit", stay: "85 min visit", leg: "DT Blue Line 2 stops to Bayfront · 20 min" },
      vi: { commute: "20p tàu MRT", stay: "85p trải nghiệm", leg: "Tuyến Xanh DT 2 trạm tới Bayfront · 20 phút" },
      id: { commute: "20 mnt MRT", stay: "85 mnt kunjungan", leg: "Jalur Biru DT 2 stop ke Bayfront · 20 mnt" },
      zh: { commute: "通勤 20 分钟", stay: "体验 85 分钟", leg: "蓝线 DT 2 站直达 Bayfront · 20 分钟" }
    },
    i18n: {
      en: {
        short: "ArtScience & MBS",
        name: "ArtScience Museum & Marina Bay Sands",
        subtitle: "Moshe Safdie's lotus landmark, teamLab digital art, and afternoon coffee indoors",
        why: "Instead of walking outdoors through Tiong Bahru in the rain, take the Downtown Line straight underground to Bayfront. Moshe Safdie's sculptural lotus museum houses teamLab's iconic Future World digital art exhibition, seamlessly linked indoors to Bacha Coffee and The Shoppes.",
        highlights: [
          "Future World by teamLab: luminous interactive Crystal Universe and cascading digital waterfalls—effortlessly photogenic.",
          "Rain Oculus & Lotus Architecture: watch actual Singapore rainwater funnel through the central atrium into the indoor canal.",
          "Afternoon coffee break: pause at Bacha Coffee or Arabica inside The Shoppes without ever opening an umbrella."
        ],
        transit: "Chinatown MRT → DT Blue Line (2 stops) to Bayfront MRT → follow underground sheltered walkway straight to The Shoppes & ArtScience Museum.",
        note: "Book Future World timed tickets online on the day if visiting the gallery; walking The Shoppes & Rain Oculus is free.",
        warn: false
      },
      vi: {
        short: "ArtScience & MBS",
        name: "Bảo tàng ArtScience & Marina Bay Sands",
        subtitle: "Biểu tượng hoa sen, nghệ thuật số teamLab và cà phê chiều hoàn toàn trong nhà",
        why: "Thay cho đi bộ ngoài trời ở Tiong Bahru khi mưa, tuyến tàu Xanh DT đưa thẳng xuống ga ngầm Bayfront. Tòa nhà hình hoa sen mang tới triển lãm ánh sáng teamLab Future World nổi tiếng và nối liền khu cà phê sang trọng trong The Shoppes.",
        highlights: [
          "Triển lãm Future World (teamLab): không gian pha lê ánh sáng Crystal Universe siêu ấn tượng.",
          "Rain Oculus: chiêm ngưỡng dòng nước mưa thật đổ xoáy xuống kênh đào ngay giữa trung tâm thương mại.",
          "Nghỉ chân uống cà phê chiều tại Bacha Coffee hoặc % Arabica hoàn toàn khô ráo."
        ],
        transit: "Từ ga Chinatown đi tuyến Xanh DT (2 trạm) tới Bayfront → đi lối ngầm có mái che thẳng vào The Shoppes & ArtScience Museum.",
        note: "Nên đặt vé khung giờ Future World online; dạo The Shoppes & Rain Oculus hoàn toàn miễn phí.",
        warn: false
      },
      id: {
        short: "ArtScience & MBS",
        name: "ArtScience Museum & Marina Bay Sands",
        subtitle: "Ikon teratai Moshe Safdie, seni digital teamLab, dan kopi sore serba indoor",
        why: "Sebagai pengganti jalan kaki di Tiong Bahru saat hujan, Jalur Biru DT membawa kita langsung di bawah tanah ke Bayfront—menghubungkan pameran interaktif teamLab Future World dengan kafe elegan di The Shoppes.",
        highlights: [
          "Future World oleh teamLab: ruangan kristal cahaya Crystal Universe yang memukau untuk foto grup.",
          "Rain Oculus: saksikan air hujan asli mengalir membentuk pusaran ke kanal dalam ruangan.",
          "Jeda kopi sore di Bacha Coffee atau % Arabica di dalam The Shoppes tanpa membuka payung."
        ],
        transit: "MRT Chinatown → Jalur Biru DT (2 stop) ke Bayfront → jalur bawah tanah langsung ke The Shoppes & ArtScience Museum.",
        note: "Pesan tiket sesi Future World secara online jika masuk galeri; area The Shoppes gratis.",
        warn: false
      },
      zh: {
        short: "艺术科学博物馆",
        name: "艺术科学博物馆与滨海湾金沙",
        subtitle: "萨夫迪莲花地标、teamLab 沉浸光影与全程室内的午后咖啡",
        why: "雨天不再户外走中峇鲁，直接从牛车水乘蓝线地铁 2 站地下直达 Bayfront。大莲花造型的艺术科学博物馆有全球知名的 teamLab 光影展，且全程室内连通金沙商城与 Bacha Coffee，既高级又完全不湿鞋。",
        highlights: [
          "teamLab Future World 光影展：水晶宇宙与数字瀑布极有科技感，招待贵宾绝不会出错。",
          "金沙雨眼（Rain Oculus）：下雨天正好能看到真实雨水从巨型漏斗倾泻进室内运河的奇观。",
          "午后室内咖啡：顺路在金沙内的 Bacha Coffee 或 % Arabica 坐下歇脚。"
        ],
        transit: "Chinatown 站乘蓝线 DT（2 站）至 Bayfront 站 → 全程地下/室内连廊直通金沙商城与莲花博物馆。",
        note: "参观 Future World 建议当天手机提前订时段票；金沙商城与雨眼中庭免费逛。",
        warn: false
      }
    }
  },
  // Stop 6: Gardens by the Bay — Cloud Forest & Flower Dome (Replaces VivoCity Picnic & Siloso Beach)
  {
    num: 6,
    time: "16:45 – 18:45",
    startMin: 1005,
    endMin: 1125,
    postal: "018953",
    originPostal: "018974",
    destQuery: "Cloud Forest Gardens by the Bay Singapore 018953",
    mode: "walking",
    transitType: "walk",
    coords: [103.866034, 1.283878],
    camera: { center: [103.866034, 1.283878], zoom: 16.0, pitch: 26, bearing: 10 },
    legColor: "#1E3A8A",
    legDashed: true,
    routeCoords: [
      [103.859230, 1.286138],
      [103.8612, 1.2835],
      [103.866034, 1.283878]
    ],
    photo: "./images/rain-6.jpg",
    photoFallback: "linear-gradient(135deg,#1b4d3e,#14181f)",
    timing: {
      en: { commute: "12 min linkway", stay: "105 min domes", leg: "Sheltered MBS Lions Bridge / Bayfront shuttle · 12 min" },
      vi: { commute: "12p cầu có mái", stay: "105p hai nhà kính", leg: "Cầu nối MBS / xe điện có mái che · 12 phút" },
      id: { commute: "12 mnt jembatan", stay: "105 mnt konservatori", leg: "Jembatan teduh MBS / shuttle · 12 mnt" },
      zh: { commute: "通行 12 分钟", stay: "游览 105 分钟", leg: "金沙连廊 / 遮雨接驳车 · 12 分钟" }
    },
    i18n: {
      en: {
        short: "Cloud Forest Domes",
        name: "Cloud Forest & Flower Dome · Gardens by the Bay",
        subtitle: "World's largest glass greenhouses—a 35-metre indoor waterfall while it rains outside",
        why: "Instead of a rained-out Sentosa beach picnic, this is Singapore's single greatest architectural spectacle in wet weather. Inside two vast climate-controlled glass domes (23–25°C), you walk misty cloud-level skywalks around a 35-metre indoor waterfall while watching rain stream down the glass shell above.",
        highlights: [
          "Cloud Forest Waterfall & Treetop Walk: step through cool mist beside one of the world's tallest indoor waterfalls.",
          "Flower Dome: the world's largest columnless glass greenhouse with December seasonal floral displays and ancient olive trees.",
          "Blue-hour glow from inside: around 18:30 the glass canopy lights up dramatically against the evening sky."
        ],
        transit: "Cross from Marina Bay Sands via the sheltered Dragonfly/Lions Bridge or take the covered Gardens shuttle from Bayfront MRT Exit B (~12 min).",
        note: "Domes stay a crisp 23°C—bring a light layer. Last entry is 20:00 (open until 21:00).",
        warn: false
      },
      vi: {
        short: "Nhà kính Cloud Forest",
        name: "Cloud Forest & Flower Dome · Gardens by the Bay",
        subtitle: "Hai nhà kính lớn nhất thế giới—thác nước 35m trong nhà giữa cơn mưa bên ngoài",
        why: "Thay cho buổi picnic bãi biển Sentosa bị mưa, đây là kỳ quan kiến trúc ấn tượng nhất Singapore cho ngày mưa. Bên trong hai mái vòm kính mát lạnh 23°C là thác nước 35 mét, cầu đi bộ trên mây và vườn hoa theo mùa tháng 12.",
        highlights: [
          "Cloud Forest: đi cầu treo trên cao xuyên màn sương bên cạnh thác nước trong nhà cao 35 mét.",
          "Flower Dome: nhà kính không cột lớn nhất thế giới với triển lãm hoa mùa lễ hội tháng 12.",
          "Khung cảnh chạng vạng 18:30: ánh đèn bên trong vòm kính lên sáng cực kỳ ngoạn mục."
        ],
        transit: "Từ Marina Bay Sands đi qua lối nối có mái che hoặc xe shuttle có mái từ Bayfront MRT Lối ra B (~12p).",
        note: "Bên trong lạnh khoảng 23°C—nên mang áo khoác mỏng. Mở cửa đến 21:00.",
        warn: false
      },
      id: {
        short: "Cloud Forest Domes",
        name: "Cloud Forest & Flower Dome · Gardens by the Bay",
        subtitle: "Rumah kaca terbesar di dunia—air terjun indoor 35m sementara hujan di luar",
        why: "Sebagai pengganti piknik pantai Sentosa saat hujan, dua kubah kaca ikonik bersuhu 23°C ini adalah keajaiban arsitektur terbaik Singapura. Anda berjalan di jembatan kabut mengelilingi air terjun indoor 35 meter dengan kondisi kering sepenuhnya.",
        highlights: [
          "Cloud Forest Waterfall & Cloud Walk: melintasi jembatan tinggi berkabut di samping air terjun 35 meter.",
          "Flower Dome: rumah kaca tanpa tiang terbesar di dunia dengan pameran bunga musim Desember.",
          "Suasana senja pukul 18:30 saat lampu kubah kaca mulai menyala dramatis."
        ],
        transit: "Dari Marina Bay Sands lewat jalur jembatan atau shuttle berteduh dari Bayfront MRT Exit B (~12 mnt).",
        note: "Suhu dalam kubah sejuk 23°C—siapkan jaket tipis. Buka hingga 21:00.",
        warn: false
      },
      zh: {
        short: "云雾林与花穹温室",
        name: "滨海湾花园 · 云雾林与花穹温室",
        subtitle: "全球最大无柱玻璃温室，外面大雨、室内看 35 米云端瀑布",
        why: "雨天完美替代圣淘沙海滩野餐，也是新加坡雨天最震撼的室内王牌体验。两座 23°C 恒温巨型玻璃穹顶把热带高山云雾林与 12 月节日花展搬进室内，透过玻璃顶看窗外雨幕与傍晚蓝调，高级感无可替代。",
        highlights: [
          "云雾林（Cloud Forest）：一进门就是 35 米室内巨瀑，沿高空云端栈道穿行雾气与稀有兰花之间。",
          "花穹（Flower Dome）：吉尼斯纪录全球最大玻璃温室，12 月正值精致圣诞/冬日主题花展。",
          "傍晚蓝调时刻：约 18:30 穹顶灯光亮起，室内外光影交错最出片。"
        ],
        transit: "从金沙经遮雨连廊或 Bayfront 站 B 口搭园内遮雨接驳车约 12 分钟直达温室入口。",
        note: "温室内恒温约 23°C，建议随身带一件薄外套；开放至 21:00。",
        warn: false
      }
    }
  },
  // Stop 7: Marina Bay Sands Waterfront Dinner & Dry Return (Replaces USS outdoor plaza)
  {
    num: 7,
    time: "18:45 – 21:00",
    startMin: 1125,
    endMin: 1260,
    postal: "018956 → 140161",
    originPostal: "018953",
    destQuery: "The Shoppes at Marina Bay Sands Singapore 018956",
    extraHomeUrl: "https://www.google.com/maps/dir/?api=1&origin=Bayfront+MRT+Station+Singapore&destination=Singapore+140161&travelmode=transit",
    mode: "walking",
    transitType: "mrt",
    coords: [103.858868, 1.284021],
    camera: { center: [103.858868, 1.284021], zoom: 16.2, pitch: 24, bearing: -16 },
    legColor: "#1E3A8A",
    legDashed: false,
    routeCoords: [
      [103.866034, 1.283878],
      [103.8612, 1.2835],
      [103.858868, 1.284021]
    ],
    photo: "./images/rain-7.jpg",
    photoFallback: "linear-gradient(135deg,#0f172a,#1e293b)",
    timing: {
      en: { commute: "10m + 35m home", stay: "85 min dinner", leg: "Return to The Shoppes · 10 min (Home via MRT ~35m)" },
      vi: { commute: "10p + 35p về", stay: "85p ăn tối", leg: "Về lại The Shoppes · 10p (Về nhà ~35p)" },
      id: { commute: "10m + 35m pulang", stay: "85 mnt makan malam", leg: "Kembali ke The Shoppes · 10m (Pulang ~35m)" },
      zh: { commute: "10 分 + 返程 35 分", stay: "晚餐 85 分钟", leg: "返回金沙商城 · 10 分钟（地铁返程约 35 分）" }
    },
    i18n: {
      en: {
        short: "Marina Bay Dinner",
        name: "Marina Bay Sands · Waterfront Dinner & Return",
        subtitle: "Sheltered bayfront dining, 20:00 skyline views, and direct underground MRT home",
        why: "Conclude the rainy-day circuit in warmth and style at The Shoppes at Marina Bay Sands—choosing between curated Singapore hawker classics at Rasapura Masters or refined waterfront dining—followed by direct dry underground MRT access back to Queenstown.",
        highlights: [
          "Flexible dinner options: Michelin-listed local stalls inside Rasapura Masters or sit-down bay-view restaurants.",
          "20:00 Marina Bay skyline & Spectra water-light show viewed from the sheltered waterfront overhang (weather permitting).",
          "Dry 20:25 departure: enter Bayfront MRT directly indoors → DT/EW Line back to 140161 by ~21:00."
        ],
        transit: "10 min sheltered link back to The Shoppes. At 20:25 enter Bayfront MRT indoors → DT Blue to Bugis / CC to Buona Vista → EW Green back to Queenstown (140161, ~35 min).",
        note: "Tap the Return button below when ready to head home—zero outdoor walking required until our final doorstep.",
        warn: false
      },
      vi: {
        short: "Ăn tối Marina Bay",
        name: "Marina Bay Sands · Ăn Tối Ven Vịnh & Về Nhà",
        subtitle: "Ẩm thực trong nhà sang trọng, ngắm đường chân trời vịnh Marina & về bằng MRT ngầm",
        why: "Khép lại ngày mưa thật ấm áp tại The Shoppes Marina Bay Sands—linh hoạt chọn ẩm thực Singapore tuyển chọn tại Rasapura Masters hoặc nhà hàng ven vịnh—rồi xuống thẳng ga MRT ngầm về Queenstown khô ráo.",
        highlights: [
          "Nhiều lựa chọn bữa tối: món ngon Singapore tuyển chọn tại Rasapura Masters hoặc nhà hàng ngắm vịnh.",
          "20:00 ngắm toàn cảnh Marina Bay lên đèn từ hành lang mái che ven nước.",
          "20:25 về thẳng nhà qua ga ngầm Bayfront MRT tới Queenstown (~35 phút)."
        ],
        transit: "10 phút quay lại The Shoppes. 20:25 xuống thẳng ga Bayfront → đổi tuyến về Queenstown (140161, ~35 phút).",
        note: "Chạm nút Về 140161 bên dưới khi sẵn sàng kết thúc buổi tối.",
        warn: false
      },
      id: {
        short: "Makan Malam MBS",
        name: "Marina Bay Sands · Makan Malam & Pulang",
        subtitle: "Santap malam berteduh, panorama teluk jam 20:00, dan MRT bawah tanah langsung pulang",
        why: "Tutup hari hujan dengan elegan di The Shoppes Marina Bay Sands—pilihan kuliner lokal kurasi di Rasapura Masters atau restoran tepi teluk—dilanjutkan akses MRT bawah tanah yang kering kembali ke Queenstown.",
        highlights: [
          "Pilihan makan malam lengkap: kuliner lokal ikonik di Rasapura Masters atau restoran pemandangan teluk.",
          "Panorama malam Marina Bay pukul 20:00 dari teras berteduh tepi air.",
          "Berangkat pulang jam 20:25 langsung dari stasiun bawah tanah Bayfront MRT (~35 mnt ke 140161)."
        ],
        transit: "10 mnt kembali ke The Shoppes. Jam 20:25 masuk Bayfront MRT → pindah jalur kembali ke Queenstown (140161, ~35 mnt).",
        note: "Ketuk tombol Pulang ke 140161 di bawah saat siap kembali.",
        warn: false
      },
      zh: {
        short: "金沙水岸晚餐",
        name: "滨海湾金沙 · 水岸晚餐与返程",
        subtitle: "全室内高品质晚餐、20:00 滨海湾夜景与地铁直达返程",
        why: "在金沙商城舒心收官全天行程：既可以在 Rasapura 食阁一站尝遍米其林推荐本地美食，也可以选一家落地窗海景餐厅坐下来好好聊；饭后直接从商场 B2 进 Bayfront 地铁站返程，全程几乎不淋一滴雨。",
        highlights: [
          "丰俭由人的室内晚餐：米其林推荐档口食阁或正餐水岸餐厅一步即达。",
          "20:00 在遮雨亲水廊台欣赏滨海湾金融区夜景灯光与水幕秀（视雨势）。",
          "20:25 从容返程：直接地下进 Bayfront 站乘地铁回女皇镇 140161（约 35 分钟，21:00 前到）。"
        ],
        transit: "从温室经遮雨连廊 10 分钟回金沙商城；20:25 室内直进 Bayfront 站换乘绿线回 140161（约 35 分钟）。",
        note: "准备返程时点下方「返程 140161」即可一键打开公共交通路线。",
        warn: false
      }
    }
  }
];
