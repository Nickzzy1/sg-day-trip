// Shared data for Singapore Day Trip Guide (2026-12-06)
// Verified real coordinates (Singapore) + official MRT colors + 4 languages (en, vi, id, zh)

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
  onemap: {
    version: 8,
    name: "Singapore OneMap Official",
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
    layers: [
      { id: "onemap-base", type: "raster", source: "onemap" }
    ]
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
    layers: [
      { id: "onemap-night", type: "raster", source: "onemapNight" }
    ]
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
    zh: "出发点 · 女皇镇 (140161)"
  }
};

window.SG_STOPS = [
  {
    num: 1,
    act: 1,
    time: "09:30 – 10:35",
    startMin: 570,
    endMin: 635,
    postal: "275748",
    originPostal: "140161",
    destQuery: "Ya Kun Kaya Toast One Holland Village Singapore 275748",
    mode: "transit",
    coords: [103.794207, 1.311065],
    camera: { center: [103.794207, 1.311065], zoom: 16.0, pitch: 48, bearing: -15 },
    legColor: "#009645",
    legDashed: false,
    routeCoords: [
      [103.803511, 1.291589],
      [103.8060, 1.2945],   // Queenstown MRT (EW19)
      [103.7902, 1.3072],   // Buona Vista MRT (EW21/CC22)
      [103.7962, 1.3122],   // Holland Village MRT (CC21)
      [103.794207, 1.311065]
    ],
    photo: "./images/stop-1.jpg",
    photoFallback: "linear-gradient(135deg,#0f766e,#1e3a5f)",
    badges: [
      { label: "EW Green", color: "#009645" },
      { label: "CC Yellow", color: "#d97706" },
      { label: "30 min", color: "#475569" }
    ],
    i18n: {
      en: {
        short: "Ya Kun Breakfast",
        name: "Ya Kun Kaya Toast @ One Holland Village",
        vibe: "Crisp kaya toast, soft-boiled eggs & kopi in an airy open-air mall.",
        transit: "Walk 11m to Queenstown MRT → EW Green 1 stop to Buona Vista → CC Yellow 1 stop to Holland Village → walk 3m (26m + 4m buffer).",
        why: "Arrive ~10:00 for Singapore's classic breakfast in cool AC. Reserve 35 min to eat and ease into Sunday.",
        tip: "Order Set A (Kaya Butter Toast + soft-boiled eggs). Want less sweet coffee? Say 'Kopi Siu Dai' or 'Kopi C Kosong'.",
        warn: false,
        rain: "One Holland Village is semi-sheltered with plenty of indoor cafes—stay dry here an extra 15 min if it pours."
      },
      vi: {
        short: "Bữa sáng Ya Kun",
        name: "Ya Kun Kaya Toast @ One Holland Village",
        vibe: "Bánh mì nướng bơ mứt dừa kaya, trứng lòng đào & kopi chuẩn vị Singapore.",
        transit: "Đi bộ 11p ra ga Queenstown → tuyến Xanh lá EW 1 trạm tới Buona Vista → đổi tuyến Vàng CC 1 trạm tới Holland Village → đi bộ 3p (~30p).",
        why: "Đến khoảng 10:00 ăn sáng trong khu thương mại mát mẻ, dành 35 phút nạp năng lượng nhẹ nhàng.",
        tip: "Gọi Set A (Kaya Butter Toast + trứng lòng đào). Uống ít ngọt: nói 'Kopi Siu Dai'; không đường: 'Kopi C Kosong'.",
        warn: false,
        rain: "One Holland Village có mái che và nhiều quán cà phê trong nhà—trời mưa cứ ngồi thêm 15 phút."
      },
      id: {
        short: "Sarapan Ya Kun",
        name: "Ya Kun Kaya Toast @ One Holland Village",
        vibe: "Kaya toast renyah, telur setengah matang & kopi lokal di mal modern ber-AC.",
        transit: "Jalan 11 mnt ke MRT Queenstown → Jalur Hijau EW 1 stop ke Buona Vista → pindah Jalur Kuning CC 1 stop ke Holland Village → jalan 3 mnt (~30 mnt).",
        why: "Tiba ~10:00 untuk sarapan klasik Singapura dengan nyaman. Alokasi 35 menit santai.",
        tip: "Pesan Set A (Kaya Butter Toast + telur setengah matang). Kurang manis: 'Kopi Siu Dai'; tanpa gula: 'Kopi C Kosong'.",
        warn: false,
        rain: "One Holland Village punya area teduh & kafe ber-AC—aman tunggu hujan reda 15 menit."
      },
      zh: {
        short: "亚坤早餐",
        name: "亚坤咖椰吐司 @ One Holland Village",
        vibe: "新商场吹冷气，吃国民咖椰黄油吐司、半熟蛋配南洋咖啡。",
        transit: "140161 步行 11 分钟至 Queenstown 站 → 绿线 EW 1 站到 Buona Vista 换黄线 CC 1 站至 Holland Village → 步行 3 分钟（约 26 分钟 + 4 分钟缓冲）。",
        why: "约 10:00 抵达，吹冷气悠闲吃顿新加坡经典早餐，预留 35 分钟开启周日行程。",
        tip: "推荐点 Set A（咖椰黄油吐司+半熟蛋）。少糖咖啡点 Kopi Siu Dai，无糖加淡奶点 Kopi C Kosong。",
        warn: false,
        rain: "One Holland Village 有大面积遮雨连廊和室内咖啡馆，阵雨可多坐 15 分钟再出发。"
      }
    }
  },
  {
    num: 2,
    act: 1,
    time: "10:35 – 12:15",
    startMin: 635,
    endMin: 735,
    postal: "257499 → 259569",
    originPostal: "275748",
    destQuery: "Bukit Timah Gate Singapore Botanic Gardens 257499",
    extraWalkUrl: "https://www.google.com/maps/dir/?api=1&origin=Singapore+257499&destination=Tanglin+Gate+Singapore+Botanic+Gardens+259569&travelmode=walking",
    mode: "transit",
    coords: [103.814853, 1.322530],
    camera: { center: [103.8162, 1.3145], zoom: 14.8, pitch: 40, bearing: 10 },
    legColor: "#d97706",
    legDashed: false,
    routeCoords: [
      [103.794207, 1.311065],
      [103.8068, 1.3201],   // Farrer Rd
      [103.814853, 1.322530], // North Gate
      [103.8162, 1.3155],   // Rainforest / Eco Lake
      [103.8165, 1.3115],   // Symphony Lake
      [103.8178, 1.3075]    // Tanglin Gate (South)
    ],
    photo: "./images/stop-2.jpg",
    photoFallback: "linear-gradient(135deg,#15803d,#064e3b)",
    badges: [
      { label: "CC Yellow · 2 stops", color: "#d97706" },
      { label: "North → South Walk", color: "#15803d" }
    ],
    i18n: {
      en: {
        short: "Botanic Gardens",
        name: "Singapore Botanic Gardens (North → South)",
        vibe: "UNESCO tropical garden walk—Eco Lake, Rainforest boardwalk & Swan Lake, zero backtracking.",
        transit: "Holland Village MRT → CC Yellow 2 stops to Botanic Gardens MRT (Bukit Timah Gate, 10m). Walk south 90m to exit Tanglin Gate (259569) at 12:15.",
        why: "One-way shaded stroll through Singapore's UNESCO World Heritage garden before midday heat peaks.",
        tip: "Free admission (National Orchid Garden inside is optional). Bring umbrella, water & bug spray.",
        warn: false,
        rain: "If heavy rain hits, dip into the indoor Cool House / Orchid Gallery or take a quick Grab straight to National Museum / Fort Canning."
      },
      vi: {
        short: "Vườn Bách Thảo",
        name: "Singapore Botanic Gardens (Bắc → Nam)",
        vibe: "Di sản UNESCO xanh mát: Hồ Eco, rừng mưa nhiệt đới & Hồ Thiên Nga, đi thẳng không quay đầu.",
        transit: "Từ Holland Village đi tuyến Vàng CC 2 trạm tới Botanic Gardens (cổng Bắc 257499, ~10p). Tản bộ 90p hướng Nam, 12:15 ra cổng Tanglin (259569).",
        why: "Tuyến đi bộ một chiều rợp bóng mát trước khi nắng trưa gay gắt.",
        tip: "Vào cửa miễn phí (vườn Lan Quốc gia tùy chọn). Mang ô, nước uống & xịt muỗi.",
        warn: false,
        rain: "Mưa lớn có thể trú tại khu nhà kính Cool House hoặc đặt Grab thẳng sang Bảo tàng Quốc gia / Fort Canning."
      },
      id: {
        short: "Botanic Gardens",
        name: "Singapore Botanic Gardens (Utara → Selatan)",
        vibe: "Taman warisan UNESCO: Eco Lake, hutan hujan & Swan Lake, rute searah tanpa balik.",
        transit: "Dari MRT Holland Village naik Jalur Kuning CC 2 stop ke Botanic Gardens (Pintu Utara 257499, ~10 mnt). Jalan santai 90 mnt ke selatan, keluar Tanglin Gate (259569) jam 12:15.",
        why: "Jalan santai satu arah di bawah pepohonan teduh sebelum matahari siang terik.",
        tip: "Gratis masuk (National Orchid Garden opsional). Bawa payung lipat & air minum.",
        warn: false,
        rain: "Kalau hujan deras, berteduh di kafe/galeri dalam taman atau langsung Grab ke National Museum."
      },
      zh: {
        short: "新加坡植物园",
        name: "新加坡植物园（北门进 → 南门出）",
        vibe: "UNESCO 热带雨林与湖泊穿园漫步，一路向南不走回头路。",
        transit: "荷兰村站搭黄线 CC 2 站直达 Botanic Gardens 站，出站即北门（257499，约 10 分钟）。穿园 90 分钟，12:15 从南门 Tanglin Gate（259569）出园。",
        why: "趁上午气温最舒服，依次走过生态湖、原始热带雨林步道与天鹅湖，效率高不绕路。",
        tip: "园区免费（国家胡姬花园按兴趣自选）；记得带水与晴雨伞。",
        warn: false,
        rain: "遇大雨可进园内兰花展馆/咖啡厅躲雨，或直接从北门打车去国家博物馆/福康宁附近室内。"
      }
    }
  },
  {
    num: 3,
    act: 1,
    time: "12:15 – 13:30",
    startMin: 735,
    endMin: 810,
    postal: "179037",
    originPostal: "259569",
    destQuery: "Fort Canning Tree Tunnel Singapore 179037",
    mode: "transit",
    coords: [103.846312, 1.297295],
    camera: { center: [103.846312, 1.297295], zoom: 16.5, pitch: 52, bearing: 25 },
    legColor: "#0f766e",
    legDashed: false,
    routeCoords: [
      [103.8178, 1.3075],   // Tanglin Gate
      [103.8318, 1.3040],   // Orchard Rd Bus 123
      [103.8445, 1.2995],   // Dhoby Ghaut / Penang Rd
      [103.846312, 1.297295]
    ],
    photo: "./images/stop-3.jpg",
    photoFallback: "linear-gradient(135deg,#0f766e,#115e59)",
    badges: [
      { label: "Bus 123 Direct", color: "#0f766e" },
      { label: "26 min", color: "#475569" }
    ],
    i18n: {
      en: {
        short: "Fort Canning",
        name: "Fort Canning Park & Tree Tunnel",
        vibe: "Iconic spiral-staircase Tree Tunnel & historic hilltop greenery.",
        transit: "From Tanglin Gate walk 4m → Bus 123 direct toward Fort Canning (21m ride + 5m wait).",
        why: "Quick photo stop at the famous Tree Tunnel and Sang Nila Utama Garden (~45 min).",
        tip: "Sunday midday Tree Tunnel queue can take 20–40 min. If long, snap an angle from the rim & keep moving so we don't miss Red Star dim sum!",
        warn: true,
        rain: "Swap directly to National Museum of Singapore (3 min walk away, full indoor AC) or Funan Mall."
      },
      vi: {
        short: "Fort Canning",
        name: "Công viên Fort Canning & Giếng Trời Cây Xanh",
        vibe: "Góc cầu thang xoắn ốc nhìn lên vòm cây siêu nổi tiếng giữa lòng trung tâm.",
        transit: "Từ cổng Tanglin đi bộ 4p → bắt xe buýt số 123 đi thẳng gần Fort Canning (~26p).",
        why: "Chụp ảnh check-in tại Tree Tunnel và dạo vườn cổ trên đồi khoảng 45 phút.",
        tip: "Trưa Chủ nhật Tree Tunnel thường xếp hàng 20–40 phút. Nếu quá đông nên chụp nhanh từ góc trên để kịp giờ xe đẩy dim sum Red Star!",
        warn: true,
        rain: "Trời mưa đi bộ 3 phút sang Bảo tàng Quốc gia Singapore (National Museum) hoặc Funan Mall."
      },
      id: {
        short: "Fort Canning",
        name: "Fort Canning Park & Tree Tunnel",
        vibe: "Tangga spiral ikonik dengan kanopi pohon hijau di pusat kota.",
        transit: "Dari Tanglin Gate jalan 4 mnt → naik Bus 123 langsung arah Fort Canning (~26 mnt).",
        why: "Spot foto wajib di Tree Tunnel & taman bersejarah (~45 menit).",
        tip: "Minggu siang antrean Tree Tunnel bisa 20–40 menit. Kalau kepanjangan, foto cepat saja agar tidak telat ke kereta dim sum Red Star!",
        warn: true,
        rain: "Jika hujan, langsung masuk National Museum of Singapore (jalan 3 menit) atau Funan Mall."
      },
      zh: {
        short: "福康宁树洞",
        name: "福康宁公园 & 网红树洞",
        vibe: "旋转楼梯仰拍热带树冠的地标机位与历史山丘绿地。",
        transit: "植物园南门步行 4 分钟 → 搭 123 号巴士直达福康宁附近（通勤约 21 分钟 + 等车缓冲）。",
        why: "打卡经典网红树洞楼梯，周边草坪与历史遗迹逛拍约 45 分钟。",
        tip: "周日中午树洞排队常需 20–40 分钟！若队太长别死等，拍完外围即撤，确保 14:00 前赶上红星酒家推车点心。",
        warn: true,
        rain: "下雨直接转步行 3 分钟的「新加坡国家博物馆」或 Funan 商场吹冷气。"
      }
    }
  },
  {
    num: 4,
    act: 2,
    time: "13:30 – 15:00",
    startMin: 810,
    endMin: 900,
    postal: "160054",
    originPostal: "179037",
    destQuery: "Red Star Restaurant 54 Chin Swee Road Singapore 160054",
    mode: "transit",
    coords: [103.841171, 1.287459],
    camera: { center: [103.841171, 1.287459], zoom: 16.5, pitch: 48, bearing: -20 },
    legColor: "#005ec4",
    legDashed: false,
    routeCoords: [
      [103.846312, 1.297295],
      [103.8443, 1.2925],   // Fort Canning MRT (DT20)
      [103.843525, 1.284166], // Chinatown MRT (DT19)
      [103.841171, 1.287459]  // 54 Chin Swee Rd
    ],
    photo: "./images/stop-4.jpg",
    photoFallback: "linear-gradient(135deg,#b91c1c,#7f1d1d)",
    badges: [
      { label: "DT Blue · 1 stop", color: "#005ec4" },
      { label: "18 min", color: "#475569" },
      { label: "⚠️ 14:00 Cart Cutoff", color: "#dc2626" }
    ],
    i18n: {
      en: {
        short: "Red Star Dim Sum",
        name: "Red Star Restaurant (Pushcart Dim Sum)",
        vibe: "1974 heritage Cantonese banquet hall with nostalgic rolling dim sum carts.",
        transit: "Walk 7m to Fort Canning MRT → DT Blue 1 stop to Chinatown MRT → walk 7m to Blk 54 Chin Swee Rd #07-23 (18m total).",
        why: "Old-school Singapore experience: wave down aunties pushing steamer carts—har gow, siew mai, char siew bao & egg tarts.",
        tip: "CRITICAL: Pushcarts wrap up around 14:00 (lunch ends 15:00). Aim to arrive by 13:35–13:45 and call ahead to reserve!",
        warn: true,
        rain: "100% indoor heritage banquet hall—a cozy rain refuge! Take a short Grab from Fort Canning if pouring."
      },
      vi: {
        short: "Dim Sum Red Star",
        name: "Nhà hàng Red Star (Dim Sum Xe Đẩy Cổ Điển)",
        vibe: "Nhà hàng Quảng Đông từ năm 1974 với xe đẩy dim sum truyền thống.",
        transit: "Đi bộ 7p ra ga Fort Canning → tuyến Xanh dương DT 1 trạm tới Chinatown → đi bộ 7p tới Blk 54 Chin Swee Rd tầng 7 (~18p).",
        why: "Trải nghiệm hiếm có tại Singapore: chọn trực tiếp há cảo, xíu mại, bánh trứng từ xe đẩy nóng hổi.",
        tip: "LƯU Ý QUAN TRỌNG: Xe đẩy ngừng khoảng 14:00 (bữa trưa đóng 15:00). Nên tới trước 13:45 và gọi đặt bàn trước!",
        warn: true,
        rain: "Ăn hoàn toàn trong nhà—trú mưa lý tưởng! Trời mưa gọi Grab 5 phút từ Fort Canning qua."
      },
      id: {
        short: "Dim Sum Red Star",
        name: "Red Star Restaurant (Dim Sum Kereta Dorong)",
        vibe: "Restoran Kanton klasik sejak 1974 dengan kereta dorong dim sum autentik.",
        transit: "Jalan 7 mnt ke MRT Fort Canning → Jalur Biru DT 1 stop ke Chinatown → jalan 7 mnt ke Blk 54 Chin Swee Rd Lt. 7 (~18 mnt).",
        why: "Suasana jadul klasik Singapura: pilih langsung hakau, siomay, bakpao & egg tart dari kereta uap.",
        tip: "PENTING: Kereta dim sum berhenti ~14:00 (tutup 15:00). Usahakan tiba sebelum 13:45 dan reservasi dulu!",
        warn: true,
        rain: "100% indoor—tempat berteduh paling nikmat! Kalau hujan deras, naik Grab 5 menit saja."
      },
      zh: {
        short: "红星酒家饮茶",
        name: "红星酒家 Red Star（传统推车早茶）",
        vibe: "1974 年老字号怀旧粤式大酒楼，体验如今少见的阿姨手推车点心。",
        transit: "福康宁步行 7 分钟至 Fort Canning 站 → 蓝线 DT 1 站至 Chinatown → 步行 7 分钟到 54 Chin Swee Rd（通勤约 18 分钟）。",
        why: "老新加坡市井感拉满，虾饺、烧卖、叉烧包、蛋挞推车现拿，饭后刚好吹冷气歇脚。",
        tip: "关键提醒：推车点心约 14:00 陆续收车（午市 15:00 结束），建议提前订位并争取 13:45 前落座！",
        warn: true,
        rain: "全室内酒楼完全不受雨天影响；大雨时可从福康宁直接打车 5 分钟直达楼下。"
      }
    }
  },
  {
    num: 5,
    act: 2,
    time: "15:00 – 16:30",
    startMin: 900,
    endMin: 990,
    postal: "169588 → 163009 → 160056",
    originPostal: "160054",
    destQuery: "Singapore 169588",
    extraWalkUrl: "https://www.google.com/maps/dir/?api=1&origin=Singapore+169588&destination=Singapore+160056&waypoints=Singapore+163009&travelmode=walking",
    mode: "walking",
    coords: [103.834289, 1.284089],
    camera: { center: [103.8335, 1.2862], zoom: 15.8, pitch: 45, bearing: 15 },
    legColor: "#475569",
    legDashed: true,
    routeCoords: [
      [103.841171, 1.287459], // Red Star
      [103.836427, 1.288915], // 169588 Homemade Coffee
      [103.830280, 1.286427], // 163009 Modern HDB
      [103.834289, 1.284089]  // 160056 Tiong Bahru Art Deco
    ],
    photo: "./images/stop-5.jpg",
    photoFallback: "linear-gradient(135deg,#475569,#1e293b)",
    badges: [
      { label: "City Walk", color: "#475569" },
      { label: "Coffee + HDB + Art Deco", color: "#9d5b25" }
    ],
    i18n: {
      en: {
        short: "Tiong Bahru Walk",
        name: "169588 Homemade Coffee + HDB & Tiong Bahru",
        vibe: "Local specialty coffee → modern tall HDBs (163009) → 1930s white Art Deco flats (160056).",
        transit: "Walk ~10m from Red Star to 169588 Coffee → stroll 12m via modern HDBs (163009) into Tiong Bahru heritage lanes (160056).",
        why: "The heart of real Singapore living: indie bakeries, spiral staircases, murals & old-vs-new public housing side by side.",
        tip: "Browse Tiong Bahru Bakery, BooksActually alley murals & Tiong Bahru Market along Eng Hoon St.",
        warn: false,
        rain: "Hop between sheltered HDB void decks and cozy Tiong Bahru cafes (Tiong Bahru Bakery / Flock Cafe) or Tiong Bahru Plaza."
      },
      vi: {
        short: "Phố cổ Tiong Bahru",
        name: "Cà phê 169588 + Khu nhà HDB & Phố cổ Tiong Bahru",
        vibe: "Cà phê nhà làm → khu HDB hiện đại (163009) → chung cư Art Deco trắng thập niên 1930 (160056).",
        transit: "Từ Red Star đi bộ ~10p sang quán cà phê 169588 → tản bộ 12p qua khu HDB 163009 vào phố cổ Tiong Bahru (160056).",
        why: "Cảm nhận đời sống Singapore thật nhất: tiệm bánh thủ công, tranh tường và kiến trúc cổ xen lẫn hiện đại.",
        tip: "Ghé Tiong Bahru Bakery và chụp ảnh cầu thang cong đặc trưng dọc phố Eng Hoon.",
        warn: false,
        rain: "Đi dưới hành lang mái che của các tòa HDB hoặc ngồi cà phê tại Tiong Bahru Bakery / Tiong Bahru Plaza."
      },
      id: {
        short: "Tiong Bahru Walk",
        name: "Kopi 169588 + HDB & Tiong Bahru Art Deco",
        vibe: "Kopi lokal → HDB modern (163009) → apartemen putih Art Deco tahun 1930-an (160056).",
        transit: "Jalan ~10 mnt dari Red Star ke 169588 Coffee → jalan santai 12 mnt lewat HDB 163009 menuju Tiong Bahru (160056).",
        why: "Melihat sisi asli Singapura: kontras perumahan HDB baru & tua, bakery hits, dan mural jalanan.",
        tip: "Mampir Tiong Bahru Bakery & foto di sudut bangunan melengkung putih di Eng Hoon Street.",
        warn: false,
        rain: "Gunakan jalur beratap antar blok HDB atau santai di Tiong Bahru Bakery / Tiong Bahru Plaza."
      },
      zh: {
        short: "中峇鲁漫步",
        name: "169588 手作咖啡 + 现代组屋 & 中峇鲁老建筑",
        vibe: "社区宝藏咖啡 → 现代高楼组屋（163009）→ 1930 年代白色 Art Deco 老组屋（160056）。",
        transit: "红星步行约 10 分钟到 169588 喝咖啡 → 步行经现代组屋区 163009 漫步进入中峇鲁老社区 160056。",
        why: "最地道的新加坡生活切片：新旧组屋同框、弧形外楼梯、社区壁画与独立面包咖啡店。",
        tip: "顺路可逛 Tiong Bahru Bakery、Eng Hoon St 弧形老建筑街角和中峇鲁巴刹。",
        warn: false,
        rain: "组屋底层有连廊可避雨，或直接躲进 Tiong Bahru Bakery / 中峇鲁广场喝咖啡。"
      }
    }
  },
  {
    num: 6,
    act: 3,
    time: "16:30 – 17:45",
    startMin: 990,
    endMin: 1065,
    postal: "098585",
    originPostal: "160056",
    destQuery: "VivoCity NTUC FairPrice Xtra Singapore 098585",
    mode: "transit",
    coords: [103.822954, 1.264371],
    camera: { center: [103.822954, 1.264371], zoom: 16.0, pitch: 48, bearing: -10 },
    legColor: "#9900aa",
    legDashed: false,
    routeCoords: [
      [103.834289, 1.284089], // Tiong Bahru
      [103.8336, 1.2884],     // Havelock MRT (TE16)
      [103.839294, 1.281383], // Outram Park MRT (TE17/NE3)
      [103.821573, 1.265499], // HarbourFront MRT (NE1)
      [103.822954, 1.264371]  // VivoCity
    ],
    photo: "./images/stop-6.jpg",
    photoFallback: "linear-gradient(135deg,#7e22ce,#3b0764)",
    badges: [
      { label: "TE Brown · 1 stop", color: "#9d5b25" },
      { label: "NE Purple · 1 stop", color: "#9900aa" },
      { label: "26 min", color: "#475569" }
    ],
    i18n: {
      en: {
        short: "VivoCity Haul",
        name: "VivoCity · FairPrice Xtra Picnic Run",
        vibe: "Stock up on sushi, roast chicken, cut fruit & chilled drinks at B2/L1 hypermarket.",
        transit: "Walk 8m to Havelock MRT → TE Brown 1 stop to Outram Park → NE Purple 1 stop to HarbourFront (VivoCity directly upstairs, 26m).",
        why: "50-minute supply run for sunset beach picnic—much tastier and fairer priced than beach kiosks.",
        tip: "Grab wet wipes, trash bags & chilled cans. Head to Level 3 afterwards for the Sentosa Express monorail!",
        warn: false,
        rain: "VivoCity is Singapore's largest mall—if it storms at 17:30, pivot to dinner & harbor views right inside VivoCity!"
      },
      vi: {
        short: "Siêu thị VivoCity",
        name: "VivoCity · Mua đồ Picnic tại FairPrice Xtra",
        vibe: "Mua sushi, gà quay, trái cây cắt sẵn & đồ uống lạnh cho buổi picnic hoàng hôn.",
        transit: "Đi bộ 8p ra ga Havelock → tuyến Nâu TE 1 trạm tới Outram Park → đổi tuyến Tím NE 1 trạm tới HarbourFront (lên thẳng VivoCity, ~26p).",
        why: "Dành 50 phút mua đồ ăn tươi ngon giá siêu thị trước khi qua đảo Sentosa.",
        tip: "Nhớ mua thêm khăn ướt & túi đựng rác. Mua xong lên thẳng tầng 3 đi tàu điện Sentosa Express!",
        warn: false,
        rain: "VivoCity là trung tâm thương mại lớn nhất Singapore—nếu mưa to lúc 17:30 có thể ăn tối & ngắm vịnh ngay tại đây."
      },
      id: {
        short: "Belanja VivoCity",
        name: "VivoCity · Belanja Piknik di FairPrice Xtra",
        vibe: "Beli sushi, ayam panggang, buah potong & minuman dingin untuk piknik sunset.",
        transit: "Jalan 8 mnt ke MRT Havelock → Jalur Cokelat TE 1 stop ke Outram Park → pindah Jalur Ungu NE 1 stop ke HarbourFront (langsung masuk VivoCity, ~26 mnt).",
        why: "50 menit belanja camilan segar harga supermarket sebelum menyeberang ke Sentosa.",
        tip: "Jangan lupa tisu basah & kantong sampah. Selesai belanja langsung naik ke Lantai 3 untuk Sentosa Express!",
        warn: false,
        rain: "VivoCity mal terbesar di Singapura—kalau hujan deras jam 17:30, makan malam & santai saja di sini."
      },
      zh: {
        short: "怡丰城补给",
        name: "VivoCity 怡丰城 · FairPrice Xtra 野餐采购",
        vibe: "B2/L1 超大超市采购熟食、寿司、切盒水果与冰饮，为海滩日落备货。",
        transit: "步行 8 分钟至 Havelock 站 → 棕线 TE 1 站至 Outram Park 换紫线 NE 1 站至 HarbourFront，直通商场（约 26 分钟）。",
        why: "预留约 50 分钟采购海滩野餐食物，比圣淘沙岛上选择多、价格友好得多。",
        tip: "顺手买湿巾和垃圾袋；买完直接上 3 楼搭圣淘沙捷运（Sentosa Express）进岛！",
        warn: false,
        rain: "VivoCity 是新加坡最大商场，若 17:30 突降大雨可直接改在商场内吃晚餐+顶楼露台看海。"
      }
    }
  },
  {
    num: 7,
    act: 3,
    time: "17:45 – 19:20",
    startMin: 1065,
    endMin: 1160,
    postal: "099538",
    originPostal: "098585",
    destQuery: "Siloso Beach Sentosa Singapore 099538",
    mode: "transit",
    coords: [103.813328, 1.254367],
    camera: { center: [103.813328, 1.254367], zoom: 16.0, pitch: 52, bearing: -35 },
    legColor: "#ea580c",
    legDashed: false,
    routeCoords: [
      [103.822954, 1.264371], // VivoCity L3
      [103.8215, 1.2572],     // Sentosa Gateway
      [103.8180, 1.2520],     // Beach Station
      [103.813328, 1.254367]  // Siloso Beach
    ],
    photo: "./images/stop-7.jpg",
    photoFallback: "linear-gradient(135deg,#ea580c,#9a3412)",
    badges: [
      { label: "Sentosa Express", color: "#ea580c" },
      { label: "Free Beach Shuttle", color: "#0284c7" },
      { label: "🌅 Sunset ~19:00", color: "#d97706" }
    ],
    i18n: {
      en: {
        short: "Siloso Sunset",
        name: "Siloso Beach Sunset Picnic (Sentosa)",
        vibe: "Golden hour sea breeze, sunset glow (~18:50–19:10) & relaxed picnic on the sand.",
        transit: "VivoCity L3 Sentosa Express to Beach Station → free Beach Shuttle / 8m walk to Siloso Beach (~20m).",
        why: "The emotional peak of the day—unpack the VivoCity feast, watch ships & sunset turn the sky orange.",
        tip: "Sunset peaks around 18:50–19:10 in December. Bring a light mat or sit along the paved beachfront steps.",
        warn: false,
        rain: "Move into sheltered beachfront bars (Ola Beach Club / Coastes) or head straight to Resorts World Sentosa covered promenade."
      },
      vi: {
        short: "Hoàng hôn Siloso",
        name: "Picnic Hoàng Hôn Bãi Biển Siloso (Sentosa)",
        vibe: "Gió biển chiều mát, picnic trên cát & ngắm hoàng hôn rực rỡ (~18:50–19:10).",
        transit: "Tầng 3 VivoCity đi tàu Sentosa Express tới Beach Station → xe trung chuyển miễn phí ra Siloso (~20p).",
        why: "Khoảnh khắc đẹp nhất trong ngày—thưởng thức đồ ăn vừa mua và ngắm bầu trời chuyển cam trên biển.",
        tip: "Tháng 12 mặt trời lặn khoảng 18:50–19:10. Có thể trải khăn hoặc ngồi bậc đá ven biển rất sạch.",
        warn: false,
        rain: "Mưa thì ghé quán bar có mái che dọc bãi biển (Coastes / Ola) hoặc đi thẳng sang khu có mái che Resorts World."
      },
      id: {
        short: "Sunset Siloso",
        name: "Piknik Sunset Pantai Siloso (Sentosa)",
        vibe: "Angin laut sore, piknik santai & langit oranye sunset (~18:50–19:10).",
        transit: "Lantai 3 VivoCity naik Sentosa Express ke Beach Station → shuttle gratis ke Pantai Siloso (~20 mnt).",
        why: "Momen puncak hari ini—buka bekal dari VivoCity sambil menikmati matahari terbenam di laut.",
        tip: "Sunset Desember sekitar 18:50–19:10. Bisa duduk di tikar tipis atau tangga batu pinggir pantai.",
        warn: false,
        rain: "Kalau hujan, pindah ke kafe pantai beratap (Coastes / Ola) atau langsung ke area teduh Resorts World Sentosa."
      },
      zh: {
        short: "Siloso 日落野餐",
        name: "圣淘沙 Siloso 海滩日落野餐",
        vibe: "吹海风、吃刚买的野餐大餐，看 18:50–19:10 的南洋金色晚霞。",
        transit: "VivoCity 3 楼搭圣淘沙捷运至 Beach 站 → 转免费海滩接驳车或步行到 Siloso Beach（约 20 分钟）。",
        why: "全天氛围最高潮：摊开超市战利品，配着落日余晖和海浪聊天放空。",
        tip: "12 月日落约在 18:50–19:10，可带轻便野餐垫或直接坐海边干净石阶。",
        warn: false,
        rain: "遇雨躲进海滩边有棚餐吧（Coastes / Ola），或提前进 Resorts World 室内连廊。"
      }
    }
  },
  {
    num: 8,
    act: 4,
    time: "19:20 – 21:05",
    startMin: 1160,
    endMin: 1265,
    postal: "098269 → 140161",
    originPostal: "099538",
    destQuery: "Universal Studios Singapore Globe 098269",
    extraHomeUrl: "https://www.google.com/maps/dir/?api=1&origin=Universal+Studios+Singapore+098269&destination=Singapore+140161&travelmode=transit",
    mode: "transit",
    coords: [103.822667, 1.254201],
    camera: { center: [103.822667, 1.254201], zoom: 16.5, pitch: 52, bearing: 20 },
    legColor: "#6366f1",
    legDashed: false,
    routeCoords: [
      [103.813328, 1.254367], // Siloso
      [103.8180, 1.2520],     // Beach Station
      [103.822667, 1.254201]  // USS Globe
    ],
    photo: "./images/stop-8.jpg",
    photoFallback: "linear-gradient(135deg,#312e81,#1e1b4b)",
    badges: [
      { label: "Free Plaza Photo", color: "#6366f1" },
      { label: "Return ~45m", color: "#475569" }
    ],
    i18n: {
      en: {
        short: "USS Globe & Home",
        name: "Universal Studios Globe Night Photo & Return",
        vibe: "Lit-up rotating USS Globe in the free outer plaza—perfect group finale shot.",
        transit: "19:20 Beach Shuttle + Sentosa Express 1 stop to Resorts World (~20m). 20:20 return via Sentosa Express to VivoCity → Bus 61/100 or NE→EW MRT home to 140161 (~45m).",
        why: "No ticket needed for the iconic globe plaza. Capture night group photos, grab a quick dessert & head back comfortably by ~21:05.",
        tip: "Free Sentosa Express ride OUT to VivoCity! Tap the Return button below when ready to head back.",
        warn: false,
        rain: "Resorts World plaza has wide covered walkways all the way from the monorail station to the globe edge."
      },
      vi: {
        short: "Quả cầu USS & Về",
        name: "Chụp Đêm Quả Cầu Universal Studios & Về Nhà",
        vibe: "Quả cầu USS phát sáng ngoài quảng trường miễn phí—ảnh kỷ niệm kết ngày tuyệt đẹp.",
        transit: "19:20 xe trung chuyển + Sentosa Express 1 trạm tới Resorts World (~20p). 20:20 về lại VivoCity → Bus 61/100 hoặc tàu NE→EW về 140161 (~45p).",
        why: "Không cần mua vé vào công viên, quảng trường bên ngoài chụp quả cầu lên đèn rất đẹp. Về tới nhà khoảng 21:05.",
        tip: "Tàu Sentosa Express chiều RA về VivoCity hoàn toàn miễn phí!",
        warn: false,
        rain: "Lối đi từ ga Resorts World tới gần quả cầu có mái che rất rộng."
      },
      id: {
        short: "Globe USS & Pulang",
        name: "Foto Malam Globe Universal Studios & Pulang",
        vibe: "Globe USS bercahaya di plaza luar gratis—foto grup penutup yang ikonik.",
        transit: "19:20 shuttle + Sentosa Express 1 stop ke Resorts World (~20 mnt). 20:20 pulang via VivoCity → Bus 61/100 atau MRT NE→EW ke 140161 (~45 mnt).",
        why: "Gratis tanpa tiket taman! Foto malam bareng di depan globe lalu pulang santai, tiba ~21:05.",
        tip: "Sentosa Express arah KELUAR ke VivoCity gratis!",
        warn: false,
        rain: "Area Resorts World punya koridor beratap luas dari stasiun monorel hingga dekat globe."
      },
      zh: {
        short: "环球影城夜景返程",
        name: "环球影城旋转地球仪夜景 & 返程",
        vibe: "外广场免费打卡亮灯旋转地球仪，拍张全天完美收官合照。",
        transit: "19:20 接驳车+捷运 1 站至 Resorts World（约 20 分钟）。20:20 启程返程：捷运回 VivoCity → 巴士 61/100 或紫线换绿线回 140161（约 45 分钟，21:05 到）。",
        why: "外广场无需门票，亮灯后的地球仪夜景最出片，拍完逛逛即可舒心返程。",
        tip: "圣淘沙捷运「出岛回 VivoCity」免费！点下方返程按钮可直接打开回 140161 的公共交通导航。",
        warn: false,
        rain: "Resorts World 捷运站出来一路都有宽大遮雨顶棚，雨天也能从容打卡。"
      }
    }
  }
];

