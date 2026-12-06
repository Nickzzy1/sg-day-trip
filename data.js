// Singapore One-Day Private Guide (2026-12-06)
// Verified coordinates, official Singapore OneMap + Satellite basemaps, 4-language VIP editorial copy

window.SG_STORAGE = {
  get(key, fallback) {
    try {
      const v = window.localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  },
  set(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }
};

window.SG_MAP_STYLES = {
  minimal: {
    version: 8,
    name: "Editorial Soft Color (OneMap)",
    sources: {
      onemap: {
        type: "raster",
        tiles: ["https://www.onemap.gov.sg/maps/tiles/Default/{z}/{x}/{y}.png"],
        tileSize: 256,
        minzoom: 11,
        maxzoom: 19,
        attribution: "© Singapore Land Authority (OneMap)"
      }
    },
    layers: [{
      id: "onemap-soft",
      type: "raster",
      source: "onemap",
      paint: { "raster-saturation": -0.34, "raster-contrast": -0.06, "raster-brightness-min": 0.06 }
    }]
  },
  onemap: {
    version: 8,
    name: "Minimal Grey (OneMap Grey)",
    sources: {
      onemapGrey: {
        type: "raster",
        tiles: ["https://www.onemap.gov.sg/maps/tiles/Grey/{z}/{x}/{y}.png"],
        tileSize: 256,
        minzoom: 11,
        maxzoom: 19,
        attribution: "© Singapore Land Authority (OneMap)"
      }
    },
    layers: [{
      id: "onemap-grey",
      type: "raster",
      source: "onemapGrey",
      paint: { "raster-contrast": 0.04, "raster-brightness-min": 0.02 }
    }]
  },
  voyager: {
    version: 8,
    name: "Singapore OneMap Night",
    sources: {
      onemapNight: {
        type: "raster",
        tiles: ["https://www.onemap.gov.sg/maps/tiles/Night/{z}/{x}/{y}.png"],
        tileSize: 256,
        minzoom: 11,
        maxzoom: 19,
        attribution: "© Singapore Land Authority (OneMap)"
      }
    },
    layers: [{ id: "onemap-night", type: "raster", source: "onemapNight" }]
  },
  satellite: {
    version: 8,
    name: "Satellite Hybrid",
    sources: {
      esri: {
        type: "raster",
        tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"],
        tileSize: 256,
        maxzoom: 19,
        attribution: "© Esri World Imagery"
      },
      labels: {
        type: "raster",
        tiles: ["https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"],
        tileSize: 256,
        maxzoom: 19
      }
    },
    layers: [
      { id: "esri-sat", type: "raster", source: "esri" },
      { id: "sat-labels", type: "raster", source: "labels", paint: { "raster-opacity": 0.9 } }
    ]
  }
};

window.SG_START = {
  postal: "140161",
  coords: [103.803511, 1.291589],
  label: {
    en: "Start · Queenstown (140161)",
    vi: "Xuất phát · Queenstown (140161)",
    id: "Mulai · Queenstown (140161)",
    zh: "集合出发 · 女皇镇 (140161)"
  }
};

window.SG_ANCHORS = [
  {
    id: "home",
    kind: "home",
    postal: "140161",
    coords: [103.803511, 1.291589],
    destQuery: "Singapore 140161",
    chip: { en: "Home", vi: "Nhà nghỉ", id: "Penginapan", zh: "住处" },
    title: {
      en: "Your Stay · Queenstown",
      vi: "Chỗ ở · Queenstown",
      id: "Tempat Menginap · Queenstown",
      zh: "住处 · 女皇镇"
    },
    meta: {
      en: "SG 140161 · Start 09:30 & Return",
      vi: "SG 140161 · Xuất phát 09:30 & Về",
      id: "SG 140161 · Mulai 09:30 & Pulang",
      zh: "SG 140161 · 09:30 出发 & 返程终点"
    }
  },
  {
    id: "grab",
    kind: "office",
    postal: "138498",
    coords: [103.792935, 1.291748],
    destQuery: "Grab Headquarters 3 Media Close Singapore 138498",
    chip: { en: "Grab HQ", vi: "Grab HQ", id: "Grab HQ", zh: "Grab 总部" },
    title: {
      en: "Grab Headquarters · one-north",
      vi: "Trụ sở Grab · one-north",
      id: "Kantor Pusat Grab · one-north",
      zh: "Grab 总部 · one-north"
    },
    meta: {
      en: "SG 138498 · 3 Media Close",
      vi: "SG 138498 · 3 Media Close",
      id: "SG 138498 · 3 Media Close",
      zh: "SG 138498 · 3 Media Close"
    }
  }
];

window.SG_STOPS = [
  {
    num: 1,
    time: "10:15 – 11:00",
    startMin: 615,
    endMin: 660,
    postal: "141038",
    originPostal: "140161",
    destQuery: "Ya Kun Kaya Toast Margaret Market 38 Margaret Drive Singapore 141038",
    mode: "walking",
    transitType: "walk",
    coords: [103.804329, 1.297751],
    camera: { center: [103.804329, 1.297751], zoom: 16.0, pitch: 26, bearing: -10 },
    legColor: "#1B4D3E",
    legDashed: true,
    routeCoords: [
      [103.803511, 1.291589],
      [103.8054, 1.2943],
      [103.804329, 1.297751]
    ],
    photo: "./images/stop-1.jpg",
    photoFallback: "linear-gradient(135deg,#24342e,#14181f)",
    timing: {
      en: { commute: "12 min walk", stay: "35 min stay", leg: "Walk from 140161 via Queenstown · 12 min" },
      vi: { commute: "12p đi bộ", stay: "35p ăn sáng", leg: "Đi bộ từ 140161 qua Queenstown · 12 phút" },
      id: { commute: "12 mnt jalan", stay: "35 mnt sarapan", leg: "Jalan dari 140161 via Queenstown · 12 mnt" },
      zh: { commute: "步行 12 分钟", stay: "停留 35 分钟", leg: "从 140161 步行至 Margaret Market · 12 分钟" }
    },
    i18n: {
      en: {
        short: "Ya Kun Breakfast",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Singapore's 1944 morning ritual inside a restored 1956 heritage wet market",
        why: "Every Singaporean morning starts with kaya toast and sock-brewed kopi. Hosting it at Margaret Market—Singapore's only conserved 1956 SIT wet market, thoughtfully restored into an air-conditioned neighbourhood landmark—gives guests authentic local heritage just a 12-minute stroll from your stay, with zero tourist crowds.",
        highlights: [
          "Order Set A: paper-thin charcoal-toasted bread layered with fragrant pandan-coconut kaya and cold salted butter.",
          "Try the local pairing: crack two soft-boiled eggs, season with dark soy sauce and white pepper, and dip the toast.",
          "Enjoy the 1956 heritage market setting—customise your coffee with Kopi Siu Dai (less sweet) or Kopi C Kosong (evaporated milk, no sugar)."
        ],
        transit: "12 min relaxed walk north from 140161 along Commonwealth Ave & Margaret Dr to 38 Margaret Drive (141038), or a 4-minute ride.",
        note: "Open 07:30 – 19:00 on Sundays (#02-05). Wrap up breakfast around 11:00 to keep our midday Botanic Gardens & Red Star timing effortless.",
        warn: false,
        rain: "Margaret Market is fully enclosed and air-conditioned—stay dry over a second kopi if a morning shower passes."
      },
      vi: {
        short: "Bữa sáng Ya Kun",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Nghi thức bữa sáng chuẩn Singapore từ 1944 trong ngôi chợ di sản 1956",
        why: "Bữa sáng đậm chất Singapore nhất luôn bắt đầu bằng bánh mì nướng kaya và cà phê kopi phin vải. Margaret Market là ngôi chợ truyền thống năm 1956 duy nhất được bảo tồn và cải tạo có điều hòa mát mẻ—chỉ cách chỗ ở 12 phút đi bộ, rất gần gũi, sạch đẹp và không đông khách du lịch.",
        highlights: [
          "Gọi Set A kinh điển: bánh mì nướng giòn mỏng kẹp mứt dừa lá dứa kaya và lát bơ lạnh tan nhẹ.",
          "Ăn đúng điệu bản địa: thêm chút xì dầu đặc và tiêu trắng vào trứng lòng đào rồi chấm bánh mì.",
          "Trải nghiệm không gian chợ di sản 1956—gọi Kopi Siu Dai (ít đường) hoặc Kopi C Kosong (sữa tươi không đường)."
        ],
        transit: "Đi bộ thong thả 12 phút từ 140161 qua Commonwealth Ave & Margaret Dr tới 38 Margaret Drive (141038), hoặc đi xe 4 phút.",
        note: "Mở cửa Chủ nhật 07:30 – 19:00 (#02-05). Ăn sáng gọn gàng và rời đi khoảng 11:00 để kịp trọn lịch trình trưa.",
        warn: false,
        rain: "Margaret Market hoàn toàn trong nhà có điều hòa—nếu trời mưa có thể ngồi thưởng thức thêm ly kopi thật thoải mái."
      },
      id: {
        short: "Sarapan Ya Kun",
        name: "Ya Kun Kaya Toast · Margaret Market",
        subtitle: "Ritual sarapan klasik Singapura 1944 di pasar warisan 1956 yang direstorasi",
        why: "Pagi khas Singapura selalu dimulai dengan kaya toast dan kopi tradisional. Margaret Market adalah satu-satunya pasar bersejarah tahun 1956 yang dipugar menjadi ruang komunitas ber-AC—hanya 12 menit jalan kaki dari penginapan, autentik, tenang, dan jauh dari keramaian turis.",
        highlights: [
          "Pesan Set A: roti panggang renyah tipis berisi selai kaya pandan dan potongan mentega dingin.",
          "Cara makan lokal: bumbui telur setengah matang dengan kecap manis pekat dan lada putih, lalu celupkan roti.",
          "Nikmati nuansa bangunan warisan 1956—pesan Kopi Siu Dai (kurang manis) atau Kopi C Kosong (susu evaporasi tanpa gula)."
        ],
        transit: "Jalan santai 12 mnt ke utara dari 140161 lewat Commonwealth Ave & Margaret Dr ke 38 Margaret Drive (141038), atau naik mobil 4 mnt.",
        note: "Buka Minggu 07:30 – 19:00 (#02-05). Berangkat sekitar 11:00 agar jadwal Botanic Gardens & Red Star tetap pas.",
        warn: false,
        rain: "Margaret Market sepenuhnya indoor dan ber-AC—nyaman menunggu bila hujan pagi turun."
      },
      zh: {
        short: "亚坤早餐",
        name: "亚坤咖椰吐司 · Margaret Market",
        subtitle: "始于 1944 年的新加坡晨间仪式，落脚 1956 年保育老巴刹新地标",
        why: "最地道的新加坡早晨，一定从一份咖椰吐司和南洋咖啡开始。选在离住处仅步行 12 分钟的 Margaret Market——新加坡现存唯一完整保留的 1956 年古迹巴刹，改造为冷气舒适的社区地标，既有老南洋风情又避开游客扎堆，早起完全不用折腾换乘。",
        highlights: [
          "必点 Set A：薄脆炭烤吐司夹斑兰椰香咖椰酱与冰黄油，冷热交融。",
          "本地吃法：两颗半熟蛋淋黑酱油撒白胡椒，直接用吐司蘸着吃。",
          "顺便感受 1956 年保育建筑氛围；咖啡口令：少糖点 Kopi Siu Dai，无糖加淡奶点 Kopi C Kosong。"
        ],
        transit: "从 140161 向北轻松步行 12 分钟（经 Commonwealth Ave 与 Margaret Dr）即达 38 Margaret Drive（141038），打车仅 4 分钟。",
        note: "周日营业 07:30 – 19:00（#02-05）。约 11:00 用完早餐出发，中午及下午行程完全衔接顺畅。",
        warn: false,
        rain: "Margaret Market 为全室内冷气空间，遇晨间阵雨可安心坐着多喝一杯 Kopi。"
      }
    }
  },
  {
    num: 2,
    time: "11:00 – 12:25",
    startMin: 660,
    endMin: 745,
    postal: "257499 → 259569",
    originPostal: "141038",
    destQuery: "Bukit Timah Gate Singapore Botanic Gardens 257499",
    extraWalkUrl: "https://www.google.com/maps/dir/?api=1&origin=Singapore+257499&destination=Tanglin+Gate+Singapore+Botanic+Gardens+259569&travelmode=walking",
    mode: "transit",
    transitType: "mrt",
    coords: [103.814853, 1.322530],
    camera: { center: [103.8162, 1.3145], zoom: 14.8, pitch: 24, bearing: 6 },
    legColor: "#1B4D3E",
    legDashed: false,
    routeCoords: [
      [103.804329, 1.297751],
      [103.8060, 1.2945],
      [103.7902, 1.3072],
      [103.7962, 1.3122],
      [103.8068, 1.3201],
      [103.814853, 1.322530],
      [103.8162, 1.3155],
      [103.8165, 1.3115],
      [103.8178, 1.3075]
    ],
    photo: "./images/stop-2.jpg",
    photoFallback: "linear-gradient(135deg,#1b4d3e,#0f2920)",
    timing: {
      en: { commute: "10m Grab / 22m MRT", stay: "65 min walk", leg: "Grab 10m or EW → CC MRT · 22 min" },
      vi: { commute: "10p Grab / 22p MRT", stay: "65p tản bộ", leg: "Grab 10p hoặc MRT EW → CC · 22 phút" },
      id: { commute: "10m Grab / 22m MRT", stay: "65 mnt jalan", leg: "Grab 10m atau MRT EW → CC · 22 mnt" },
      zh: { commute: "打车 10 分 / 地铁 22 分", stay: "穿园 65 分钟", leg: "打车 10 分直达，或绿线换黄线 · 22 分钟" }
    },
    i18n: {
      en: {
        short: "Botanic Gardens",
        name: "Singapore Botanic Gardens",
        subtitle: "UNESCO World Heritage rainforest traverse, north to south",
        why: "Founded in 1859—older than modern Singapore itself—this is the country's only UNESCO World Heritage site and the birthplace of Southeast Asia's rubber trade. Entering at Bukit Timah Gate and walking straight south to Tanglin Gate covers the best landscapes in one continuous north-to-south walk.",
        highlights: [
          "Eco Lake & Palm Valley: sweeping tropical lawns shaded by century-old rain trees and giant palms.",
          "Primary Rainforest Boardwalk: a rare 6-hectare patch of original equatorial forest preserved right inside the city.",
          "Symphony Lake & Swan Lake: tranquil water views and colonial bandstands leading directly to the Tanglin exit."
        ],
        transit: "10 min Grab directly from Margaret Market to Bukit Timah Gate (saves 12 min), or walk 6 min to Queenstown MRT → EW (2 stops) → CC (3 stops) to Botanic Gardens MRT (257499). Exit Tanglin Gate (259569) by 12:25.",
        note: "Admission is free—skip the paid Orchid Garden today to keep a breezy 65-minute central traverse and exit Tanglin Gate right at 12:25.",
        warn: false,
        rain: "If a heavy downpour starts, step into the air-conditioned Cool House / Orchid Gallery or take a 10-minute ride straight to the National Museum."
      },
      vi: {
        short: "Vườn Bách Thảo",
        name: "Singapore Botanic Gardens",
        subtitle: "Di sản UNESCO đi xuyên rừng nhiệt đới từ cổng Bắc sang cổng Nam",
        why: "Thành lập từ năm 1859—lâu đời hơn cả nước Singapore hiện đại—đây là di sản thế giới UNESCO duy nhất của đảo quốc. Vào cổng Bắc (Bukit Timah) và tản bộ thẳng xuống cổng Nam (Tanglin) giúp ngắm trọn những góc đẹp nhất mà hoàn toàn không phải đi vòng lại.",
        highlights: [
          "Hồ Eco & Thung lũng Cọ: thảm cỏ nhiệt đới rộng lớn rợp bóng cây cổ thụ hơn trăm năm tuổi.",
          "Đường gỗ Rừng Mưa Nguyên Sinh: mảnh rừng xích đạo nguyên bản hiếm hoi ngay giữa lòng thành phố.",
          "Hồ Symphony & Hồ Thiên Nga: mặt nước phẳng lặng và kiến trúc cổ dẫn thẳng ra cổng Tanglin."
        ],
        transit: "Đi Grab 10 phút thẳng từ Margaret Market tới cổng Bắc (tiết kiệm 12 phút), hoặc đi bộ 6 phút ra ga Queenstown → MRT EW (2 trạm) → CC (3 trạm) tới Botanic Gardens (257499). Ra cổng Nam Tanglin (259569) đúng 12:25.",
        note: "Vào cửa miễn phí—bỏ qua Vườn Lan thu phí để tản bộ gọn gàng 65 phút theo trục chính và ra cổng đúng 12:25.",
        warn: false,
        rain: "Nếu mưa lớn, trú tại nhà kính Cool House hoặc gọi xe thẳng sang Bảo tàng Quốc gia Singapore."
      },
      id: {
        short: "Botanic Gardens",
        name: "Singapore Botanic Gardens",
        subtitle: "Taman warisan UNESCO—rute searah dari Pintu Utara ke Selatan",
        why: "Didirikan tahun 1859, taman ini adalah satu-satunya Situs Warisan Dunia UNESCO di Singapura. Masuk lewat Bukit Timah Gate dan berjalan lurus ke selatan hingga Tanglin Gate menghadirkan lanskap tropis terbaik dalam satu alur mulus tanpa bolak-balik.",
        highlights: [
          "Eco Lake & Palm Valley: hamparan hijau luas di bawah naungan pohon hujan berusia seabad.",
          "Primary Rainforest Boardwalk: potongan hutan hujan asli seluas 6 hektar yang terjaga di tengah kota.",
          "Symphony Lake & Swan Lake: danau tenang dan paviliun kolonial yang mengarah langsung ke pintu keluar Tanglin."
        ],
        transit: "Naik Grab 10 mnt dari Margaret Market ke Bukit Timah Gate (hemat 12 mnt), atau jalan 6 mnt ke MRT Queenstown → EW (2 stop) → CC (3 stop) ke Botanic Gardens (257499). Keluar Tanglin Gate (259569) tepat jam 12:25.",
        note: "Gratis masuk—lewati Orchid Garden berbayar agar rute 65 menit tetap santai dan keluar Tanglin Gate pukul 12:25.",
        warn: false,
        rain: "Bila hujan lebat, berteduh di galeri/kafe taman atau langsung naik mobil ke National Museum."
      },
      zh: {
        short: "新加坡植物园",
        name: "新加坡植物园（北进南出）",
        subtitle: "始建于 1859 年的 UNESCO 世界遗产，一路向南穿园不回头",
        why: "新加坡唯一的世界文化遗产，历史比新加坡建国还早一个世纪，更是当年东南亚橡胶产业的发源地。采用「北门进、南门出」的单向动线，走核心主轴把热带景观一次看完，完全不走回头路。",
        highlights: [
          "生态湖与棕榈谷：百年雨树遮荫的开阔草坪，感受「花园城市」的真正底色。",
          "原始热带雨林步道：藏在市中心的 6 公顷赤道原生雨林，高耸古树与木栈道层次极佳。",
          "交响乐湖与天鹅湖：静谧湖景配殖民时期音乐亭，顺路直接走出最南端 Tanglin Gate。"
        ],
        transit: "从 Margaret Market 直接打车 10 分钟到北门（立省 12 分钟），或步行 6 分钟至 Queenstown 站乘绿线 EW（2 站）换黄线 CC（3 站）至北门（257499）。12:25 准时从南门 Tanglin Gate（259569）出园。",
        note: "园区免费开放，今天不进收费胡姬花园，65 分钟走完精华中轴线，卡点 12:25 出南门。",
        warn: false,
        rain: "遇大雨可进园内室内兰花展馆/咖啡厅躲雨，或直接打车 10 分钟去国家博物馆。"
      }
    }
  },
  {
    num: 3,
    time: "12:25 – 13:20",
    startMin: 745,
    endMin: 800,
    postal: "179037",
    originPostal: "259569",
    destQuery: "Fort Canning Tree Tunnel Singapore 179037",
    mode: "transit",
    transitType: "bus",
    coords: [103.846312, 1.297295],
    camera: { center: [103.846312, 1.297295], zoom: 16.4, pitch: 28, bearing: 18 },
    legColor: "#0F766E",
    legDashed: false,
    routeCoords: [
      [103.8178, 1.3075],
      [103.8318, 1.3040],
      [103.8445, 1.2995],
      [103.846312, 1.297295]
    ],
    photo: "./images/stop-3.jpg",
    photoFallback: "linear-gradient(135deg,#1d4037,#14181f)",
    timing: {
      en: { commute: "22 min DD bus", stay: "30 min visit", leg: "Stop 13019 · Double-Decker 7 / 106 / 174 · 22 min" },
      vi: { commute: "22p xe 2 tầng", stay: "30p tham quan", leg: "Trạm 13019 · Xe 2 tầng 7 / 106 / 174 · 22 phút" },
      id: { commute: "22 mnt bus DD", stay: "30 mnt kunjungan", leg: "Halte 13019 · Bus Tingkat 7 / 106 / 174 · 22 mnt" },
      zh: { commute: "双层巴士 22 分钟", stay: "快游 30 分钟", leg: "13019 站 · 双层 7 / 106 / 174 路 · 22 分钟" }
    },
    i18n: {
      en: {
        short: "Fort Canning",
        name: "Fort Canning Hill & Tree Tunnel",
        subtitle: "14th-century royal hill reached via a scenic Orchard Road double-decker ride",
        why: "Long before skyscrapers lined Marina Bay, Fort Canning was Bukit Larangan—the Forbidden Hill of 14th-century Malay royalty—and later the British Far East command bunker in WWII. Taking a double-decker bus (7, 106, or 174) from Tanglin down Orchard Road turns this transfer into a breezy upper-deck city sightseeing ride straight to the hill.",
        highlights: [
          "Upper-Deck Sightseeing Ride: grab the front row upstairs on Bus 7, 106, or 174 for sweeping views of Tanglin's embassy greenery and Orchard Road's festive December streetscape.",
          "The Tree Tunnel: a sunken spiral staircase framing a glowing circular canopy of rain-tree foliage overhead.",
          "Sang Nila Utama Garden & Spice Garden: Javanese split gates, reflection pools, and nutmeg/clove vines on Raffles' 1822 site."
        ],
        transit: "Walk 4 min from Tanglin Gate to Napier Stn Exit 1 (Bus Stop 13019) → board the next Double-Decker (check 'DD' in Singabus/MyTransport) on Bus 7, 106, 174, or 123 → alight at Dhoby Ghaut Stn (~22 min) and take the underpass straight to the Tree Tunnel.",
        note: "Hard cutoff 13:20: if the Tree Tunnel queue exceeds 15 min, shoot from the upper rim and stroll the gardens instead. Relaxed option: skip Fort Canning and stay on Double-Decker 174 past Dhoby Ghaut via Hill St & Clarke Quay straight to Chinatown for Red Star.",
        warnTag: "Leave by 13:20",
        warn: true,
        rain: "Walk 3 minutes indoors to the National Museum of Singapore (architectural rotunda & cool galleries) or Funan Mall."
      },
      vi: {
        short: "Fort Canning",
        name: "Đồi Fort Canning & Giếng Trời Cây Xanh",
        subtitle: "Ngọn đồi hoàng gia thế kỷ 14 — kết hợp trải nghiệm xe buýt 2 tầng dọc Orchard",
        why: "Trước khi vịnh Marina có các tòa nhà chọc trời, Fort Canning từng là cung điện của các vị vua Mã Lai thế kỷ 14 và hầm chỉ huy thời Thế chiến II. Đi xe buýt 2 tầng tuyến 7, 106 hoặc 174 từ cổng Tanglin chạy dọc đại lộ Orchard biến chặng di chuyển thành tour ngắm phố tuyệt đẹp.",
        highlights: [
          "Ngắm phố từ tầng 2 hàng đầu: đi xe buýt 2 tầng 7 / 106 / 174 qua khu Tanglin xanh mát và đại lộ Orchard rực rỡ mùa lễ hội tháng 12.",
          "Tree Tunnel: cầu thang xoắn ốc nhìn thẳng lên vòm cây xanh hình tròn cực ấn tượng.",
          "Vườn Sang Nila Utama & Vườn Gia Vị: cổng đá kiểu Java, hồ nước và vườn gia vị từ năm 1822."
        ],
        transit: "Từ Tanglin Gate đi bộ 4 phút ra trạm Napier Stn Exit 1 (Mã trạm 13019) → bắt chuyến xe 2 tầng (xem ký hiệu 'DD') tuyến 7, 106, 174 hoặc 123 → xuống ga Dhoby Ghaut (~22 phút), đi hầm bộ sang thẳng Tree Tunnel.",
        note: "Mốc rời đi 13:20: nếu Tree Tunnel xếp hàng quá 15 phút thì chụp từ trên và dạo vườn. Hoặc bỏ qua Fort Canning, ngồi tiếp xe 2 tầng 174 qua Hill St & Clarke Quay thẳng tới Chinatown ăn Red Star.",
        warnTag: "Rời lúc 13:20",
        warn: true,
        rain: "Đi bộ 3 phút vào Bảo tàng Quốc gia Singapore (National Museum) có mái vòm rất đẹp và điều hòa mát."
      },
      id: {
        short: "Fort Canning",
        name: "Fort Canning Hill & Tree Tunnel",
        subtitle: "Bukit kerajaan abad ke-14 dengan perjalanan bus tingkat menyusuri Orchard Road",
        why: "Jauh sebelum gedung pencakar langit berdiri, Fort Canning adalah Bukit Larangan—pusat kerajaan Melayu abad ke-14 sekaligus markas Perang Dunia II. Naik bus tingkat (7, 106, atau 174) dari Tanglin menyusuri Orchard Road menjadikan perjalanan ini tur kota mini dari dek atas.",
        highlights: [
          "Tur Kota dari Dek Atas: pilih kursi baris depan lantai 2 pada Bus 7 / 106 / 174 untuk menikmati rindangnya Tanglin dan suasana meriah Orchard Road bulan Desember.",
          "Tree Tunnel: tangga spiral bawah tanah yang membingkai kanopi pohon raksasa menghadap langit.",
          "Sang Nila Utama & Spice Garden: gerbang candi bergaya Jawa, kolam refleksi, dan kebun rempah 1822."
        ],
        transit: "Jalan 4 mnt dari Tanglin Gate ke halte Napier Stn Exit 1 (Kode 13019) → naik bus tingkat berikutnya (cek label 'DD') nomor 7, 106, 174, atau 123 → turun di Dhoby Ghaut Stn (~22 mnt), lalu lewat terowongan langsung ke Tree Tunnel.",
        note: "Batas berangkat 13:20: jika antrean Tree Tunnel >15 menit, foto dari atas saja. Opsi lebih santai: lewati Fort Canning dan terus naik Bus Tingkat 174 lewat Hill St & Clarke Quay langsung ke Chinatown.",
        warnTag: "Pergi 13:20",
        warn: true,
        rain: "Berjalan 3 menit ke dalam National Museum of Singapore atau Funan Mall yang ber-AC."
      },
      zh: {
        short: "福康宁树洞",
        name: "福康宁山与网红树洞",
        subtitle: "14 世纪古马来王宫遗址，顺路坐双层巴士二层纵览乌节路",
        why: "在滨海湾高楼出现之前，福康宁山曾是 14 世纪新加坡古王室的「禁山」，也是二战远东司令部所在。从植物园南门搭 7 / 106 / 174 路双层巴士沿乌节路一路开往多美歌，相当于免费体验一段视野绝佳的城市观光巴士。",
        highlights: [
          "双层巴士二层前排观光：7 / 106 / 174 路双层率极高，穿过 Tanglin 绿荫区与 12 月节日氛围拉满的乌节路，出片又舒服。",
          "网红树洞旋转楼梯：向下步入圆形天井，仰拍极具张力的热带巨树穹顶。",
          "桑尼拉乌他玛花园与山顶香料园：爪哇式石雕善恶门、静水倒影与 1822 年莱佛士香料园原址。"
        ],
        transit: "植物园南门步行 4 分钟至 Napier Stn Exit 1 车站（站号 13019）→ 挑下一班标「DD」的双层 7 / 106 / 174 / 123 路 → 坐至 Dhoby Ghaut Stn（多美歌站，约 22 分钟），过马路走地下通道直通树洞。",
        note: "硬卡点 13:20 离开：树洞排队超 15 分钟直接外围仰拍不死等。更松弛备选：跳过福康宁，直接坐 174 路双层不下车，经禧街彩色旧警察局与克拉码头直达牛车水吃红星。",
        warnTag: "13:20 必走",
        warn: true,
        rain: "步行 3 分钟即可转入「新加坡国家博物馆」看建筑穹顶与展馆，或进 Funan 商场。"
      }
    }
  },
  {
    num: 4,
    time: "13:20 – 15:00",
    startMin: 800,
    endMin: 900,
    postal: "160054",
    originPostal: "179037",
    destQuery: "Red Star Restaurant 54 Chin Swee Road Singapore 160054",
    mode: "transit",
    transitType: "mrt",
    coords: [103.841171, 1.287459],
    camera: { center: [103.841171, 1.287459], zoom: 16.4, pitch: 26, bearing: -14 },
    legColor: "#005EC4",
    legDashed: false,
    routeCoords: [
      [103.846312, 1.297295],
      [103.8443, 1.2925],
      [103.843525, 1.284166],
      [103.841171, 1.287459]
    ],
    photo: "./images/stop-4.jpg",
    photoFallback: "linear-gradient(135deg,#4a1d1d,#14181f)",
    timing: {
      en: { commute: "5m Grab / 18m MRT", stay: "80 min lunch", leg: "Grab 5m direct (or DT Blue 1 stop · 18m)" },
      vi: { commute: "5p Grab / 18p MRT", stay: "80p ăn trưa", leg: "Grab 5p thẳng tới sảnh (hoặc MRT DT 1 trạm)" },
      id: { commute: "5m Grab / 18m MRT", stay: "80 mnt makan", leg: "Grab 5m langsung (atau MRT DT 1 stop · 18m)" },
      zh: { commute: "打车 5 分 / 地铁 18 分", stay: "用餐 80 分钟", leg: "推荐 Grab 5 分钟直达（或蓝线 DT 1 站）" }
    },
    i18n: {
      en: {
        short: "Red Star Dim Sum",
        name: "Red Star Restaurant · Heritage Dim Sum",
        subtitle: "One of Singapore's last surviving 1974 pushcart Cantonese halls",
        why: "Founded in 1974 by Singapore's legendary 'Four Heavenly Kings' of Cantonese cuisine, Red Star sits on the 7th floor of a Chinatown HDB block. Unlike modern QR-code eateries, veteran aunties still wheel steaming bamboo carts across a red-and-gold banquet hall.",
        highlights: [
          "Pushcart theatre: lift the lids on passing carts for piping-hot har gow (prawn dumplings), siew mai, and char siew bao.",
          "Old-school favourites: order crispy yam puffs (wu gok), freshly baked egg tarts, and steamed cheong fun.",
          "Atmospheric rest: a lively, authentic Chinatown lunch where everyone can recharge in cool air-conditioning."
        ],
        transit: "Recommended: 5-min Grab directly from Fort Canning to Blk 54 Chin Swee Rd (seated by 13:30!). Or walk 7 min to Fort Canning MRT → DT Blue (1 stop) to Chinatown → 7 min walk.",
        note: "Pushcart cutoff is ~14:00 (lunch closes 15:00). Being seated by 13:30 gets us the full pushcart wave—and from 15:00 onward, the entire afternoon & sunset schedule stays 100% on track.",
        warnTag: "14:00 cart cutoff",
        warn: true,
        rain: "Completely indoor heritage banquet hall—an ideal midday rain shelter. Take a 5-minute ride from Fort Canning if pouring."
      },
      vi: {
        short: "Dim Sum Red Star",
        name: "Nhà hàng Red Star · Dim Sum Xe Đẩy 1974",
        subtitle: "Một trong những đại sảnh dim sum xe đẩy truyền thống cuối cùng tại Singapore",
        why: "Thành lập năm 1974 bởi 'Tứ Đại Thiên Vương' ẩm thực Quảng Đông của Singapore, Red Star nằm trên tầng 7 một khu chung cư cũ gần Chinatown. Giữa thời đại gọi món bằng mã QR, nơi đây vẫn giữ nguyên trải nghiệm các cô đẩy xe hấp tre nghi ngút khói đi từng bàn.",
        highlights: [
          "Trải nghiệm xe đẩy cổ điển: chọn tận tay há cảo tôm, xíu mại, bánh bao xá xíu nóng hổi ngay tại bàn.",
          "Món nên thử: bánh khoai môn chiên giòn (wu gok), bánh trứng nướng và bánh cuốn tôm hấp.",
          "Không khí giao lưu: đại sảnh đỏ vàng cổ điển rất hợp ngồi ăn trưa, trò chuyện và nghỉ mát giữa ngày."
        ],
        transit: "Khuyên dùng: đi Grab 5 phút thẳng từ Fort Canning tới Blk 54 Chin Swee Rd (ngồi bàn trước 13:30). Hoặc MRT xanh dương DT (1 trạm) tới Chinatown rồi đi bộ 7 phút.",
        note: "Xe đẩy nghỉ khoảng 14:00 (đóng cửa 15:00). Ngồi bàn trước 13:30 ăn thoải mái tới 15:00—từ 15:00 trở đi toàn bộ lịch trình chiều & hoàng hôn giữ nguyên 100%.",
        warnTag: "Xe đẩy nghỉ 14:00",
        warn: true,
        rain: "Hoàn toàn trong nhà—điểm trú mưa lý tưởng! Trời mưa có thể bắt xe 5 phút từ Fort Canning qua."
      },
      id: {
        short: "Dim Sum Red Star",
        name: "Red Star Restaurant · Dim Sum Klasik 1974",
        subtitle: "Salah satu aula dim sum kereta dorong autentik terakhir di Singapura",
        why: "Didirikan tahun 1974 oleh empat maestro kuliner Kanton Singapura, Red Star berada di lantai 7 blok HDB dekat Chinatown. Di tengah restoran modern, tempat ini masih mempertahankan tradisi kereta dorong uap klasik di aula jamuan bergaya retro.",
        highlights: [
          "Teater kereta dorong: pilih langsung hakau udang, siomay, dan bakpao hangat langsung dari kereta.",
          "Menu andalan: talas goreng renyah (wu gok), egg tart panggang, dan cheong fun kukus.",
          "Istirahat siang nyaman: makan bersama yang hangat dan autentik sambil mendinginkan diri di dalam ruangan."
        ],
        transit: "Disarankan: Grab 5 menit langsung dari Fort Canning ke Blk 54 Chin Swee Rd (duduk jam 13:30). Atau MRT Biru DT (1 stop) ke Chinatown lalu jalan 7 menit.",
        note: "Kereta dim sum berhenti ~14:00 (tutup 15:00). Duduk sebelum 13:30 memberi waktu santai hingga 15:00—setelah itu seluruh jadwal sore & sunset tetap 100% sesuai rencana.",
        warnTag: "Batas kereta 14:00",
        warn: true,
        rain: "100% indoor—tempat berteduh paling nyaman. Jika hujan deras, naik mobil 5 menit dari Fort Canning."
      },
      zh: {
        short: "红星酒家饮茶",
        name: "红星酒家 Red Star · 1974 怀旧推车点心",
        subtitle: "新加坡硕果仅存的传统手推车粤式大酒楼",
        why: "由 1974 年新加坡粤菜「四大天王」创办，藏在牛车水组屋七楼。如今全岛几乎都改成扫码点餐，这里仍保留着阿姨推着冒热气的竹笼餐车满场穿梭的旧日盛景，接待远道而来的朋友极具记忆点。",
        highlights: [
          "沉浸式推车饮茶：现场拦车揭盖，现点虾饺、烧卖、凤爪与叉烧包，烟火气十足。",
          "必点招牌：蜂巢芋角、酥皮蛋挞与现拉鲜虾肠粉，老广手艺扎实。",
          "午间舒适歇脚：全室内冷气大酒楼，热闹敞亮，适合大家边喝茶聊天边恢复体力。"
        ],
        transit: "强烈建议从福康宁直接打 Grab 5 分钟直达 54 Chin Swee Rd 楼下（13:30 前稳稳落座）；或乘蓝线 DT（1 站）至 Chinatown 步行 7 分钟。",
        note: "关键节点：手推车约 14:00 收车（午市 15:00 结束）。13:30 前落座即可完整体验推车，15:00 吃完后整个下午与圣淘沙日落 100% 恢复原计划。",
        warnTag: "14:00 收推车",
        warn: true,
        rain: "全室内老字号大酒楼，完全不受雨天影响；大雨可直接从福康宁打车 5 分钟直达楼下。"
      }
    }
  },
  {
    num: 5,
    time: "15:00 – 16:30",
    startMin: 900,
    endMin: 990,
    postal: "169588 → 163009 → 160056",
    originPostal: "160054",
    destQuery: "Singapore 169588",
    extraWalkUrl: "https://www.google.com/maps/dir/?api=1&origin=Singapore+169588&destination=Singapore+160056&waypoints=Singapore+163009&travelmode=walking",
    mode: "walking",
    transitType: "walk",
    coords: [103.834289, 1.284089],
    camera: { center: [103.8335, 1.2862], zoom: 15.8, pitch: 24, bearing: 10 },
    legColor: "#475569",
    legDashed: true,
    routeCoords: [
      [103.841171, 1.287459],
      [103.830071, 1.289610],
      [103.830280, 1.286427],
      [103.834289, 1.284089]
    ],
    photo: "./images/stop-5.jpg",
    photoFallback: "linear-gradient(135deg,#334155,#14181f)",
    timing: {
      en: { commute: "22 min walk", stay: "68 min explore", leg: "Walk 10m coffee + 12m Tiong Bahru · 22 min" },
      vi: { commute: "22p đi bộ", stay: "68p dạo phố", leg: "Đi bộ 10p cà phê + 12p phố cổ · 22 phút" },
      id: { commute: "22 mnt jalan", stay: "68 mnt jelajah", leg: "Jalan 10m kopi + 12m Tiong Bahru · 22 mnt" },
      zh: { commute: "步行 22 分钟", stay: "逛拍 68 分钟", leg: "步行 10 分喝咖啡 + 12 分进中峇鲁 · 22 分钟" }
    },
    i18n: {
      en: {
        short: "Tiong Bahru Walk",
        name: "169588 Coffee & Tiong Bahru Architecture Walk",
        subtitle: "Where 1930s Art Deco housing meets modern skyline HDBs",
        why: "Beyond postcards, Singapore's true social miracle is public housing—home to over 80% of residents. This slow afternoon walk pairs a neighbourhood homemade coffee stop with a side-by-side look at sleek 40-storey modern HDBs (163009) and Singapore's oldest 1930s white Streamline Moderne flats in Tiong Bahru (160056).",
        highlights: [
          "169588 Homemade Coffee: an unhurried neighbourhood pause to digest dim sum over craft brews.",
          "Old vs. New HDB contrast: walk past landscaped high-rise public housing (163009) into low-rise curved Art Deco balconies along Eng Hoon Street.",
          "Local street texture: spot Yip Yew Chong's heritage murals, spiral back staircases, indie bakeries, and Tiong Bahru Market."
        ],
        transit: "Walk ~10 min from Red Star to 169588 Coffee → leisurely 12 min stroll through Boon Tiong modern HDBs (163009) into Tiong Bahru Estate (160056).",
        note: "Great afternoon pace—plenty of shaded arcades, boutique shops, and quiet photo corners without tourist crowds.",
        warn: false,
        rain: "Link seamlessly under sheltered HDB walkways or unwind inside Tiong Bahru Bakery, Flock Cafe, or Tiong Bahru Plaza."
      },
      vi: {
        short: "Phố cổ Tiong Bahru",
        name: "Cà phê 169588 & Dạo Kiến Trúc Tiong Bahru",
        subtitle: "Nơi chung cư Art Deco thập niên 1930 giao thoa khu HDB hiện đại",
        why: "Điều đặc biệt nhất của đời sống Singapore là hệ thống nhà ở xã hội HDB—nơi hơn 80% người dân sinh sống. Chuyến tản bộ buổi chiều kết nối quán cà phê địa phương, khu HDB cao tầng xanh mát (163009) và khu chung cư trắng Art Deco cổ nhất Singapore tại Tiong Bahru (160056).",
        highlights: [
          "Cà phê 169588: nghỉ chân nhẹ nhàng sau bữa trưa dim sum với ly cà phê thủ công.",
          "Kiến trúc HDB xưa & nay: đối chiếu khu nhà cao tầng hiện đại và các ban công bo cong trắng tinh thập niên 1930 dọc phố Eng Hoon.",
          "Nhịp sống bản địa: ngắm tranh tường di sản, cầu thang xoắn cổ, tiệm bánh thủ công và chợ Tiong Bahru."
        ],
        transit: "Từ Red Star đi bộ ~10 phút sang 169588 → tản bộ 12 phút qua khu HDB 163009 vào trung tâm phố cổ Tiong Bahru (160056).",
        note: "Nhịp đi rất thư thái, nhiều hành lang rợp bóng và góc chụp ảnh đẹp ít khách du lịch.",
        warn: false,
        rain: "Đi dưới hành lang mái che nối liền các tòa HDB hoặc ngồi tại Tiong Bahru Bakery / Tiong Bahru Plaza."
      },
      id: {
        short: "Tiong Bahru Walk",
        name: "Kopi 169588 & Jalan Arsitektur Tiong Bahru",
        subtitle: "Perpaduan hunian Art Deco 1930-an dan apartemen HDB modern",
        why: "Keajaiban sosial Singapura yang sesungguhnya adalah perumahan publik HDB—rumah bagi lebih dari 80% warganya. Jalan santai sore ini memadukan kopi lokal dengan kontras langsung antara HDB modern 40 lantai (163009) dan blok Art Deco putih tertua Singapura di Tiong Bahru (160056).",
        highlights: [
          "169588 Homemade Coffee: jeda santai selepas dim sum dengan racikan kopi rumahan.",
          "Kontras HDB Lama & Baru: berjalan dari blok modern hijau (163009) menuju balkon melengkung putih 1930-an di Eng Hoon Street.",
          "Nuansa lokal autentik: temukan mural warisan, tangga spiral klasik, bakery artisanal, dan Tiong Bahru Market."
        ],
        transit: "Jalan ~10 mnt dari Red Star ke 169588 → lanjut jalan santai 12 mnt lewat HDB modern 163009 menuju Tiong Bahru (160056).",
        note: "Ritme sore yang santai dengan banyak koridor teduh dan sudut foto unik tanpa keramaian turis.",
        warn: false,
        rain: "Manfaatkan jalur beratap antar blok HDB atau bersantai di Tiong Bahru Bakery / Tiong Bahru Plaza."
      },
      zh: {
        short: "中峇鲁漫步",
        name: "169588 手作咖啡与中峇鲁建筑漫步",
        subtitle: "从现代高楼组屋走进 1930 年代白色 Art Deco 老社区",
        why: "真正读懂新加坡，要看超过 80% 本地人居住的组屋文化。这段午后慢步先在社区小店喝杯咖啡，再一路穿过现代 40 层花园组屋（163009），走进新加坡最早的 1930 年代白色流线型 Art Deco 老组屋区中峇鲁（160056），新旧对照极有故事感。",
        highlights: [
          "169588 手作咖啡：午饭后舒缓节奏，品一杯本地社区宝藏手冲/拿铁。",
          "新旧组屋同框：从现代化高楼社区一路走进 Eng Hoon Street 的弧形阳台、圆窗与外置旋转楼梯。",
          "社区人文质感：打卡叶耀宗怀旧壁画、中峇鲁老面包房（Tiong Bahru Bakery）与本地巴刹。"
        ],
        transit: "红星酒家步行约 10 分钟至 169588 咖啡 → 经现代组屋区 163009 步行约 12 分钟进入中峇鲁老社区（160056）。",
        note: "午后最松弛的一段城市漫步，街角建筑与咖啡店都很出片且不拥挤。",
        warn: false,
        rain: "组屋底层连廊可遮雨穿行，也可直接坐进 Tiong Bahru Bakery 或中峇鲁广场。"
      }
    }
  },
  {
    num: 6,
    time: "16:30 – 17:45",
    startMin: 990,
    endMin: 1065,
    postal: "098585",
    originPostal: "160056",
    destQuery: "VivoCity NTUC FairPrice Xtra Singapore 098585",
    mode: "transit",
    transitType: "mrt",
    coords: [103.822954, 1.264371],
    camera: { center: [103.822954, 1.264371], zoom: 15.8, pitch: 26, bearing: -8 },
    legColor: "#9900AA",
    legDashed: false,
    routeCoords: [
      [103.834289, 1.284089],
      [103.8336, 1.2884],
      [103.839294, 1.281383],
      [103.821573, 1.265499],
      [103.822954, 1.264371]
    ],
    photo: "./images/stop-6.jpg",
    photoFallback: "linear-gradient(135deg,#3b235a,#14181f)",
    timing: {
      en: { commute: "26 min transit", stay: "50 min haul", leg: "TE Brown → NE Purple · 26 min" },
      vi: { commute: "26p tàu MRT", stay: "50p mua đồ", leg: "Nâu TE → Tím NE · 26 phút" },
      id: { commute: "26 mnt MRT", stay: "50 mnt belanja", leg: "Cokelat TE → Ungu NE · 26 mnt" },
      zh: { commute: "通勤 26 分钟", stay: "采购 50 分钟", leg: "棕线 TE 换紫线 NE · 26 分钟" }
    },
    i18n: {
      en: {
        short: "VivoCity Haul",
        name: "VivoCity · FairPrice Xtra Picnic Provisions",
        subtitle: "The insider's stop for fresh sunset picnic fare before crossing to Sentosa",
        why: "Designed by Japanese architect Toyo Ito, VivoCity is Singapore's largest waterfront mall and the direct gateway to Sentosa. Stopping at its flagship FairPrice Xtra hypermarket lets everyone pick their favourite fresh sushi, tropical fruit, roast dishes, and cold drinks at local supermarket prices—far better than beachfront kiosks.",
        highlights: [
          "Curate a shared beach feast: fresh sashimi & sushi platters, hot rotisserie chicken, cut mangoes/melons, and chilled drinks.",
          "Pick up picnic essentials: wet wipes, napkins, and a small trash bag so our beach setup stays effortless and clean.",
          "Direct Sentosa gateway: ride the escalator straight to Level 3 for the Sentosa Express monorail."
        ],
        transit: "Walk 8 min to Havelock MRT → TE Brown Line (1 stop) to Outram Park → NE Purple Line (1 stop) to HarbourFront, exiting directly inside VivoCity.",
        note: "Budget 50 minutes here so everyone can browse unhurriedly and still reach Siloso Beach well ahead of sunset.",
        warn: false,
        rain: "If heavy rain hits around 17:30, VivoCity doubles as our seamless Plan B—enjoy waterfront dining and Sentosa skyline views right indoors."
      },
      vi: {
        short: "Siêu thị VivoCity",
        name: "VivoCity · Chuẩn bị đồ Picnic tại FairPrice Xtra",
        subtitle: "Bí quyết mua đồ ăn tươi ngon giá siêu thị trước khi qua đảo Sentosa",
        why: "VivoCity là trung tâm thương mại ven biển lớn nhất Singapore và là cửa ngõ đi thẳng sang Sentosa. Ghé đại siêu thị FairPrice Xtra giúp cả nhóm tự chọn sushi tươi, gà quay, trái cây nhiệt đới và đồ uống lạnh với chất lượng và giá hợp lý hơn hẳn mua ngoài bãi biển.",
        highlights: [
          "Chọn tiệc picnic theo sở thích: sushi tươi, gà nướng nóng, xoài/dưa cắt sẵn và bia/nước giải khát lạnh.",
          "Đừng quên đồ tiện ích: khăn ướt, giấy ăn và túi rác nhỏ để buổi picnic thật gọn gàng.",
          "Kết nối thẳng ra đảo: mua xong đi thang cuốn thẳng lên tầng 3 bắt tàu Sentosa Express."
        ],
        transit: "Đi bộ 8 phút ra ga Havelock → tuyến Nâu TE (1 trạm) tới Outram Park → tuyến Tím NE (1 trạm) tới HarbourFront (vào thẳng VivoCity).",
        note: "Dành 50 phút mua sắm thoải mái để vẫn kịp ra bãi biển Siloso đón ánh hoàng hôn đẹp nhất.",
        warn: false,
        rain: "Nếu 17:30 mưa lớn, VivoCity là phương án B hoàn hảo để ăn tối và ngắm vịnh ngay trong nhà."
      },
      id: {
        short: "Belanja VivoCity",
        name: "VivoCity · Belanja Piknik di FairPrice Xtra",
        subtitle: "Trik lokal menyiapkan hidangan piknik segar sebelum menyeberang ke Sentosa",
        why: "VivoCity adalah mal tepi laut terbesar di Singapura sekaligus gerbang langsung menuju Sentosa. Mampir ke hypermarket FairPrice Xtra memungkinkan semua orang memilih sushi segar, ayam panggang, buah tropis, dan minuman dingin dengan harga supermarket—jauh lebih beragam dari kios pantai.",
        highlights: [
          "Rangkai menu piknik bersama: sushi segar, ayam panggang hangat, buah potong tropis, dan minuman dingin.",
          "Perlengkapan praktis: siapkan tisu basah dan kantong sampah agar piknik tetap bersih dan nyaman.",
          "Akses langsung ke Sentosa: naik eskalator ke Lantai 3 menuju stasiun monorel Sentosa Express."
        ],
        transit: "Jalan 8 mnt ke MRT Havelock → Jalur Cokelat TE (1 stop) ke Outram Park → Jalur Ungu NE (1 stop) ke HarbourFront (langsung masuk VivoCity).",
        note: "Alokasikan 50 menit agar belanja tetap santai dan tiba di Pantai Siloso sebelum matahari terbenam.",
        warn: false,
        rain: "Jika hujan deras sekitar 17:30, VivoCity siap menjadi Plan B untuk makan malam dengan pemandangan pelabuhan."
      },
      zh: {
        short: "怡丰城补给",
        name: "VivoCity 怡丰城 · FairPrice Xtra 野餐采购",
        subtitle: "进岛前的地道补给站，用超市品质与价格备齐海滩日落晚餐",
        why: "由日本建筑大师伊东丰雄设计的 VivoCity 是新加坡最大海滨商场，也是直通圣淘沙的门户。在楼下超大 FairPrice Xtra 采购熟食、刺身寿司、切盒热带水果与冰饮，比圣淘沙岛上选择丰富得多、性价比也高得多。",
        highlights: [
          "自选海滩野餐大餐：新鲜寿司拼盘、热烤鸡、切盒热带水果、本地零食与冰饮。",
          "顺手备齐小物：湿巾、纸巾与小垃圾袋，海滩用餐干净省心。",
          "无缝衔接进岛：买完直接乘扶梯上 3 楼，搭乘圣淘沙捷运（Sentosa Express）跨海。"
        ],
        transit: "步行 8 分钟至 Havelock 站 → 棕线 TE（1 站）至 Outram Park → 换紫线 NE（1 站）至 HarbourFront 站，出站直通商场。",
        note: "预留 50 分钟从容采买，确保在黄金日落前抵达海滩。",
        warn: false,
        rain: "若 17:30 突降大雨，可直接在 VivoCity 室内用海景晚餐并看圣淘沙对岸夜景。"
      }
    }
  },
  {
    num: 7,
    time: "17:45 – 19:20",
    startMin: 1065,
    endMin: 1160,
    postal: "099538",
    originPostal: "098585",
    destQuery: "Siloso Beach Sentosa Singapore 099538",
    mode: "transit",
    transitType: "monorail",
    coords: [103.813328, 1.254367],
    camera: { center: [103.813328, 1.254367], zoom: 16.0, pitch: 28, bearing: -24 },
    legColor: "#B45309",
    legDashed: false,
    routeCoords: [
      [103.822954, 1.264371],
      [103.8215, 1.2572],
      [103.8180, 1.2520],
      [103.813328, 1.254367]
    ],
    photo: "./images/stop-7.jpg",
    photoFallback: "linear-gradient(135deg,#7c2d12,#14181f)",
    timing: {
      en: { commute: "20 min monorail", stay: "75 min sunset", leg: "Sentosa Express + Free Shuttle · 20 min" },
      vi: { commute: "20p tàu đảo", stay: "75p hoàng hôn", leg: "Sentosa Express + Xe miễn phí · 20 phút" },
      id: { commute: "20 mnt monorel", stay: "75 mnt sunset", leg: "Sentosa Express + Shuttle gratis · 20 mnt" },
      zh: { commute: "进岛 20 分钟", stay: "日落 75 分钟", leg: "圣淘沙捷运 + 免费海滩接驳车 · 20 分钟" }
    },
    i18n: {
      en: {
        short: "Siloso Sunset",
        name: "Siloso Beach · Golden Hour Picnic",
        subtitle: "Sea breeze, Singapore Strait horizon, and a laid-back island sunset",
        why: "After a full day of gardens, heritage halls, and city neighbourhoods, ending on an island coastline shifts the pace completely. Siloso faces west across the Singapore Strait—dotted with anchored vessels glowing gold as the sun drops between 18:50 and 19:10.",
        highlights: [
          "Unpack the VivoCity spread along the clean beachfront steps or soft sand as the afternoon heat fades.",
          "Watch the golden-hour light shift across palm silhouettes and the busy maritime horizon of the Singapore Strait.",
          "Unwind with unhurried conversation—75 generous minutes with nothing to rush."
        ],
        transit: "From VivoCity Level 3 take Sentosa Express to Beach Station → hop on the free Beach Shuttle (or walk 8 min) straight onto Siloso Beach.",
        note: "December sunset peaks around 18:50–19:10. Evenings are breezy and pleasant right after sundown.",
        warn: false,
        rain: "Step right under sheltered beachfront dining decks (Coastes / Ola Beach Club) or head early to Resorts World's covered promenade."
      },
      vi: {
        short: "Hoàng hôn Siloso",
        name: "Bãi Biển Siloso · Picnic Hoàng Hôn Sentosa",
        subtitle: "Gió biển chiều mát, đường chân trời eo biển Singapore & sắc chiều rực rỡ",
        why: "Sau cả ngày khám phá vườn cây, di sản và khu phố cổ, chuyển sang bờ biển đảo Sentosa chính là điểm cao trào cảm xúc đẹp nhất trong ngày. Bãi Siloso hướng Tây nhìn ra eo biển Singapore với hàng tàu biển lấp lánh dưới ánh hoàng hôn khoảng 18:50–19:10.",
        highlights: [
          "Thưởng thức tiệc picnic vừa chuẩn bị tại bậc đá sạch ven biển hoặc trên cát mịn khi nắng đã dịu.",
          "Ngắm bầu trời chuyển sắc vàng cam sau rặng dừa và khung cảnh hàng hải đặc trưng của Singapore.",
          "75 phút hoàn toàn thư giãn, trò chuyện thoải mái không vội vã."
        ],
        transit: "Từ tầng 3 VivoCity đi tàu Sentosa Express tới Beach Station → xe trung chuyển bãi biển miễn phí (hoặc đi bộ 8 phút) ra bãi Siloso.",
        note: "Tháng 12 mặt trời lặn khoảng 18:50–19:10, gió biển chiều tối rất dễ chịu.",
        warn: false,
        rain: "Ghé các quán ven biển có mái che (Coastes / Ola Beach Club) hoặc di chuyển sớm sang hành lang có mái của Resorts World."
      },
      id: {
        short: "Sunset Siloso",
        name: "Pantai Siloso · Piknik Senja Sentosa",
        subtitle: "Angin laut, cakrawala Selat Singapura, dan puncak suasana santai hari ini",
        why: "Setelah seharian menikmati taman, kuliner warisan, dan arsitektur kota, berpindah ke tepi pantai Sentosa menjadi klimaks paling berkesan. Pantai Siloso menghadap barat ke Selat Singapura—memperlihatkan siluet kapal dan langit keemasan saat sunset pukul 18:50–19:10.",
        highlights: [
          "Nikmati bekal segar dari VivoCity di tangga batu pinggir pantai atau hamparan pasir saat udara mulai sejuk.",
          "Saksikan gradasi langit senja di balik deretan pohon palem dan jalur laut tersibuk dunia.",
          "75 menit penuh untuk berbincang santai tanpa terburu-buru."
        ],
        transit: "Dari Lantai 3 VivoCity naik Sentosa Express ke Beach Station → shuttle pantai gratis (atau jalan 8 mnt) ke Pantai Siloso.",
        note: "Sunset Desember berkisar 18:50–19:10; angin pantai sore sangat nyaman.",
        warn: false,
        rain: "Pindah ke area beratap tepi pantai (Coastes / Ola Beach Club) atau langsung ke koridor teduh Resorts World."
      },
      zh: {
        short: "Siloso 日落野餐",
        name: "圣淘沙 Siloso 海滩 · 金色日落野餐",
        subtitle: "吹海风看新加坡海峡货轮与晚霞，全天氛围最高潮",
        why: "走过雨林、历史山丘、老茶楼与社区街巷后，傍晚跨海来到海滩野餐，让一整天的节奏由城入海、松弛收尾。Siloso 面向西方新加坡海峡，18:50–19:10 夕阳落下时，棕榈剪影与海面船影极具南洋电影感。",
        highlights: [
          "摊开 VivoCity 刚买的寿司、水果与冰饮，坐在干净的海滨石阶或沙滩上吹风小酌。",
          "欣赏新加坡海峡独特的日落晚霞与远方航道灯火渐次亮起。",
          "预留充裕的 75 分钟，不赶行程，尽情聊天放松。"
        ],
        transit: "VivoCity 3 楼乘圣淘沙捷运至 Beach 站 → 转免费海滩接驳车（或步行 8 分钟）直达 Siloso 海滩。",
        note: "12 月日落高峰约在 18:50–19:10，傍晚海风凉爽舒适。",
        warn: false,
        rain: "遇雨可直接移步海滩边有棚餐吧（Coastes / Ola Beach Club），或提前转进 Resorts World 室内连廊。"
      }
    }
  },
  {
    num: 8,
    time: "19:20 – 21:05",
    startMin: 1160,
    endMin: 1265,
    postal: "098269 → 140161",
    originPostal: "099538",
    destQuery: "Universal Studios Singapore Globe 098269",
    extraHomeUrl: "https://www.google.com/maps/dir/?api=1&origin=Universal+Studios+Singapore+098269&destination=Singapore+140161&travelmode=transit",
    mode: "transit",
    transitType: "monorail",
    coords: [103.822667, 1.254201],
    camera: { center: [103.822667, 1.254201], zoom: 16.4, pitch: 26, bearing: 14 },
    legColor: "#334155",
    legDashed: false,
    routeCoords: [
      [103.813328, 1.254367],
      [103.8180, 1.2520],
      [103.822667, 1.254201]
    ],
    photo: "./images/stop-8.jpg",
    photoFallback: "linear-gradient(135deg,#1e293b,#0f172a)",
    timing: {
      en: { commute: "20m + 45m home", stay: "40 min finale", leg: "Shuttle + Sentosa Express 1 stop · 20 min" },
      vi: { commute: "20p + 45p về", stay: "40p chụp đêm", leg: "Xe trung chuyển + 1 trạm tàu · 20 phút" },
      id: { commute: "20m + 45m pulang", stay: "40 mnt penutup", leg: "Shuttle + Sentosa Express 1 stop · 20 mnt" },
      zh: { commute: "20 分 + 返程 45 分", stay: "夜景 40 分钟", leg: "接驳车 + 捷运 1 站 · 20 分钟" }
    },
    i18n: {
      en: {
        short: "USS Globe & Home",
        name: "Universal Studios Globe · Night Finale",
        subtitle: "The illuminated rotating globe in the open plaza—a crisp group sign-off",
        why: "Located right along our return route on the Sentosa Express, the Universal Studios outer plaza is free to enter and looks sharpest after dark. Stopping for 40 minutes gives guests an unmistakable Singapore keepsake photo before heading back to Queenstown.",
        highlights: [
          "Night group portrait in front of the mist-lit rotating Universal Globe—no park ticket required.",
          "Stroll the breezy Resorts World waterfront promenade and grab a quick gelato or dessert.",
          "Seamless return at 20:20: free Sentosa Express ride back to VivoCity, then Bus 61/100 or MRT home by ~21:05."
        ],
        transit: "19:20 Beach Shuttle + Sentosa Express (1 stop) to Resorts World (~20 min). Depart 20:20 via free monorail to VivoCity → Bus 61/100 or NE→EW MRT back to 140161 (~45 min).",
        note: "Sentosa Express outbound from Sentosa back to VivoCity is completely free—no extra fare needed.",
        warn: false,
        rain: "Wide covered walkways run directly from Resorts World Station right up to the globe plaza edge."
      },
      vi: {
        short: "Quả cầu USS & Về",
        name: "Quả Cầu Universal Studios · Kết Ngày Lung Linh",
        subtitle: "Biểu tượng quả cầu phát sáng ngoài quảng trường miễn phí",
        why: "Nằm ngay trên đường về bằng tàu Sentosa Express, quảng trường bên ngoài Universal Studios hoàn toàn miễn phí và rực rỡ nhất khi lên đèn buổi tối. Dừng 40 phút giúp cả đoàn có bức ảnh kỷ niệm đặc trưng nhất của Singapore trước khi về nhà thật nhẹ nhàng.",
        highlights: [
          "Chụp ảnh nhóm ban đêm trước quả cầu Universal xoay sáng đèn trong làn sương—không cần mua vé vào cổng.",
          "Dạo quảng trường Resorts World lộng gió hoặc thưởng thức món tráng miệng nhẹ.",
          "Khởi hành về lúc 20:20: tàu Sentosa Express chiều ra VivoCity miễn phí, sau đó đi xe buýt 61/100 hoặc MRT về 140161 (~21:05)."
        ],
        transit: "19:20 xe trung chuyển + Sentosa Express (1 trạm) tới Resorts World (~20p). 20:20 về VivoCity miễn phí → Bus 61/100 hoặc MRT NE→EW về 140161 (~45p).",
        note: "Tàu Sentosa Express chiều từ đảo ra lại VivoCity hoàn toàn miễn phí.",
        warn: false,
        rain: "Lối đi từ ga Resorts World tới gần quảng trường quả cầu có mái che rất rộng."
      },
      id: {
        short: "Globe USS & Pulang",
        name: "Globe Universal Studios · Penutup Malam",
        subtitle: "Foto malam ikonik di plaza terbuka gratis sebelum perjalanan pulang",
        why: "Berada tepat di jalur pulang Sentosa Express, plaza luar Universal Studios gratis dikunjungi dan tampil paling dramatis saat lampu malam menyala. Singgah 40 menit memberi foto kenangan khas Singapura sebelum pulang dengan santai.",
        highlights: [
          "Foto grup malam di depan Globe Universal yang berputar dan bercahaya—tanpa tiket taman.",
          "Jalan santai di promenade Resorts World atau nikmati hidangan penutup ringan.",
          "Pulang pukul 20:20: Sentosa Express gratis kembali ke VivoCity, lalu Bus 61/100 atau MRT tiba di 140161 ~21:05."
        ],
        transit: "19:20 shuttle + Sentosa Express (1 stop) ke Resorts World (~20 mnt). 20:20 pulang gratis ke VivoCity → Bus 61/100 atau MRT NE→EW ke 140161 (~45 mnt).",
        note: "Sentosa Express arah keluar dari Sentosa ke VivoCity sepenuhnya gratis.",
        warn: false,
        rain: "Koridor beratap luas menghubungkan langsung stasiun Resorts World hingga tepi plaza globe."
      },
      zh: {
        short: "环球影城夜景",
        name: "环球影城地球仪 · 夜景收官与返程",
        subtitle: "外广场免票打卡亮灯旋转地球仪，完美合影收尾",
        why: "正好位于圣淘沙捷运返程必经站，环球影城外广场无需门票，入夜后配合灯光和水雾效果最为出片。留出 40 分钟拍一张标志性合影，再顺路免费乘捷运出岛，收尾干净利落。",
        highlights: [
          "免票打卡亮灯旋转地球仪，拍下全天最具标志性的新加坡夜景合照。",
          "沿 Resorts World 开放广场吹风散步，顺手买份甜品或冰淇淋。",
          "20:20 从容返程：免费捷运回 VivoCity，换乘 61/100 巴士或地铁约 21:05 回到 140161。"
        ],
        transit: "19:20 海滩接驳车 + 圣淘沙捷运（1 站）至 Resorts World（约 20 分钟）。20:20 免费捷运回 VivoCity → 巴士 61/100 或紫线换绿线回 140161（约 45 分钟）。",
        note: "圣淘沙捷运「出岛回 VivoCity」全程免费，刷卡不扣费。",
        warn: false,
        rain: "Resorts World 捷运站出来一路都有宽大遮雨顶棚直通地球仪广场边缘。"
      }
    }
  }
];

window.SG_UI = {
  en: {
    title: "Singapore One-Day Guide",
    sub: "Sunday, 6 Dec · 8 Curated Stops",
    rainSub: "Sunday, 6 Dec · 7 All-Indoor Stops (Rain Plan B)",
    rainBanner: "Rain Plan B · All-Indoor Route",
    rainTimelineSub: "09:30 – 21:00 · 7 rainproof indoor stops · ~2h 15m total transit",
    rainEndNode: "20:25 → 21:00 · Return to 140161 (~35 min via underground Bayfront MRT)",
    layersBtn: "Map",
    layersTitle: "Map Style",
    showRoutes: "Show Route Path",
    routeHint: "Approximate path; active stop's transit leg highlights in green.",
    styleMinimal: "Soft Color",
    styleOneMap: "Minimal Grey",
    styleNight: "Night Map",
    styleSat: "Satellite",
    rainBtn: "Rain Plan B",
    rainOn: "Rain Plan B",
    rainPrefix: "Rain Plan B",
    tipsBtn: "Essentials",
    gpsBtn: "Locate Me",
    gpsActive: "GPS Active",
    gpsDenied: "GPS Off",
    overviewBtn: "Overview",
    timelineBtn: "Timeline",
    cardsBtn: "Guide",
    mapOnly: "Full Map",
    backGuide: "Show Card",
    hideGuide: "Map",
    guideBtn: "Guide",
    detailsBtn: "Details",
    hideDetailsBtn: "Close",
    navBtn: "Navigate Here",
    planRouteBtn: "From Prev Stop",
    walkBtn: "Walking Route",
    returnBtn: "Return to 140161",
    copyOk: "Copied",
    nowTag: "NOW",
    visited: "Visited",
    markVisited: "Mark Visited",
    allDone: "All 8 Stops Completed",
    secWhy: "Why Here",
    secSee: "What to See & Experience",
    secTransit: "Getting There",
    secNote: "Host Note",
    exitPinTitle: "Tanglin Gate South Exit (259569)",
    timingSensitive: "Timing sensitive",
    away: (km) => km < 1 ? `${Math.round(km * 1000)} m away` : `${km.toFixed(1)} km away`,
    sunsetIn: (m) => m > 0 ? `Sunset in ${Math.floor(m/60)}h ${m%60}m` : "Evening",
    timelineTitle: "Full Day Timeline",
    timelineSub: "09:30 – 21:05 · ~3h 15m total transit across 8 stops",
    startNode: "09:30 · Depart Queenstown (140161)",
    endNode: "20:20 → 21:05 · Return to 140161 (~45 min via Sentosa Express + Bus/MRT)",
    tipsTitle: "Singapore Sunday Essentials",
    tips: [
      { head: "Contactless Transit", body: "Tap any Visa, Mastercard, Apple Pay, or Google Pay directly at MRT & bus readers—no transit card required." },
      { head: "December Monsoon", body: "Carry a compact umbrella. Toggle Rain Plan B in the top bar anytime for sheltered alternatives at every stop." },
      { head: "Red Star Dim Sum (14:00 Cutoff)", body: "Pushcarts wrap up around 14:00 (lunch ends 15:00). Aim to arrive by 13:40 and book a Sunday table in advance." },
      { head: "Fort Canning Midday Queue", body: "The Tree Tunnel often draws 20–40 min Sunday queues—keep an eye on the clock so dim sum stays unhurried." },
      { head: "Free Sentosa Return", body: "Sentosa Express monorail outbound from Sentosa back to VivoCity is completely free." }
    ]
  },
  vi: {
    title: "Cẩm Nang 1 Ngày Singapore",
    sub: "Chủ Nhật 06/12 · 8 Điểm Tuyển Chọn",
    rainSub: "Chủ Nhật 06/12 · 7 Điểm Trong Nhà (Phương án Mưa)",
    rainBanner: "Phương án Mưa · 7 Điểm Trong Nhà",
    rainTimelineSub: "09:30 – 21:00 · 7 điểm trú mưa 100% trong nhà · ~2g 15p di chuyển",
    rainEndNode: "20:25 → 21:00 · Về lại 140161 (~35 phút từ ga ngầm Bayfront MRT)",
    layersBtn: "Bản đồ",
    layersTitle: "Chế độ bản đồ",
    showRoutes: "Hiện tuyến đường",
    routeHint: "Tuyến minh họa; chặng tới điểm đang chọn sẽ được tô xanh.",
    styleMinimal: "Màu dịu nhẹ",
    styleOneMap: "Xám tối giản",
    styleNight: "Bản đồ đêm",
    styleSat: "Vệ tinh",
    rainBtn: "Phương án Mưa",
    rainOn: "Phương án Mưa",
    rainPrefix: "Phương án Mưa",
    tipsBtn: "Lưu ý",
    gpsBtn: "Vị trí tôi",
    gpsActive: "Đang định vị",
    gpsDenied: "GPS tắt",
    overviewBtn: "Toàn tuyến",
    timelineBtn: "Lịch trình",
    cardsBtn: "Chi tiết",
    mapOnly: "Toàn màn hình",
    backGuide: "Hiện thẻ",
    hideGuide: "Bản đồ",
    guideBtn: "Lịch trình",
    detailsBtn: "Chi tiết",
    hideDetailsBtn: "Đóng",
    navBtn: "Chỉ đường ngay",
    planRouteBtn: "Từ điểm trước",
    walkBtn: "Đường đi bộ",
    returnBtn: "Về 140161",
    copyOk: "Đã chép",
    nowTag: "HIỆN TẠI",
    visited: "Đã đi",
    markVisited: "Đánh dấu",
    allDone: "Hoàn thành 8/8 điểm",
    secWhy: "Vì sao chọn nơi này",
    secSee: "Trải nghiệm & Điểm nhấn",
    secTransit: "Cách di chuyển",
    secNote: "Lưu ý từ chủ nhà",
    exitPinTitle: "Cổng Nam Tanglin Gate (259569)",
    timingSensitive: "Lưu ý giờ giấc",
    away: (km) => km < 1 ? `Cách ${Math.round(km * 1000)} m` : `Cách ${km.toFixed(1)} km`,
    sunsetIn: (m) => m > 0 ? `Hoàng hôn sau ${Math.floor(m/60)}g ${m%60}p` : "Buổi tối",
    timelineTitle: "Lịch Trình Cả Ngày",
    timelineSub: "09:30 – 21:05 · Tổng di chuyển ~3g 15p qua 8 điểm",
    startNode: "09:30 · Xuất phát Queenstown (140161)",
    endNode: "20:20 → 21:05 · Về lại 140161 (~45 phút qua Sentosa Express + Bus/MRT)",
    tipsTitle: "Lưu Ý Khi Đi Chơi Singapore",
    tips: [
      { head: "Đi tàu & xe buýt không cần thẻ riêng", body: "Chạm trực tiếp Visa, Mastercard, Apple Pay hoặc Google Pay tại cổng MRT và xe buýt." },
      { head: "Mùa mưa tháng 12", body: "Nên mang ô nhỏ; bật nút Phương án Mưa ở góc trên bất cứ lúc nào để xem điểm trú mưa cho từng chặng." },
      { head: "Red Star Dim Sum (14:00 dừng xe đẩy)", body: "Xe đẩy nghỉ khoảng 14:00 (đóng 15:00). Nên ngồi bàn trước 13:40 và đặt bàn trước." },
      { head: "Xếp hàng Fort Canning", body: "Trưa Chủ nhật Tree Tunnel hay chờ 20–40 phút—căn giờ để kịp ăn trưa." },
      { head: "Chiều ra đảo Sentosa miễn phí", body: "Tàu Sentosa Express chiều về lại VivoCity hoàn toàn miễn phí." }
    ]
  },
  id: {
    title: "Panduan Sehari Singapura",
    sub: "Minggu, 6 Des · 8 Destinasi Pilihan",
    rainSub: "Minggu, 6 Des · 7 Destinasi Indoor (Opsi Hujan)",
    rainBanner: "Opsi Hujan · 7 Stop Indoor",
    rainTimelineSub: "09:30 – 21:00 · 7 destinasi 100% indoor · ~2j 15m perjalanan",
    rainEndNode: "20:25 → 21:00 · Pulang ke 140161 (~35 mnt via stasiun bawah tanah Bayfront)",
    layersBtn: "Peta",
    layersTitle: "Gaya Peta",
    showRoutes: "Tampilkan Rute",
    routeHint: "Rute perkiraan; jalur menuju stop aktif disorot hijau.",
    styleMinimal: "Warna Lembut",
    styleOneMap: "Abu Minimalis",
    styleNight: "Peta Malam",
    styleSat: "Satelit",
    rainBtn: "Opsi Hujan",
    rainOn: "Opsi Hujan",
    rainPrefix: "Opsi Hujan",
    tipsBtn: "Info Penting",
    gpsBtn: "Lokasi Saya",
    gpsActive: "GPS Aktif",
    gpsDenied: "GPS Mati",
    overviewBtn: "Semua Rute",
    timelineBtn: "Timeline",
    cardsBtn: "Panduan",
    mapOnly: "Peta Penuh",
    backGuide: "Lihat Kartu",
    hideGuide: "Peta",
    guideBtn: "Panduan",
    detailsBtn: "Detail",
    hideDetailsBtn: "Tutup",
    navBtn: "Navigasi",
    planRouteBtn: "Dari Stop Lalu",
    walkBtn: "Rute Jalan",
    returnBtn: "Pulang ke 140161",
    copyOk: "Tersalin",
    nowTag: "SEKARANG",
    visited: "Selesai",
    markVisited: "Tandai",
    allDone: "Semua 8 Stop Selesai",
    secWhy: "Mengapa Tempat Ini",
    secSee: "Yang Dilihat & Dinikmati",
    secTransit: "Cara Menuju ke Sini",
    secNote: "Catatan Tuan Rumah",
    exitPinTitle: "Pintu Selatan Tanglin Gate (259569)",
    timingSensitive: "Perhatikan waktu",
    away: (km) => km < 1 ? `${Math.round(km * 1000)} m lagi` : `${km.toFixed(1)} km lagi`,
    sunsetIn: (m) => m > 0 ? `Sunset ${Math.floor(m/60)}j ${m%60}m lagi` : "Malam",
    timelineTitle: "Timeline Seharian",
    timelineSub: "09:30 – 21:05 · Total perjalanan ~3j 15m (8 stop)",
    startNode: "09:30 · Berangkat dari Queenstown (140161)",
    endNode: "20:20 → 21:05 · Pulang ke 140161 (~45 mnt via Sentosa Express + Bus/MRT)",
    tipsTitle: "Info Praktis Hari Minggu",
    tips: [
      { head: "Transportasi Tanpa Kartu Khusus", body: "Langsung tap Visa, Mastercard, Apple Pay, atau Google Pay di gerbang MRT & bus." },
      { head: "Musim Hujan Desember", body: "Bawa payung lipat; aktifkan tombol Opsi Hujan kapan saja untuk alternatif indoor tiap destinasi." },
      { head: "Red Star Dim Sum (Tutup Kereta 14:00)", body: "Kereta dim sum berhenti sekitar 14:00 (tutup 15:00). Usahakan tiba sebelum 13:40 dan reservasi dulu." },
      { head: "Antrean Fort Canning", body: "Minggu siang antrean Tree Tunnel bisa 20–40 menit—jaga waktu sebelum makan siang." },
      { head: "Sentosa Express Pulang Gratis", body: "Perjalanan keluar dari Sentosa kembali ke VivoCity sepenuhnya gratis." }
    ]
  },
  zh: {
    title: "新加坡一日私享导览",
    sub: "12月6日 周日 · 8 站精选路线",
    rainSub: "12月6日 周日 · 7 站全室内避雨路线（Plan B）",
    rainBanner: "雨天 Plan B · 全室内路线",
    rainTimelineSub: "09:30 – 21:00 · 7 站全室内/地铁直达 · 累计通行约 2 小时 15 分钟",
    rainEndNode: "20:25 → 21:00 · 返程回 140161（从 Bayfront 站室内直乘地铁，约 35 分钟）",
    layersBtn: "图层",
    layersTitle: "切换底图",
    showRoutes: "显示路线轨迹",
    routeHint: "示意轨迹；当前选中站点的交通段将在地图上绿色高亮。",
    styleMinimal: "柔和彩图（默认）",
    styleOneMap: "极简银灰",
    styleNight: "暗夜官方图",
    styleSat: "实景卫星",
    rainBtn: "雨天预案",
    rainOn: "雨天预案",
    rainPrefix: "雨天预案",
    tipsBtn: "出行贴士",
    gpsBtn: "我的位置",
    gpsActive: "定位中",
    gpsDenied: "未开定位",
    overviewBtn: "看全程",
    timelineBtn: "时间轴",
    cardsBtn: "导览",
    mapOnly: "全屏看图",
    backGuide: "显示卡片",
    hideGuide: "看地图",
    guideBtn: "导览",
    detailsBtn: "详情",
    hideDetailsBtn: "收起",
    navBtn: "实时导航",
    planRouteBtn: "上一站路线",
    walkBtn: "步行路线",
    returnBtn: "返程 140161",
    copyOk: "已复制",
    nowTag: "当前",
    visited: "已打卡",
    markVisited: "标记已去",
    allDone: "8 站全部完成",
    secWhy: "为什么选这里",
    secSee: "核心看点与体验",
    secTransit: "交通路线",
    secNote: "主人贴士",
    exitPinTitle: "植物园南门出口 Tanglin Gate (259569)",
    timingSensitive: "注意时间节点",
    away: (km) => km < 1 ? `距你 ${Math.round(km * 1000)} m` : `距你 ${km.toFixed(1)} km`,
    sunsetIn: (m) => m > 0 ? `距日落 ${Math.floor(m/60)}h ${m%60}m` : "夜间时段",
    timelineTitle: "全天完整时间轴",
    timelineSub: "09:30 – 21:05 · 8 站累计通行约 3 小时 15 分钟",
    startNode: "09:30 · 从女皇镇出发（140161）",
    endNode: "20:20 → 21:05 · 返程回 140161（圣淘沙捷运 + 61/100 巴士或地铁，约 45 分钟）",
    tipsTitle: "新加坡周日出行贴士",
    tips: [
      { head: "直接刷卡乘车", body: "地铁和公交直接刷 Visa、Mastercard、Apple Pay 或 Google Pay，无需另买交通卡。" },
      { head: "12 月季风阵雨", body: "随身带轻便晴雨伞，顶部可随时一键开启「雨天预案」查看每站室内替代方案。" },
      { head: "红星酒家 14:00 截车", body: "手推车点心约 14:00 收车（午市 15:00 结束），建议提前订位并争取 13:40 前落座。" },
      { head: "福康宁树洞排队", body: "周日中午排队常需 20–40 分钟，注意把控时间以免错过红星早茶。" },
      { head: "圣淘沙出岛免费", body: "圣淘沙捷运从岛上返回 VivoCity 全程免费，刷卡不扣费。" }
    ]
  }
};

window.sgLiveNavUrl = (stop) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(stop.destQuery)}&travelmode=${stop.mode}`;

window.sgNavUrl = (stop) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("Singapore " + stop.originPostal)}&destination=${encodeURIComponent(stop.destQuery)}&travelmode=${stop.mode}`;

window.sgHaversineKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const toRad = (d) => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

window.sgGetSgtMinutes = () => {
  const now = new Date();
  const sgt = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
  return sgt.getHours() * 60 + sgt.getMinutes();
};

window.sgCopyText = async (text, btn) => {
  try {
    await navigator.clipboard.writeText(text);
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const labelSpan = btn.querySelector(".copy-label");
  if (!labelSpan) return;
  const orig = btn.dataset.orig || labelSpan.textContent;
  btn.dataset.orig = orig;
  btn.classList.add("copied");
  labelSpan.textContent = text + " · " + SG_UI[window.__SG_LANG || "en"].copyOk;
  setTimeout(() => {
    btn.classList.remove("copied");
    labelSpan.textContent = orig;
  }, 1500);
};
