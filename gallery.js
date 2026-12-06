// Private Group Auth Gate (password: nosql on Cloudflare Worker) + Per-Stop Shared Photo Gallery
(function () {
  // Replaced automatically by sg-day-trip-worker/deploy.sh upon Cloudflare deployment.
  // Supports ?api=http://127.0.0.1:8787 override for local development & E2E verification.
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
      uploadTitle: "Add Photos to Stop",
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
      photoCount: (n) => `${n} photo${n > 1 ? "s" : ""}`,
      anonymous: "Team"
    },
    vi: {
      gateBadge: "HƯỚNG DẪN RIÊNG TƯ",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Nhập mật khẩu nhóm để mở bản đồ & album ảnh chung. Thiết bị sẽ tự động ghi nhớ đăng nhập.",
      gatePlaceholder: "Nhập mật khẩu",
      gateBtn: "Mở khóa",
      gateUnlocking: "Đang kiểm tra...",
      gateWrong: "Sai mật khẩu — vui lòng nhập chữ thường.",
      gateNetErr: "Không thể kết nối máy chủ ảnh.",
      secPhotos: "Khoảnh khắc chung",
      addPhotos: "Thêm ảnh",
      emptyPhotos: "Chưa có ảnh tại điểm này — chạm để chia sẻ tấm đầu tiên",
      uploadTitle: "Thêm ảnh cho chặng",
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
      photoCount: (n) => `${n} ảnh`,
      anonymous: "Nhóm"
    },
    id: {
      gateBadge: "PANDUAN GRUP PRIVAT",
      gateTitle: "Singapore One-Day Guide",
      gateSub: "Masukkan kata sandi grup untuk membuka peta & galeri foto bersama. Login tersimpan otomatis.",
      gatePlaceholder: "Masukkan kata sandi",
      gateBtn: "Buka Panduan",
      gateUnlocking: "Memeriksa...",
      gateWrong: "Kata sandi salah — gunakan huruf kecil.",
      gateNetErr: "Gagal terhubung ke server galeri.",
      secPhotos: "Momen Bersama",
      addPhotos: "Tambah Foto",
      emptyPhotos: "Belum ada foto di titik ini — ketuk untuk unggah foto pertama",
      uploadTitle: "Unggah Foto ke Titik",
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
      photoCount: (n) => `${n} foto`,
      anonymous: "Tim"
    },
    zh: {
      gateBadge: "私密同行指南",
      gateTitle: "新加坡一日私人向导",
      gateSub: "输入同行暗号解锁行程地图与共享照片墙，本设备会自动记住登录状态。",
      gatePlaceholder: "输入访问密码",
      gateBtn: "解锁进入",
      gateUnlocking: "验证中...",
      gateWrong: "密码不对，请确认全小写。",
      gateNetErr: "暂时连不上相册服务，请稍后再试。",
      secPhotos: "本站点共享照片",
      addPhotos: "上传照片",
      emptyPhotos: "这一站还没有照片，点击上传第一张合影吧",
      uploadTitle: "上传照片到第",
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
      photoCount: (n) => `${n} 张照片`,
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
    uploadTarget: { stop: 1, plan: "sunny" },
    selectedFiles: [],
    lightboxList: [],
    lightboxIdx: 0,
    onChange: null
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
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("authGateBadge", en.gateBadge);
    set("authGateTitle", en.gateTitle);
    set("authGateSub", en.gateSub);
    set("authSubmitBtn", en.gateBtn);
    set("signOutBtnText", tr.signOut);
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
      }
    } catch (_) {}
  }

  async function compressImage(file, maxDim = 1600, quality = 0.82) {
    // If already small JPEG/WebP under 400KB, skip re-encoding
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

  function getPeekBadgeHtml(stopNum, plan) {
    if (!state.configured) return "";
    const n = state.counts[`${plan}:${stopNum}`] || 0;
    if (!n) return "";
    return `<span class="peek-photo-pill">${SVG.cam} ${n}</span>`;
  }

  function openUpload(stopNum, plan) {
    if (!state.configured) return;
    if (!state.token) { showGate(true); return; }
    state.uploadTarget = { stop: stopNum, plan };
    state.selectedFiles = [];
    const tr = t();
    const isZh = getLang() === "zh";
    document.getElementById("upModalTitle").textContent = isZh
      ? `${tr.uploadTitle} ${stopNum} 站`
      : `${tr.uploadTitle} ${stopNum}`;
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
        form.append("stop", String(state.uploadTarget.stop));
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

  function renderLightbox() {
    const tr = t();
    const p = state.lightboxList[state.lightboxIdx];
    if (!p) return closeLightbox();
    document.getElementById("lbImg").src = p.url;
    document.getElementById("lbAuthor").textContent = `${p.author || tr.anonymous} · ${formatTime(p.createdAt)}`;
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
    if (typeof state.onChange === "function") state.onChange();
    showGate(true);
  }

  function init({ onChange }) {
    state.onChange = onChange;
    const signOutSec = document.getElementById("signOutSec");
    if (signOutSec) signOutSec.style.display = state.configured ? "block" : "none";

    // Gate form submit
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

    // Upload file picker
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
        closeLightbox();
        closeUpload();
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
      // Optimistically stay unlocked while verifying session in background
      apiFetch("/api/auth/verify")
        .then(r => { if (r.ok) refreshPhotos(); })
        .catch(() => {});
    }
  }

  window.SG_GALLERY = {
    init,
    refreshPhotos,
    buildStopSection,
    getPeekBadgeHtml,
    openUpload,
    openLightbox,
    updateCopy: updateGateCopy,
    isConfigured: () => state.configured
  };
})();