window.SG_UI = {
  en: {
    title: "Singapore One-Day Trail",
    sub: "Sun, 6 Dec · 8 Stops · MRT & Bus",
    rainBtn: "Rain Plan B",
    rainOn: "Rain Mode ON",
    rainPrefix: "🌧️ Rain Plan B: ",
    gpsBtn: "Locate Me",
    gpsActive: "GPS Active",
    gpsDenied: "GPS Off",
    overviewBtn: "Overview",
    expandMap: "Full Map",
    collapseMap: "Split View",
    exploreMap: "Explore Map",
    backStory: "Back to Guide",
    navBtn: "Navigate Here",
    planRouteBtn: "From Prev Stop",
    detailsBtn: "Details",
    hideDetailsBtn: "Map View",
    tipsBtn: "SG Tips",
    pinBtn: "Map Pin",
    focusBtn: "Show on Map",
    returnBtn: "Return → 140161",
    walkBtn: "Walking Route",
    copyOk: "Copied",
    nowTag: "NOW",
    away: (km) => km < 1 ? `${Math.round(km * 1000)} m away` : `${km.toFixed(1)} km away`,
    sunsetIn: (m) => m > 0 ? `Sunset in ${Math.floor(m/60)}h ${m%60}m` : "Sunset / Evening",
    nextStop: "Next",
    allDone: "All 8 Stops Done!",
    visited: "Visited",
    markVisited: "Mark done",
    styleOneMap: "OneMap SG",
    style3D: "Satellite",
    styleClean: "Night",
    tipsTitle: "Singapore Sunday Essentials",
    tips: [
      "💳 Tap any Visa / Mastercard / Apple Pay / Google Pay directly at MRT & bus gates—no transit card needed.",
      "🌧️ December is Northeast Monsoon season: carry a compact umbrella and toggle Rain Plan B anytime.",
      "🥟 Red Star pushcart dim sum stops around 14:00 (lunch ends 15:00)—aim to arrive by 13:40 & book ahead.",
      "🌳 Fort Canning Tree Tunnel gets 20–40 min queues at Sunday midday—watch the clock before dim sum.",
      "🏝️ Sentosa Express ride OUT from Sentosa back to VivoCity is completely FREE."
    ]
  },
  vi: {
    title: "Hành Trình 1 Ngày Singapore",
    sub: "Chủ Nhật 06/12 · 8 Điểm · MRT & Bus",
    rainBtn: "Phương án Mưa",
    rainOn: "Đang bật Mưa",
    rainPrefix: "🌧️ Khi trời mưa: ",
    gpsBtn: "Vị trí tôi",
    gpsActive: "Đang định vị",
    gpsDenied: "GPS tắt",
    overviewBtn: "Toàn tuyến",
    expandMap: "Mở rộng bản đồ",
    collapseMap: "Thu gọn",
    exploreMap: "Xem bản đồ tự do",
    backStory: "Về lịch trình",
    navBtn: "Chỉ đường ngay",
    planRouteBtn: "Từ điểm trước",
    detailsBtn: "Chi tiết",
    hideDetailsBtn: "Xem bản đồ",
    tipsBtn: "Mẹo đi SG",
    pinBtn: "Vị trí",
    focusBtn: "Xem trên bản đồ",
    returnBtn: "Về → 140161",
    walkBtn: "Đường đi bộ",
    copyOk: "Đã chép",
    nowTag: "HIỆN TẠI",
    away: (km) => km < 1 ? `Cách ${Math.round(km * 1000)} m` : `Cách ${km.toFixed(1)} km`,
    sunsetIn: (m) => m > 0 ? `Còn ${Math.floor(m/60)}g ${m%60}p tới hoàng hôn` : "Hoàng hôn / Tối",
    nextStop: "Điểm kế",
    allDone: "Hoàn thành 8/8!",
    visited: "Đã đi",
    markVisited: "Đánh dấu",
    styleOneMap: "OneMap SG",
    style3D: "Vệ tinh",
    styleClean: "Đêm",
    tipsTitle: "Lưu ý nhanh khi đi chơi Singapore",
    tips: [
      "💳 Chạm thẳng thẻ Visa / Mastercard / Apple Pay / Google Pay tại cổng MRT & xe buýt, không cần mua thẻ riêng.",
      "🌧️ Tháng 12 là mùa mưa gió mùa: mang ô nhỏ và bật nút Phương án Mưa bất cứ lúc nào.",
      "🥟 Xe đẩy dim sum Red Star nghỉ khoảng 14:00 (đóng 15:00)—nên tới trước 13:40 và đặt bàn trước.",
      "🌳 Fort Canning Tree Tunnel trưa Chủ nhật hay xếp hàng 20–40 phút—căn giờ để kịp ăn trưa.",
      "🏝️ Chiều về từ đảo Sentosa ra VivoCity bằng Sentosa Express hoàn toàn MIỄN PHÍ."
    ]
  },
  id: {
    title: "Rute 1 Hari Singapura",
    sub: "Minggu, 6 Des · 8 Stop · MRT & Bus",
    rainBtn: "Opsi Hujan",
    rainOn: "Mode Hujan",
    rainPrefix: "🌧️ Jika hujan: ",
    gpsBtn: "Lokasi Saya",
    gpsActive: "GPS Aktif",
    gpsDenied: "GPS Mati",
    overviewBtn: "Semua Rute",
    expandMap: "Peta Penuh",
    collapseMap: "Bagi Layar",
    exploreMap: "Jelajah Peta",
    backStory: "Kembali",
    navBtn: "Navigasi",
    planRouteBtn: "Dari Stop Lalu",
    detailsBtn: "Detail",
    hideDetailsBtn: "Lihat Peta",
    tipsBtn: "Tips SG",
    pinBtn: "Pin Peta",
    focusBtn: "Lihat di Peta",
    returnBtn: "Pulang → 140161",
    walkBtn: "Rute Jalan",
    copyOk: "Tersalin",
    nowTag: "SEKARANG",
    away: (km) => km < 1 ? `${Math.round(km * 1000)} m lagi` : `${km.toFixed(1)} km lagi`,
    sunsetIn: (m) => m > 0 ? `Sunset ${Math.floor(m/60)}j ${m%60}m lagi` : "Sunset / Malam",
    nextStop: "Berikutnya",
    allDone: "Selesai 8/8!",
    visited: "Selesai",
    markVisited: "Tandai",
    styleOneMap: "OneMap SG",
    style3D: "Satelit",
    styleClean: "Malam",
    tipsTitle: "Tips Praktis Hari Minggu di Singapura",
    tips: [
      "💳 Langsung tap Visa / Mastercard / Apple Pay / Google Pay di gerbang MRT & bus—tidak perlu beli kartu khusus.",
      "🌧️ Desember musim hujan monsun: bawa payung lipat dan aktifkan Opsi Hujan kapan saja.",
      "🥟 Kereta dim sum Red Star berhenti ~14:00 (tutup 15:00)—usahakan tiba sebelum 13:40 & reservasi dulu.",
      "🌳 Antrean Tree Tunnel Fort Canning bisa 20–40 menit saat Minggu siang—jaga waktu sebelum makan siang.",
      "🏝️ Sentosa Express arah KELUAR dari Sentosa kembali ke VivoCity GRATIS."
    ]
  },
  zh: {
    title: "新加坡一日实景导览",
    sub: "12月6日 周日 · 8站 · 地铁 + 公交",
    rainBtn: "雨天预案",
    rainOn: "已开雨天预案",
    rainPrefix: "🌧️ 雨天 Plan B：",
    gpsBtn: "我的位置",
    gpsActive: "定位中",
    gpsDenied: "未开定位",
    overviewBtn: "看全程",
    expandMap: "放大地图",
    collapseMap: "恢复分屏",
    exploreMap: "自由缩放地图",
    backStory: "返回行程",
    navBtn: "实时导航去这里",
    planRouteBtn: "上一站路线",
    detailsBtn: "展开详情",
    hideDetailsBtn: "收起看图",
    tipsBtn: "实用贴士",
    pinBtn: "地图定位",
    focusBtn: "地图聚焦",
    returnBtn: "返程 → 140161",
    walkBtn: "步行路线",
    copyOk: "已复制",
    nowTag: "当前",
    away: (km) => km < 1 ? `距你 ${Math.round(km * 1000)} m` : `距你 ${km.toFixed(1)} km`,
    sunsetIn: (m) => m > 0 ? `距日落 ${Math.floor(m/60)}h ${m%60}m` : "日落 / 夜景时段",
    nextStop: "下一站",
    allDone: "8 站全部打卡完成！",
    visited: "已打卡",
    markVisited: "打卡",
    styleOneMap: "官方图",
    style3D: "卫星图",
    styleClean: "暗夜图",
    tipsTitle: "新加坡周日出行实用贴士",
    tips: [
      "💳 地铁和公交直接刷 Visa / Mastercard / Apple Pay / Google Pay，无需另买交通卡。",
      "🌧️ 12 月东北季风易有午后阵雨，随身带晴雨伞，顶部可随时一键开启「雨天预案」。",
      "🥟 红星酒家手推车约 14:00 收车（午市 15:00 结束），建议提前订位并争取 13:40 前落座。",
      "🌳 福康宁树洞周日中午常排队 20–40 分钟，注意控制时间避免错过红星推车点心。",
      "🏝️ 圣淘沙捷运「出岛回 VivoCity」完全免费。"
    ]
  }
};

