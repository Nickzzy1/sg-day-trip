// Private Group Auth Gate (password: nosql on Cloudflare Worker) + Per-Stop & All-Photos Shared Gallery
(function () {
  const DEFAULT_API = "https://sg-day-trip-gallery.nickzzy1.workers.dev";
  const urlParams = new URLSearchParams(window.location.search);
  const overrideApi = urlParams.get("api");
  const API_BASE = (overrideApi && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(overrideApi))
    ? overrideApi.replace(/\/+$/, "")
    : DEFAULT_API.replace(/\/+$/, "");

  const TOKEN_KEY = "sg_auth_token_v1";
  const AUTHOR_KEY = "sg_gallery_author_v1";

  const I18N = {
    en: {
      gateBadge: "PRIVATE GROUP GUIDE",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Enter the group password to unlock the live map & shared photo journal. Your device stays signed in.",
      gatePlaceholder: "Enter password",
      gateBtn: "Unlock Guide",
      gateUnlocking: "Checking...",
      gateWrong: "Incorrect password — try lowercase.",
      gateNetErr: "Cannot reach gallery server right now.",
      secPhotos: "Shared Moments",
      addPhotos: "Add Photos",
      emptyPhotos: "No photos at this stop yet — tap to share the first moment",
      uploadTitle: "Upload Photos",
      stopLabel: "Which stop?",
      authorLabel: "Your name (optional)",
      authorPlaceholder: "e.g. Nick",
      captionLabel: "Caption (optional)",
      captionPlaceholder: "Short note about this moment...",
      pickFiles: "Choose Photos (Multi-select)",
      pickedCount: (n) => `${n} photo${n > 1 ? "s" : ""} selected`,
      uploadBtn: "Upload Now",
      uploading: (i, n) => `Compressing & uploading ${i} / ${n}...`,
      uploadErr: "Upload failed — please try again.",
      deleteBtn: "Delete",
      confirmDelete: "Remove this photo from the shared gallery?",
      saveBtn: "Open Full Image",
      signOut: "Lock Guide",
      photosTab: "Photos",
      allPhotosTitle: "All Shared Photos",
      allPhotosMenu: "All Photos",
      allFilter: "All",
      albumSummary: (n, stops) => n === 0
        ? "No photos uploaded yet"
        : `${n} photo${n > 1 ? "s" : ""} across ${stops} stop${stops > 1 ? "s" : ""}`,
      albumEmptyTitle: "Your shared trip album is ready",
      albumEmptySub: "Upload photos from any stop and view every moment of the day in one place.",
      albumEmptyCta: "Upload First Photo",
      rainTag: "Rain Plan",
      anonymous: "Team"
    },
    vi: {
      gateBadge: "PRIVATE GROUP GUIDE",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Enter the group password to unlock the live map & shared photo journal. Your device stays signed in.",
      gatePlaceholder: "Enter password",
      gateBtn: "Unlock Guide",
      gateUnlocking: "Checking...",
      gateWrong: "Incorrect password — try lowercase.",
      gateNetErr: "Cannot reach gallery server right now.",
      secPhotos: "Khoảnh khắc chung",
      addPhotos: "Thêm ảnh",
      emptyPhotos: "Chưa có ảnh tại điểm này — chạm để chia sẻ tấm đầu tiên",
      uploadTitle: "Tải ảnh lên",
      stopLabel: "Chọn điểm dừng",
      authorLabel: "Tên của bạn (tùy chọn)",
      authorPlaceholder: "VD: Minh",
      captionLabel: "Chú thích (tùy chọn)",
      captionPlaceholder: "Ghi chú ngắn về bức ảnh...",
      pickFiles: "Chọn ảnh (chọn nhiều tấm)",
      pickedCount: (n) => `Đã chọn ${n} ảnh`,
      uploadBtn: "Tải lên ngay",
      uploading: (i, n) => `Đang nén & tải lên ${i} / ${n}...`,
      uploadErr: "Tải lên thất bại — thử lại nhé.",
      deleteBtn: "Xóa",
      confirmDelete: "Xóa ảnh này khỏi album chung?",
      saveBtn: "Mở ảnh gốc",
      signOut: "Khóa trang",
      photosTab: "Ảnh",
      allPhotosTitle: "Tất cả ảnh chung",
      allPhotosMenu: "Tất cả ảnh",
      allFilter: "Tất cả",
      albumSummary: (n, stops) => n === 0 ? "Chưa có ảnh nào" : `${n} ảnh tại ${stops} điểm dừng`,
      albumEmptyTitle: "Album chung đã sẵn sàng",
      albumEmptySub: "Tải ảnh từ bất kỳ điểm nào để xem trọn bộ kỷ niệm trong ngày tại một nơi.",
      albumEmptyCta: "Tải tấm ảnh đầu tiên",
      rainTag: "Mưa",
      anonymous: "Nhóm"
    },
    id: {
      gateBadge: "PRIVATE GROUP GUIDE",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Enter the group password to unlock the live map & shared photo journal. Your device stays signed in.",
      gatePlaceholder: "Enter password",
      gateBtn: "Unlock Guide",
      gateUnlocking: "Checking...",
      gateWrong: "Incorrect password — try lowercase.",
      gateNetErr: "Cannot reach gallery server right now.",
      secPhotos: "Momen Bersama",
      addPhotos: "Tambah Foto",
      emptyPhotos: "Belum ada foto di titik ini — ketuk untuk unggah foto pertama",
      uploadTitle: "Unggah Foto",
      stopLabel: "Pilih titik singgah",
      authorLabel: "Nama Anda (opsional)",
      authorPlaceholder: "mis. Budi",
      captionLabel: "Keterangan (opsional)",
      captionPlaceholder: "Catatan singkat momen ini...",
      pickFiles: "Pilih Foto (bisa banyak)",
      pickedCount: (n) => `${n} foto dipilih`,
      uploadBtn: "Unggah Sekarang",
      uploading: (i, n) => `Mengompres & mengunggah ${i} / ${n}...`,
      uploadErr: "Gagal mengunggah — silakan coba lagi.",
      deleteBtn: "Hapus",
      confirmDelete: "Hapus foto ini dari galeri bersama?",
      saveBtn: "Buka Gambar Penuh",
      signOut: "Kunci Panduan",
      photosTab: "Foto",
      allPhotosTitle: "Semua Foto Bersama",
      allPhotosMenu: "Semua Foto",
      allFilter: "Semua",
      albumSummary: (n, stops) => n === 0 ? "Belum ada foto" : `${n} foto di ${stops} lokasi`,
      albumEmptyTitle: "Album bersama siap diisi",
      albumEmptySub: "Unggah foto dari lokasi mana saja dan lihat seluruh momen hari ini di satu tempat.",
      albumEmptyCta: "Unggah Foto Pertama",
      rainTag: "Hujan",
      anonymous: "Tim"
    },
    zh: {
      gateBadge: "PRIVATE GROUP GUIDE",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Enter the group password to unlock the live map & shared photo journal. Your device stays signed in.",
      gatePlaceholder: "Enter password",
      gateBtn: "Unlock Guide",
      gateUnlocking: "Checking...",
      gateWrong: "Incorrect password — try lowercase.",
      gateNetErr: "Cannot reach gallery server right now.",
      secPhotos: "本站点共享照片",
      addPhotos: "上传照片",
      emptyPhotos: "这一站还没有照片，点击上传第一张合影吧",
      uploadTitle: "上传照片",
      stopLabel: "选择站点",
      authorLabel: "你的昵称（可选）",
      authorPlaceholder: "例如 Nick",
      captionLabel: "配文（可选）",
      captionPlaceholder: "写一句此刻的记录...",
      pickFiles: "选择照片（支持多选）",
      pickedCount: (n) => `已选 ${n} 张照片`,
      uploadBtn: "立即上传",
      uploading: (i, n) => `正在压缩并上传 ${i} / ${n}...`,
      uploadErr: "上传失败，请重试。",
      deleteBtn: "删除",
      confirmDelete: "确定从共享相册删除这张照片吗？",
      saveBtn: "查看原图 / 保存",
      signOut: "锁定退出",
      photosTab: "照片墙",
      allPhotosTitle: "全部共享照片",
      allPhotosMenu: "全部照片",
      allFilter: "全部",
      albumSummary: (n, stops) => n === 0 ? "还没有上传照片" : `共 ${n} 张照片 · 覆盖 ${stops} 个站点`,
      albumEmptyTitle: "团队共享相册已就绪",
      albumEmptySub: "支持按站点上传，在这里一站式浏览今天所有的照片与回忆。",
      albumEmptyCta: "上传第一张照片",
      rainTag: "雨天方案",
      anonymous: "同行伙伴"
    }
  };

  const SVG = {
    cam: `<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    plus: `<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    trash: `<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
    download: `<svg class="ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`
  };

  let state = {
    configured: API_BASE && API_BASE.startsWith("http"),
    token: (window.SG_STORAGE ? window.SG_STORAGE.get(TOKEN_KEY, "") : "") || "",
    photos: [],
    counts: {},
    albumFilter: "all", // "all" or "<plan>:<stop>"
    uploadTarget: { stop: 1, plan: "sunny" },
    selectedFiles: [],
    lightboxList: [],
    lightboxIdx: 0,
    onChange: null,
    getContext: null
  };

  function getLang() {
    return (window.__SG_LANG && I18N[window.__SG_LANG]) ? window.__SG_LANG : "en";
  }

  function t() {
    return I18N[getLang()];
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatTime(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
    } catch (_) {
      return "";
    }
  }

  function getStopMeta(plan, stopNum) {
    const arr = plan === "rain" ? (window.SG_RAIN_STOPS || []) : (window.SG_STOPS || []);
    const s = arr.find(x => Number(x.num) === Number(stopNum));
    const lang = getLang();
    if (!s) return { short: `Stop ${stopNum}`, name: `Stop ${stopNum}`, time: "" };
    const si = s.i18n[lang] || s.i18n.en;
    return { short: si.short || si.name, name: si.name, time: s.time || "" };
  }

  function showGate(show, errorMsg = "") {
    const gate = document.getElementById("authGate");
    if (!gate) return;
    gate.classList.toggle("open", show);
    document.body.classList.toggle("auth-locked", show);
    const errEl = document.getElementById("authGateErr");
    if (errEl) {
      errEl.textContent = errorMsg;
      errEl.style.display = errorMsg ? "block" : "none";
    }
    if (show) {
      updateGateCopy();
      setTimeout(() => document.getElementById("authPasswordInput")?.focus(), 80);
    }
  }

  function updateGateCopy() {
    // Keep the entry password gate strictly in English for international guests
    const en = I18N.en;
    const tr = t();
    const total = state.photos.length;
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("authGateBadge", en.gateBadge);
    set("authGateTitle", en.gateTitle);
    set("authGateSub", en.gateSub);
    set("authSubmitBtn", en.gateBtn);
    set("signOutBtnText", tr.signOut);
    set("menuPhotosText", total ? `${tr.allPhotosMenu} (${total})` : tr.allPhotosMenu);
    set("mPhotosText", total ? `${tr.photosTab} ${total}` : tr.photosTab);
    set("tabPhotosBtn", total ? `${tr.photosTab} (${total})` : tr.photosTab);
    set("allPhotosModalTitle", tr.allPhotosTitle);
    const modal = document.getElementById("allPhotosModal");
    if (modal && modal.classList.contains("open")) {
      renderAllPhotosModal();
    }
    const inp = document.getElementById("authPasswordInput");
    if (inp) inp.placeholder = en.gatePlaceholder;
  }

  async function apiFetch(path, opts = {}) {
    const headers = new Headers(opts.headers || {});
    if (state.token) headers.set("Authorization", `Bearer ${state.token}`);
    const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
    if (res.status === 401 && path !== "/api/auth/login") {
      state.token = "";
      if (window.SG_STORAGE) window.SG_STORAGE.set(TOKEN_KEY, "");
      showGate(true);
    }
    return res;
  }

  async function refreshPhotos() {
    if (!state.configured || !state.token) return;
    try {
      const res = await apiFetch("/api/photos");
      if (!res.ok) return;
      const data = await res.json();
      if (data.ok) {
        state.photos = Array.isArray(data.photos) ? data.photos : [];
        state.counts = data.counts || {};
        if (typeof state.onChange === "function") state.onChange();
        updateGateCopy();
      }
    } catch (_) {}
  }

  async function compressImage(file, maxDim = 1600, quality = 0.82) {
    if (file.size <= 400 * 1024 && (file.type === "image/jpeg" || file.type === "image/webp")) {
      return file;
    }
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob((blob) => {
          if (!blob) return reject(new Error("Compression failed"));
          const outName = (file.name || "photo").replace(/\.[^.]+$/, "") + ".jpg";
          resolve(new File([blob], outName, { type: "image/jpeg" }));
        }, "image/jpeg", quality);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Image decode failed"));
      };
      img.src = url;
    });
  }

  function getStopPhotos(stopNum, plan) {
    return state.photos.filter(p => Number(p.stop) === Number(stopNum) && p.plan === plan);
  }

  function buildStopSection(stopNum, plan) {
    if (!state.configured) return "";
    const tr = t();
    const list = getStopPhotos(stopNum, plan);
    const header = `
      <div class="moment-head">
        <h3 class="sec-label" style="margin:0;">${tr.secPhotos} ${list.length ? `<span class="moment-count">${list.length}</span>` : ""}</h3>
        <button class="moment-add-btn" type="button" onclick="SG_GALLERY.openUpload(${stopNum}, '${plan}')">
          ${SVG.plus} <span>${tr.addPhotos}</span>
        </button>
      </div>
    `;
    if (list.length === 0) {
      return `
        <div class="art-section moment-sec">
          ${header}
          <button class="moment-empty" type="button" onclick="SG_GALLERY.openUpload(${stopNum}, '${plan}')">
            ${SVG.cam}
            <span>${tr.emptyPhotos}</span>
          </button>
        </div>
      `;
    }
    const tiles = list.map((p, idx) => `
      <button class="moment-tile" type="button" onclick="SG_GALLERY.openLightbox(${stopNum}, '${plan}', ${idx})" aria-label="${escHtml(p.caption || p.author || 'Photo')}">
        <img src="${escHtml(p.url)}" alt="${escHtml(p.caption || 'Shared photo')}" loading="lazy" />
        ${p.author ? `<span class="moment-badge">${escHtml(p.author)}</span>` : ""}
      </button>
    `).join("");
    return `
      <div class="art-section moment-sec">
        ${header}
        <div class="moment-grid">${tiles}</div>
      </div>
    `;
  }

  // Build unified "All Shared Photos" album view (grouped chronologically by stop, with filter pills)
  function getGroupedAlbum() {
    const groupsMap = new Map();
    for (const p of state.photos) {
      const plan = p.plan === "rain" ? "rain" : "sunny";
      const stop = Number(p.stop);
      const key = `${plan}:${stop}`;
      if (!groupsMap.has(key)) {
        groupsMap.set(key, { key, plan, stop, photos: [] });
      }
      groupsMap.get(key).photos.push(p);
    }
    // Sort: sunny stops 1..N first, then rain stops 1..N
    return Array.from(groupsMap.values()).sort((a, b) => {
      if (a.plan !== b.plan) return a.plan === "sunny" ? -1 : 1;
      return a.stop - b.stop;
    });
  }

  function buildAllPhotosHtml() {
    if (!state.configured) return "";
    const tr = t();
    const ctx = typeof state.getContext === "function" ? state.getContext() : { stop: 1, plan: "sunny" };
    const groups = getGroupedAlbum();
    const total = state.photos.length;

    // Reset stale filter if that group was deleted
    if (state.albumFilter !== "all" && !groups.some(g => g.key === state.albumFilter)) {
      state.albumFilter = "all";
    }

    const topBar = `
      <div class="album-toolbar">
        <span class="album-summary">${tr.albumSummary(total, groups.length)}</span>
        <button class="moment-add-btn" type="button" onclick="SG_GALLERY.openUpload(${ctx.stop}, '${ctx.plan}')">
          ${SVG.plus} <span>${tr.addPhotos}</span>
        </button>
      </div>
    `;

    if (total === 0) {
      return `
        <div class="album-wrap">
          ${topBar}
          <div class="album-empty">
            <div class="album-empty-ico">${SVG.cam}</div>
            <div class="album-empty-title">${tr.albumEmptyTitle}</div>
            <p class="album-empty-sub">${tr.albumEmptySub}</p>
            <button class="auth-submit" type="button" style="padding:0 18px;height:38px;font-size:13px;" onclick="SG_GALLERY.openUpload(${ctx.stop}, '${ctx.plan}')">
              ${tr.albumEmptyCta}
            </button>
          </div>
        </div>
      `;
    }

    const filterHtml = groups.length > 1
      ? `<div class="album-filters">
          <button type="button" class="album-chip ${state.albumFilter === "all" ? "active" : ""}" onclick="SG_GALLERY.setAlbumFilter('all')">${tr.allFilter} (${total})</button>
          ${groups.map(g => {
            const meta = getStopMeta(g.plan, g.stop);
            const prefix = g.plan === "rain" ? `${tr.rainTag} #${g.stop}` : `#${g.stop}`;
            return `<button type="button" class="album-chip ${state.albumFilter === g.key ? "active" : ""}" onclick="SG_GALLERY.setAlbumFilter('${g.key}')">${prefix} ${escHtml(meta.short)} (${g.photos.length})</button>`;
          }).join("")}
        </div>`
      : "";

    const visibleGroups = state.albumFilter === "all"
      ? groups
      : groups.filter(g => g.key === state.albumFilter);

    // Flatten visible photos in display order so Lightbox navigates seamlessly across all visible photos
    const flatVisible = [];
    visibleGroups.forEach(g => g.photos.forEach(p => flatVisible.push(p)));

    let globalIdx = 0;
    const sectionsHtml = visibleGroups.map(g => {
      const meta = getStopMeta(g.plan, g.stop);
      const badge = g.plan === "rain" ? `<span class="album-rain-tag">${tr.rainTag}</span>` : "";
      const tiles = g.photos.map(p => {
        const idx = globalIdx++;
        return `
          <button class="moment-tile" type="button" onclick="SG_GALLERY.openAlbumLightbox(${idx})" aria-label="${escHtml(p.caption || p.author || meta.name)}">
            <img src="${escHtml(p.url)}" alt="${escHtml(p.caption || meta.name)}" loading="lazy" />
            ${p.author ? `<span class="moment-badge">${escHtml(p.author)}</span>` : ""}
          </button>
        `;
      }).join("");
      return `
        <section class="album-group">
          <div class="album-group-head">
            <div class="album-group-title">
              <span class="album-num">${g.stop}</span>
              <div>
                <div class="album-stop-name">${escHtml(meta.name)} ${badge}</div>
                <div class="album-stop-meta">${escHtml(meta.time)}${meta.time ? " · " : ""}${g.photos.length}</div>
              </div>
            </div>
            <button class="album-mini-add" type="button" onclick="SG_GALLERY.openUpload(${g.stop}, '${g.plan}')" title="${tr.addPhotos}" aria-label="${tr.addPhotos}">
              ${SVG.plus}
            </button>
          </div>
          <div class="moment-grid">${tiles}</div>
        </section>
      `;
    }).join("");

    state._lastFlatAlbum = flatVisible;

    return `
      <div class="album-wrap">
        ${topBar}
        ${filterHtml}
        ${sectionsHtml}
      </div>
    `;
  }

  function renderAllPhotosModal() {
    const body = document.getElementById("allPhotosModalBody");
    const sub = document.getElementById("allPhotosModalSub");
    if (!body) return;
    const tr = t();
    const groups = getGroupedAlbum();
    if (sub) sub.textContent = tr.albumSummary(state.photos.length, groups.length);
    body.innerHTML = buildAllPhotosHtml();
  }

  function openAllPhotosModal() {
    if (!state.configured) return;
    if (!state.token) { showGate(true); return; }
    document.getElementById("allPhotosModalTitle").textContent = t().allPhotosTitle;
    renderAllPhotosModal();
    document.getElementById("allPhotosModal").classList.add("open");
    refreshPhotos();
  }

  function closeAllPhotosModal() {
    document.getElementById("allPhotosModal")?.classList.remove("open");
  }

  function setAlbumFilter(key) {
    state.albumFilter = key;
    if (typeof state.onChange === "function") state.onChange();
    const modal = document.getElementById("allPhotosModal");
    if (modal && modal.classList.contains("open")) renderAllPhotosModal();
  }

  function getPeekBadgeHtml(stopNum, plan) {
    if (!state.configured) return "";
    const n = state.counts[`${plan}:${stopNum}`] || 0;
    if (!n) return "";
    return `<span class="peek-photo-pill">${SVG.cam} ${n}</span>`;
  }

  function populateStopSelect(plan, selectedStop) {
    const sel = document.getElementById("upStopSelect");
    if (!sel) return;
    const arr = plan === "rain" ? (window.SG_RAIN_STOPS || []) : (window.SG_STOPS || []);
    const lang = getLang();
    sel.innerHTML = arr.map(s => {
      const si = s.i18n[lang] || s.i18n.en;
      return `<option value="${s.num}" ${Number(s.num) === Number(selectedStop) ? "selected" : ""}>#${s.num} · ${escHtml(si.name)}</option>`;
    }).join("");
  }

  function openUpload(stopNum, plan) {
    if (!state.configured) return;
    if (!state.token) { showGate(true); return; }
    const ctx = typeof state.getContext === "function" ? state.getContext() : { stop: 1, plan: "sunny" };
    const targetPlan = plan || ctx.plan || "sunny";
    const targetStop = Number(stopNum) || ctx.stop || 1;
    state.uploadTarget = { stop: targetStop, plan: targetPlan };
    state.selectedFiles = [];
    const tr = t();
    document.getElementById("upModalTitle").textContent = tr.uploadTitle;
    document.getElementById("upStopLabel").textContent = tr.stopLabel;
    populateStopSelect(targetPlan, targetStop);
    document.getElementById("upAuthorLabel").textContent = tr.authorLabel;
    const authorEl = document.getElementById("upAuthorInput");
    authorEl.placeholder = tr.authorPlaceholder;
    authorEl.value = (window.SG_STORAGE ? window.SG_STORAGE.get(AUTHOR_KEY, "") : "") || "";
    document.getElementById("upCaptionLabel").textContent = tr.captionLabel;
    const capEl = document.getElementById("upCaptionInput");
    capEl.placeholder = tr.captionPlaceholder;
    capEl.value = "";
    document.getElementById("upFileInput").value = "";
    document.getElementById("upPickText").textContent = tr.pickFiles;
    document.getElementById("upPreviewStrip").innerHTML = "";
    document.getElementById("upStatus").textContent = "";
    const submitBtn = document.getElementById("upSubmitBtn");
    submitBtn.textContent = tr.uploadBtn;
    submitBtn.disabled = true;
    document.getElementById("uploadModal").classList.add("open");
  }

  function closeUpload() {
    document.getElementById("uploadModal")?.classList.remove("open");
    state.selectedFiles = [];
  }

  async function handleUploadSubmit(e) {
    e.preventDefault();
    if (!state.selectedFiles.length) return;
    const tr = t();
    const sel = document.getElementById("upStopSelect");
    const chosenStop = sel ? Number(sel.value) : state.uploadTarget.stop;
    const author = (document.getElementById("upAuthorInput").value || "").trim();
    const caption = (document.getElementById("upCaptionInput").value || "").trim();
    if (author && window.SG_STORAGE) window.SG_STORAGE.set(AUTHOR_KEY, author);

    const submitBtn = document.getElementById("upSubmitBtn");
    const statusEl = document.getElementById("upStatus");
    submitBtn.disabled = true;

    try {
      const files = state.selectedFiles;
      for (let i = 0; i < files.length; i++) {
        statusEl.textContent = tr.uploading(i + 1, files.length);
        const compressed = await compressImage(files[i]);
        const form = new FormData();
        form.append("file", compressed);
        form.append("plan", state.uploadTarget.plan);
        form.append("stop", String(chosenStop));
        form.append("author", author);
        form.append("caption", caption);
        const res = await apiFetch("/api/photos", { method: "POST", body: form });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || tr.uploadErr);
        }
      }
      await refreshPhotos();
      closeUpload();
    } catch (err) {
      statusEl.textContent = err.message || tr.uploadErr;
      submitBtn.disabled = false;
    }
  }

  function openLightbox(stopNum, plan, idx) {
    const list = getStopPhotos(stopNum, plan);
    if (!list.length) return;
    state.lightboxList = list;
    state.lightboxIdx = Math.max(0, Math.min(idx, list.length - 1));
    renderLightbox();
    document.getElementById("photoLightbox").classList.add("open");
  }

  function openAlbumLightbox(idx) {
    const list = state._lastFlatAlbum && state._lastFlatAlbum.length ? state._lastFlatAlbum : state.photos;
    if (!list.length) return;
    state.lightboxList = [...list];
    state.lightboxIdx = Math.max(0, Math.min(idx, list.length - 1));
    renderLightbox();
    document.getElementById("photoLightbox").classList.add("open");
  }

  function renderLightbox() {
    const tr = t();
    const p = state.lightboxList[state.lightboxIdx];
    if (!p) return closeLightbox();
    const meta = getStopMeta(p.plan, p.stop);
    document.getElementById("lbImg").src = p.url;
    document.getElementById("lbAuthor").textContent = `#${p.stop} ${meta.short} · ${p.author || tr.anonymous} · ${formatTime(p.createdAt)}`;
    document.getElementById("lbCaption").textContent = p.caption || "";
    document.getElementById("lbCaption").style.display = p.caption ? "block" : "none";
    document.getElementById("lbCounter").textContent = `${state.lightboxIdx + 1} / ${state.lightboxList.length}`;
    const saveEl = document.getElementById("lbSaveLink");
    saveEl.href = p.url;
    saveEl.innerHTML = `${SVG.download} <span>${tr.saveBtn}</span>`;
    document.getElementById("lbDeleteBtn").innerHTML = `${SVG.trash} <span>${tr.deleteBtn}</span>`;
    document.getElementById("lbPrevBtn").style.visibility = state.lightboxList.length > 1 ? "visible" : "hidden";
    document.getElementById("lbNextBtn").style.visibility = state.lightboxList.length > 1 ? "visible" : "hidden";
  }

  function closeLightbox() {
    document.getElementById("photoLightbox")?.classList.remove("open");
  }

  async function deleteCurrentPhoto() {
    const tr = t();
    const p = state.lightboxList[state.lightboxIdx];
    if (!p) return;
    if (!window.confirm(tr.confirmDelete)) return;
    const res = await apiFetch(`/api/photos/${encodeURIComponent(p.id)}`, { method: "DELETE" });
    if (res.ok) {
      state.lightboxList.splice(state.lightboxIdx, 1);
      await refreshPhotos();
      if (!state.lightboxList.length) closeLightbox();
      else {
        state.lightboxIdx = Math.min(state.lightboxIdx, state.lightboxList.length - 1);
        renderLightbox();
      }
    }
  }

  function signOut() {
    state.token = "";
    state.photos = [];
    state.counts = {};
    if (window.SG_STORAGE) window.SG_STORAGE.set(TOKEN_KEY, "");
    closeAllPhotosModal();
    if (typeof state.onChange === "function") state.onChange();
    showGate(true);
  }

  function init({ onChange, getContext }) {
    state.onChange = onChange;
    state.getContext = getContext;
    const signOutSec = document.getElementById("signOutSec");
    if (signOutSec) signOutSec.style.display = state.configured ? "block" : "none";
    const menuPhotosSec = document.getElementById("menuPhotosSec");
    if (menuPhotosSec) menuPhotosSec.style.display = state.configured ? "block" : "none";

    const form = document.getElementById("authGateForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const en = I18N.en;
        const input = document.getElementById("authPasswordInput");
        const btn = document.getElementById("authSubmitBtn");
        const pwd = (input.value || "").trim();
        if (!pwd) return;
        btn.disabled = true;
        btn.textContent = en.gateUnlocking;
        showGate(true, "");
        try {
          const res = await fetch(`${API_BASE}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: pwd })
          });
          if (res.status === 401) {
            showGate(true, en.gateWrong);
            input.select();
          } else if (!res.ok) {
            showGate(true, en.gateNetErr);
          } else {
            const data = await res.json();
            state.token = data.token;
            if (window.SG_STORAGE) window.SG_STORAGE.set(TOKEN_KEY, data.token);
            input.value = "";
            showGate(false);
            await refreshPhotos();
          }
        } catch (_) {
          showGate(true, en.gateNetErr);
        } finally {
          btn.disabled = false;
          btn.textContent = en.gateBtn;
        }
      });
    }

    const fileInput = document.getElementById("upFileInput");
    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const files = Array.from(fileInput.files || []).slice(0, 10);
        state.selectedFiles = files;
        const tr = t();
        document.getElementById("upPickText").textContent = files.length ? tr.pickedCount(files.length) : tr.pickFiles;
        document.getElementById("upSubmitBtn").disabled = files.length === 0;
        const strip = document.getElementById("upPreviewStrip");
        strip.innerHTML = "";
        files.forEach(f => {
          const img = document.createElement("img");
          img.className = "up-prev-thumb";
          img.src = URL.createObjectURL(f);
          img.onload = () => URL.revokeObjectURL(img.src);
          strip.appendChild(img);
        });
      });
    }

    document.getElementById("uploadForm")?.addEventListener("submit", handleUploadSubmit);
    document.getElementById("closeUploadBtn")?.addEventListener("click", closeUpload);
    document.getElementById("uploadModal")?.addEventListener("click", (e) => {
      if (e.target.id === "uploadModal") closeUpload();
    });

    document.getElementById("closeAllPhotosBtn")?.addEventListener("click", closeAllPhotosModal);
    document.getElementById("allPhotosModal")?.addEventListener("click", (e) => {
      if (e.target.id === "allPhotosModal") closeAllPhotosModal();
    });

    document.getElementById("closeLbBtn")?.addEventListener("click", closeLightbox);
    document.getElementById("lbPrevBtn")?.addEventListener("click", () => {
      state.lightboxIdx = (state.lightboxIdx - 1 + state.lightboxList.length) % state.lightboxList.length;
      renderLightbox();
    });
    document.getElementById("lbNextBtn")?.addEventListener("click", () => {
      state.lightboxIdx = (state.lightboxIdx + 1) % state.lightboxList.length;
      renderLightbox();
    });
    document.getElementById("lbDeleteBtn")?.addEventListener("click", deleteCurrentPhoto);
    document.getElementById("photoLightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "photoLightbox") closeLightbox();
    });
    document.getElementById("signOutBtn")?.addEventListener("click", signOut);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.getElementById("photoLightbox")?.classList.contains("open")) closeLightbox();
        else if (document.getElementById("uploadModal")?.classList.contains("open")) closeUpload();
        else if (document.getElementById("allPhotosModal")?.classList.contains("open")) closeAllPhotosModal();
      } else if (document.getElementById("photoLightbox")?.classList.contains("open")) {
        if (e.key === "ArrowLeft") document.getElementById("lbPrevBtn")?.click();
        if (e.key === "ArrowRight") document.getElementById("lbNextBtn")?.click();
      }
    });

    updateGateCopy();
    if (!state.configured) return;

    if (!state.token) {
      showGate(true);
    } else {
      apiFetch("/api/auth/verify")
        .then(r => { if (r.ok) refreshPhotos(); })
        .catch(() => {});
    }
  }

  window.SG_GALLERY = {
    init,
    refreshPhotos,
    buildStopSection,
    buildAllPhotosHtml,
    openAllPhotosModal,
    closeAllPhotosModal,
    setAlbumFilter,
    getPeekBadgeHtml,
    openUpload,
    openLightbox,
    openAlbumLightbox,
    updateCopy: updateGateCopy,
    isConfigured: () => state.configured
  };
})();