window.sgLiveNavUrl = (stop) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(stop.destQuery)}&travelmode=${stop.mode}`;

window.sgNavUrl = (stop) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent("Singapore " + stop.originPostal)}&destination=${encodeURIComponent(stop.destQuery)}&travelmode=${stop.mode}`;

window.sgPinUrl = (stop) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stop.destQuery)}`;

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
  const orig = btn.dataset.orig || btn.textContent;
  btn.dataset.orig = orig;
  btn.classList.add("copied");
  btn.textContent = "✓ " + text;
  setTimeout(() => {
    btn.classList.remove("copied");
    btn.textContent = orig;
  }, 1500);
};


window.SG_BADGES_I18N = {
  1: {
    en: [["EW Green","#009645"],["CC Yellow","#d97706"],["30 min","#475569"]],
    vi: [["Tuyến Xanh EW","#009645"],["Tuyến Vàng CC","#d97706"],["30 phút","#475569"]],
    id: [["Hijau EW","#009645"],["Kuning CC","#d97706"],["30 mnt","#475569"]],
    zh: [["绿线 EW","#009645"],["黄线 CC","#d97706"],["约 30 分钟","#475569"]]
  },
  2: {
    en: [["CC Yellow · 2 stops","#d97706"],["North → South Walk","#15803d"]],
    vi: [["Tuyến Vàng CC · 2 trạm","#d97706"],["Đi bộ Bắc → Nam","#15803d"]],
    id: [["Kuning CC · 2 stop","#d97706"],["Jalan Utara → Selatan","#15803d"]],
    zh: [["黄线 CC · 2 站","#d97706"],["北进南出不走回头路","#15803d"]]
  },
  3: {
    en: [["Bus 123 Direct","#0f766e"],["26 min","#475569"]],
    vi: [["Xe buýt 123 thẳng","#0f766e"],["26 phút","#475569"]],
    id: [["Bus 123 Langsung","#0f766e"],["26 mnt","#475569"]],
    zh: [["123 路巴士直达","#0f766e"],["约 26 分钟","#475569"]]
  },
  4: {
    en: [["DT Blue · 1 stop","#005ec4"],["18 min","#475569"],["⚠️ 14:00 Cart Cutoff","#dc2626"]],
    vi: [["Tuyến Xanh DT · 1 trạm","#005ec4"],["18 phút","#475569"],["⚠️ Xe đẩy nghỉ 14:00","#dc2626"]],
    id: [["Biru DT · 1 stop","#005ec4"],["18 mnt","#475569"],["⚠️ Kereta tutup 14:00","#dc2626"]],
    zh: [["蓝线 DT · 1 站","#005ec4"],["约 18 分钟","#475569"],["⚠️ 推车 14:00 收车","#dc2626"]]
  },
  5: {
    en: [["City Walk","#475569"],["Coffee + HDB + Art Deco","#9d5b25"]],
    vi: [["Đi bộ dạo phố","#475569"],["Cà phê + HDB + Phố cổ","#9d5b25"]],
    id: [["Jalan Santai","#475569"],["Kopi + HDB + Art Deco","#9d5b25"]],
    zh: [["城市漫步","#475569"],["咖啡 + 组屋 + 老建筑","#9d5b25"]]
  },
  6: {
    en: [["TE Brown · 1 stop","#9d5b25"],["NE Purple · 1 stop","#9900aa"],["26 min","#475569"]],
    vi: [["Tuyến Nâu TE · 1 trạm","#9d5b25"],["Tuyến Tím NE · 1 trạm","#9900aa"],["26 phút","#475569"]],
    id: [["Cokelat TE · 1 stop","#9d5b25"],["Ungu NE · 1 stop","#9900aa"],["26 mnt","#475569"]],
    zh: [["棕线 TE · 1 站","#9d5b25"],["紫线 NE · 1 站","#9900aa"],["约 26 分钟","#475569"]]
  },
  7: {
    en: [["Sentosa Express","#ea580c"],["Free Beach Shuttle","#0284c7"],["🌅 Sunset ~19:00","#d97706"]],
    vi: [["Tàu Sentosa Express","#ea580c"],["Xe bãi biển miễn phí","#0284c7"],["🌅 Hoàng hôn ~19:00","#d97706"]],
    id: [["Sentosa Express","#ea580c"],["Shuttle Pantai Gratis","#0284c7"],["🌅 Sunset ~19:00","#d97706"]],
    zh: [["圣淘沙捷运","#ea580c"],["免费海滩接驳车","#0284c7"],["🌅 日落约 19:00","#d97706"]]
  },
  8: {
    en: [["Free Plaza Photo","#6366f1"],["Return ~45m","#475569"]],
    vi: [["Quảng trường miễn phí","#6366f1"],["Về nhà ~45p","#475569"]],
    id: [["Plaza Gratis","#6366f1"],["Pulang ~45 mnt","#475569"]],
    zh: [["外广场免费打卡","#6366f1"],["返程约 45 分钟","#475569"]]
  }
};

window.SG_EXTRA_UI = {
  en: {
    layersBtn: "Map",
    layersTitle: "Map Style",
    showRoutes: "Show Route Path",
    routeHint: "Highlighted line = current stop's MRT/bus/walk leg",
    mapOnly: "Map Only",
    guideBtn: "Guide",
    hideGuide: "Map",
    exitPinTitle: "Tanglin Gate South Exit (259569)"
  },
  vi: {
    layersBtn: "Bản đồ",
    layersTitle: "Chế độ bản đồ",
    showRoutes: "Hiện tuyến đường",
    routeHint: "Đường tô đậm = chặng MRT/xe buýt/đi bộ tới điểm đang chọn",
    mapOnly: "Chỉ bản đồ",
    guideBtn: "Lịch trình",
    hideGuide: "Bản đồ",
    exitPinTitle: "Cổng Nam Tanglin Gate (259569)"
  },
  id: {
    layersBtn: "Peta",
    layersTitle: "Tampilan Peta",
    showRoutes: "Tampilkan Rute",
    routeHint: "Garis terang = rute MRT/bus/jalan menuju stop aktif",
    mapOnly: "Peta Saja",
    guideBtn: "Panduan",
    hideGuide: "Peta",
    exitPinTitle: "Pintu Selatan Tanglin Gate (259569)"
  },
  zh: {
    layersBtn: "图层",
    layersTitle: "切换底图",
    showRoutes: "显示路线轨迹",
    routeHint: "高亮彩线 = 当前这一站的地铁/公交/步行段（按新加坡地铁线路配色）",
    mapOnly: "全屏看图",
    guideBtn: "行程",
    hideGuide: "看地图",
    exitPinTitle: "植物园南门出口 Tanglin Gate (259569)"
  }
};


window.SG_TIMING = {
  1: {
    icon: "🚇",
    en: { commute: "30m transit", stay: "35m stay", leg: "Walk 11m + EW→CC MRT · 30 min" },
    vi: { commute: "30p đi chuyển", stay: "35p ăn sáng", leg: "Đi bộ 11p + MRT EW→CC · 30 phút" },
    id: { commute: "30m perjalanan", stay: "35m santai", leg: "Jalan 11m + MRT EW→CC · 30 mnt" },
    zh: { commute: "通勤 30 分钟", stay: "停留 35 分钟", leg: "步行 11 分 + 绿线换黄线 · 30 分钟" }
  },
  2: {
    icon: "🚇",
    en: { commute: "10m transit", stay: "90m walk", leg: "CC Yellow 2 stops · 10 min" },
    vi: { commute: "10p tàu MRT", stay: "90p dạo vườn", leg: "Tuyến Vàng CC 2 trạm · 10 phút" },
    id: { commute: "10m MRT", stay: "90m jalan", leg: "Kuning CC 2 stop · 10 mnt" },
    zh: { commute: "通勤 10 分钟", stay: "穿园 90 分钟", leg: "黄线 CC 2 站直达北门 · 10 分钟" }
  },
  3: {
    icon: "🚌",
    en: { commute: "26m bus", stay: "45m visit", leg: "Walk 4m + Bus 123 direct · 26 min" },
    vi: { commute: "26p xe buýt", stay: "45p tham quan", leg: "Đi bộ 4p + Xe buýt 123 · 26 phút" },
    id: { commute: "26m bus", stay: "45m kunjungan", leg: "Jalan 4m + Bus 123 · 26 mnt" },
    zh: { commute: "通勤 26 分钟", stay: "游玩 45 分钟", leg: "步行 4 分 + 123 路巴士直达 · 26 分钟" }
  },
  4: {
    icon: "🚇",
    en: { commute: "18m transit", stay: "70m lunch", leg: "Walk 7m + DT Blue 1 stop · 18 min" },
    vi: { commute: "18p tàu MRT", stay: "70p ăn trưa", leg: "Đi bộ 7p + Tuyến Xanh DT · 18 phút" },
    id: { commute: "18m MRT", stay: "70m makan", leg: "Jalan 7m + Biru DT 1 stop · 18 mnt" },
    zh: { commute: "通勤 18 分钟", stay: "用餐 70 分钟", leg: "步行 7 分 + 蓝线 DT 1 站 · 18 分钟" }
  },
  5: {
    icon: "🚶",
    en: { commute: "22m walk", stay: "68m explore", leg: "Walk 10m coffee + 12m Tiong Bahru · 22 min" },
    vi: { commute: "22p đi bộ", stay: "68p dạo phố", leg: "Đi bộ 10p cà phê + 12p phố cổ · 22 phút" },
    id: { commute: "22m jalan", stay: "68m jelajah", leg: "Jalan 10m kopi + 12m Tiong Bahru · 22 mnt" },
    zh: { commute: "步行 22 分钟", stay: "逛拍 68 分钟", leg: "步行 10 分咖啡 + 12 分进中峇鲁 · 22 分钟" }
  },
  6: {
    icon: "🚇",
    en: { commute: "26m transit", stay: "50m shop", leg: "TE Brown 1 stop → NE Purple 1 stop · 26 min" },
    vi: { commute: "26p tàu MRT", stay: "50p mua đồ", leg: "Nâu TE → Tím NE · 26 phút" },
    id: { commute: "26m MRT", stay: "50m belanja", leg: "Cokelat TE → Ungu NE · 26 mnt" },
    zh: { commute: "通勤 26 分钟", stay: "采购 50 分钟", leg: "棕线 TE → 紫线 NE 直通商场 · 26 分钟" }
  },
  7: {
    icon: "🚝",
    en: { commute: "20m monorail", stay: "75m sunset", leg: "Sentosa Express + Free Beach Shuttle · 20 min" },
    vi: { commute: "20p tàu đảo", stay: "75p hoàng hôn", leg: "Sentosa Express + Xe miễn phí · 20 phút" },
    id: { commute: "20m monorel", stay: "75m sunset", leg: "Sentosa Express + Shuttle gratis · 20 mnt" },
    zh: { commute: "进岛 20 分钟", stay: "日落 75 分钟", leg: "圣淘沙捷运 + 免费海滩接驳车 · 20 分钟" }
  },
  8: {
    icon: "🚝",
    en: { commute: "20m + 45m home", stay: "40m photos", leg: "Shuttle + Express 1 stop · 20 min (Return 45m)" },
    vi: { commute: "20p + 45p về", stay: "40p chụp đêm", leg: "Xe trung chuyển + 1 trạm · 20p (Về 45p)" },
    id: { commute: "20m + 45m pulang", stay: "40m foto", leg: "Shuttle + 1 stop · 20 mnt (Pulang 45m)" },
    zh: { commute: "20 分 + 返程 45 分", stay: "夜景 40 分钟", leg: "接驳车 + 捷运 1 站 · 20 分钟（返程 45 分）" }
  }
};

window.SG_TL_UI = {
  en: {
    timelineBtn: "Timeline",
    cardsBtn: "Cards",
    timelineTitle: "Full Day Timeline",
    timelineSub: "09:30 – 21:05 · Total transit ~3h 15m across 8 stops",
    startNode: "09:30 · Depart Queenstown (140161)",
    endNode: "20:20 → 21:05 · Return to 140161 (~45 min via Sentosa Express + Bus 61/100 or MRT)",
    tapHint: "Tap any stop to fly there on the map"
  },
  vi: {
    timelineBtn: "Lịch trình",
    cardsBtn: "Thẻ chi tiết",
    timelineTitle: "Lịch Trình Cả Ngày",
    timelineSub: "09:30 – 21:05 · Tổng di chuyển ~3g 15p qua 8 điểm",
    startNode: "09:30 · Xuất phát từ Queenstown (140161)",
    endNode: "20:20 → 21:05 · Về lại 140161 (~45 phút qua Sentosa Express + Bus/MRT)",
    tapHint: "Chạm bất kỳ điểm nào để bản đồ bay tới"
  },
  id: {
    timelineBtn: "Timeline",
    cardsBtn: "Kartu",
    timelineTitle: "Timeline Seharian",
    timelineSub: "09:30 – 21:05 · Total perjalanan ~3j 15m (8 stop)",
    startNode: "09:30 · Berangkat dari Queenstown (140161)",
    endNode: "20:20 → 21:05 · Pulang ke 140161 (~45 mnt via Sentosa Express + Bus/MRT)",
    tapHint: "Ketuk destinasi mana saja untuk melihat di peta"
  },
  zh: {
    timelineBtn: "时间轴",
    cardsBtn: "卡片视图",
    timelineTitle: "全天完整时间轴",
    timelineSub: "09:30 – 21:05 · 8 站累计通行约 3 小时 15 分钟",
    startNode: "09:30 · 从女皇镇出发（140161）",
    endNode: "20:20 → 21:05 · 返程回 140161（圣淘沙捷运 + 61/100 巴士或地铁，约 45 分钟）",
    tapHint: "点任意一站即可在地图上飞行聚焦"
  }
};
