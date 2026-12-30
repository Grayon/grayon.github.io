(() => {
  const WORKS = [
    {
      num: "01",
      slug: "GENESIS LAB",
      cn: "创世实验台",
      en: "Genesis Lab",
      version: "V1.1.5",
      bg: "#081020",
      accent: "#d4ab6a",
      cover: "./assets/cover-genesislab.jpg",
      awardZh: "PICO SPACE PROGRAM 2026 · 桌面混合现实",
      awardEn: "PICO SPACE PROGRAM 2026 · TABLETOP MIXED REALITY",
      spec: "40 ELEMENTS · 60 RECIPES · 8 STAGES · KOTLIN",
      tagZh: "桌面 MR 炼金沙盘",
      tagEn: "TABLETOP MR ALCHEMY",
      quoteZh: "“世界最初一无所有，直到你伸出了手。”",
      quoteEn: "“The world began with nothing — until you reached out your hand.”",
      summaryZh:
        "把一座 73.7 cm 悬浮星盘实验台摆在客厅桌面上，从水、火、土、风亲手合成万物，见证沧海初生、岛屿升起、天降雷电与七色彩虹，直至满屋繁星展开。",
      summaryEn:
        "Place a 73.7 cm floating astrolabe workbench on your living-room table. Fuse water, fire, earth, and wind into 40 elements across 8 evolving stages from void to cosmic dome.",
      primaryUrl: "https://grayon.github.io/GenesisLab/",
      primaryLabelZh: "进入专题交互主页",
      primaryLabelEn: "Enter Interactive Monograph",
      primaryExternal: false,
      repoUrl: "https://github.com/Grayon/GenesisLab",
      apkUrl: "https://github.com/Grayon/GenesisLab/releases/download/v1.1.5/GenesisLab-V1.1.5-arm64-v8a.apk",
      apkLabelZh: "下载 V1.1.5 APK ↓",
      apkLabelEn: "Download V1.1.5 APK ↓",
    },
    {
      num: "02",
      slug: "ECHOES OF B-612",
      cn: "B-612 信号",
      en: "Echoes of B-612",
      version: "V1.6.1",
      bg: "#140e0b",
      accent: "#d69c6c",
      cover: "./assets/cover-b612.jpg",
      awardZh: "PICO SPACE PROGRAM 2026 · 深空星际探索",
      awardEn: "PICO SPACE PROGRAM 2026 · 6DOF SPACE VOYAGE",
      spec: "360° BUBBLE COCKPIT · 6 WORLDS · 90 BPM CHORUS",
      tagZh: "6DoF 星际诗意探索",
      tagEn: "6DOF SPACE POETRY",
      quoteZh: "“夜晚，当你仰望星空，就好像所有的星星都在笑。”",
      quoteEn: "“When you look at the sky at night, it will be as if all the stars are laughing.”",
      summaryZh:
        "登临 360° 全景气泡穹顶飞船「沙漠号」，以纯牛顿 6DoF 惯性与无杆裸手手势穿梭于六颗写实微缩星球与隐藏秘境，循着 90 BPM 3D 空间乐声唤醒整片星海的合奏。",
      summaryEn:
        "Board a 360° panoramic bubble-canopy ship. Drift via pure Newtonian 6DoF physics and bare-hand air-anchors across six miniature worlds to awaken a 90 BPM spatial star-sea chorus.",
      primaryUrl: "https://grayon.github.io/EchoesOfB612/",
      primaryLabelZh: "启动深空无线电主页",
      primaryLabelEn: "Enter Celestial Monograph",
      primaryExternal: false,
      repoUrl: "https://github.com/Grayon/EchoesOfB612",
      apkUrl: "https://github.com/Grayon/EchoesOfB612/releases/download/v1.6.1/EchoesOfB612-v1.6.1-arm64-v8a.apk",
      apkLabelZh: "下载 V1.6.1 APK ↓",
      apkLabelEn: "Download V1.6.1 APK ↓",
    },
    {
      num: "03",
      slug: "AETHERWAKE",
      cn: "逐鲸",
      en: "Aetherwake",
      version: "V2.4.0",
      bg: "#05070a",
      accent: "#e29a3b",
      cover: "./assets/cover-aetherwake.jpg",
      awardZh: "PICO SPACE PROGRAM 2026 · 全空间飞行射击",
      awardEn: "PICO SPACE PROGRAM 2026 · FULL-SPACE FLIGHT ADVENTURE",
      spec: "2 ACTS · 18 CHAPTERS · 504M KUN · MIT KEMAR HRTF",
      tagZh: "全空间翼龙逐鲲空战",
      tagEn: "FULL-SPACE FLIGHT SHOOTER",
      quoteZh: "“云海尽头，有一座山在呼吸。骑上翼龙，去一头鲸的眼里看日出。”",
      quoteEn: "“Beyond the cloud sea, a mountain breathes. Ride a wyvern to watch sunrise inside a sky-whale's eye.”",
      summaryZh:
        "取意《逍遥游》的 35 分钟两幕十八章全空间空战冒险：物理悬链铁索解救 504 米巨鲲、眼追默认自动齐射、20 首原创管弦与 MIT KEMAR 实时双耳空间声场。",
      summaryEn:
        "A 35-minute, 18-chapter full-space flight shooter inspired by Zhuangzi: sever iron tethers on a 504-meter sky-whale with eye-tracked auto-salvos and real-time MIT KEMAR binaural audio.",
      primaryUrl: "https://grayon.github.io/Aetherwake/",
      primaryLabelZh: "进入玄墨蚀日主页",
      primaryLabelEn: "Enter Eclipse Monograph",
      primaryExternal: false,
      repoUrl: "https://github.com/Grayon/Aetherwake",
      apkUrl: "https://github.com/Grayon/Aetherwake/releases/download/v2.4.0/Aetherwake-v2.4.0.apk",
      apkLabelZh: "下载 V2.4.0 APK ↓",
      apkLabelEn: "Download V2.4.0 APK ↓",
    },
    {
      num: "04",
      slug: "CHRISTMAS WONDERLAND",
      cn: "合成圣诞树",
      en: "Christmas Wonderland",
      version: "V1.2.3",
      bg: "#0b130f",
      accent: "#e0a458",
      cover: "./assets/cover-christmas.jpg",
      awardZh: "PICO × TRAE 圣诞空间奇境 · 全屋 MR",
      awardEn: "PICO × TRAE HOLIDAY WONDERLAND · ROOM-SCALE MR",
      spec: "37 ELEMENTS · 56 RECIPES · 43 PROCEDURAL GLBS",
      tagZh: "全屋 MR 圣诞炼金奇境",
      tagEn: "ROOM-SCALE HOLIDAY MR",
      quoteZh: "“把两团暖火放进合成台，窗外没下的那场雪，便落在了家里。”",
      quoteEn: "“Drop two warm embers into the ring, and the snow that never fell outside begins drifting across your room.”",
      summaryZh:
        "全屋尺度混合现实冬日奇境：沿着真实墙角挂起拉花、双手合成旺火壁炉、雪狐与红鼻驯鹿，并配有 38.5 秒 Blender 5.3 CG × PICO OS 6 实景商业宣传片。",
      summaryEn:
        "Room-scale holiday MR alchemy: drape garlands along your real walls, craft crackling hearths, snow foxes, and reindeer across 37 elements, paired with a 38.5s Blender CG + MR trailer.",
      primaryUrl: "https://github.com/Grayon/ChristmasWonderland",
      primaryLabelZh: "浏览开源仓库与宣传片",
      primaryLabelEn: "Explore Repository & Trailer",
      primaryExternal: true,
      repoUrl: "https://github.com/Grayon/ChristmasWonderland/blob/main/docs/SHOWCASE.md",
      repoLabelZh: "声画展示馆 ↗",
      repoLabelEn: "Audio-Visual Showcase ↗",
      apkUrl: "https://github.com/Grayon/ChristmasWonderland/releases/download/v1.2.3/ChristmasWonderland-v1.2.3-release.apk",
      apkLabelZh: "下载 V1.2.3 APK ↓",
      apkLabelEn: "Download V1.2.3 APK ↓",
    },
  ];

  let activeIndex = 0;
  let lang = "zh";
  let wheelCooldown = 0;
  let swapTimer = null;

  const root = document.documentElement;
  const rows = Array.from(document.querySelectorAll(".work-row"));
  const bgLayers = Array.from(document.querySelectorAll(".atmo-backdrop"));
  const plates = Array.from(document.querySelectorAll(".plate-item"));
  const plateFrame = document.getElementById("plate-frame");
  const dossier = document.getElementById("dossier");
  const counterReadout = document.getElementById("counter-readout");
  const railProgress = document.getElementById("rail-progress");
  const railStatus = document.getElementById("rail-status");
  const langToggle = document.getElementById("lang-toggle");
  const mobileMonograph = document.getElementById("mobile-monograph");

  const elAward = document.getElementById("dossier-award");
  const elSpec = document.getElementById("dossier-spec");
  const elQuote = document.getElementById("dossier-quote");
  const elSummary = document.getElementById("dossier-summary");
  const elPrimary = document.getElementById("link-primary");
  const elPrimaryLabel = document.getElementById("link-primary-label");
  const elRepo = document.getElementById("link-repo");
  const elApk = document.getElementById("link-apk");

  function renderDossier(w) {
    elAward.textContent = lang === "zh" ? w.awardZh : w.awardEn;
    elSpec.textContent = w.spec;
    elQuote.textContent = lang === "zh" ? w.quoteZh : w.quoteEn;
    elSummary.textContent = lang === "zh" ? w.summaryZh : w.summaryEn;

    elPrimary.href = w.primaryUrl;
    if (w.primaryExternal) {
      elPrimary.target = "_blank";
      elPrimary.rel = "noopener noreferrer";
    } else {
      elPrimary.removeAttribute("target");
      elPrimary.removeAttribute("rel");
    }
    elPrimaryLabel.textContent = lang === "zh" ? w.primaryLabelZh : w.primaryLabelEn;

    elRepo.href = w.repoUrl;
    elRepo.textContent =
      lang === "zh"
        ? w.repoLabelZh || "GitHub 源码 ↗"
        : w.repoLabelEn || "GitHub Source ↗";

    elApk.href = w.apkUrl;
    elApk.textContent = lang === "zh" ? w.apkLabelZh : w.apkLabelEn;
  }

  function selectWork(idx, immediate = false) {
    const next = (idx + WORKS.length) % WORKS.length;
    const changed = next !== activeIndex;
    activeIndex = next;
    const w = WORKS[activeIndex];

    root.style.setProperty("--bg", w.bg);
    root.style.setProperty("--accent", w.accent);

    rows.forEach((row, i) => {
      const isAct = i === activeIndex;
      row.classList.toggle("is-active", isAct);
      row.setAttribute("aria-pressed", String(isAct));
    });

    bgLayers.forEach((bg, i) => bg.classList.toggle("is-active", i === activeIndex));
    plates.forEach((pl, i) => pl.classList.toggle("is-active", i === activeIndex));

    counterReadout.textContent = `${w.num} / 0${WORKS.length}`;
    railProgress.style.width = `${((activeIndex + 1) / WORKS.length) * 100}%`;
    railStatus.textContent = `${w.num} / ${w.slug} · ${w.version}`;

    if (immediate || !changed) {
      dossier.classList.remove("is-swapping");
      renderDossier(w);
      return;
    }

    clearTimeout(swapTimer);
    dossier.classList.add("is-swapping");
    swapTimer = setTimeout(() => {
      renderDossier(w);
      dossier.classList.remove("is-swapping");
    }, 150);
  }

  function applyLanguage() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    langToggle.textContent = lang === "zh" ? "EN" : "中文";
    document.querySelectorAll("[data-zh][data-en]").forEach((el) => {
      el.textContent = lang === "zh" ? el.dataset.zh : el.dataset.en;
    });
    renderDossier(WORKS[activeIndex]);
    renderMobileMonograph();
  }

  function renderMobileMonograph() {
    const introTitle = lang === "zh" ? "空间计算开源作品集" : "Spatial Computing Monograph";
    const introSub =
      lang === "zh"
        ? "四部基于 Kotlin · PICO Spatial SDK 6.3.4 打造的原生离线空间作品。"
        : "Four offline native spatial works crafted with Kotlin & PICO Spatial SDK 6.3.4.";

    mobileMonograph.innerHTML =
      `<div class="mobile-intro"><h1>${introTitle}</h1><p>${introSub}</p></div>` +
      WORKS.map((w) => {
        const ext = w.primaryExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        const pLabel = lang === "zh" ? w.primaryLabelZh : w.primaryLabelEn;
        const rLabel =
          lang === "zh" ? w.repoLabelZh || "GitHub 源码 ↗" : w.repoLabelEn || "GitHub Source ↗";
        const aLabel = lang === "zh" ? w.apkLabelZh : w.apkLabelEn;
        return `
          <article class="mobile-work">
            <div class="mobile-work-head">
              <span style="color:${w.accent}">${w.num} · ${lang === "zh" ? w.tagZh : w.tagEn}</span>
              <span>${w.version}</span>
            </div>
            <a class="mobile-work-plate" href="${w.primaryUrl}"${ext}>
              <img src="${w.cover}" alt="${w.cn} ${w.en}" loading="lazy" />
            </a>
            <div class="mobile-work-title">
              <h2>${w.cn}</h2>
              <span style="color:${w.accent}">${w.en}</span>
            </div>
            <p class="mobile-work-quote">${lang === "zh" ? w.quoteZh : w.quoteEn}</p>
            <p class="mobile-work-desc">${lang === "zh" ? w.summaryZh : w.summaryEn}</p>
            <div class="mobile-work-links">
              <a class="primary-action" style="border-color:${w.accent}" href="${w.primaryUrl}"${ext}>
                <span>${pLabel}</span><span class="arrow" style="color:${w.accent}">→</span>
              </a>
              <a class="secondary-action" href="${w.repoUrl}" target="_blank" rel="noopener noreferrer">${rLabel}</a>
              <a class="secondary-action" href="${w.apkUrl}">${aLabel}</a>
            </div>
          </article>
        `;
      }).join("");
  }

  // Row interactions: hover previews seamlessly, click opens the active work
  rows.forEach((row, idx) => {
    row.addEventListener("mouseenter", () => selectWork(idx));
    row.addEventListener("focus", () => selectWork(idx));
    row.addEventListener("click", () => {
      if (activeIndex !== idx) {
        selectWork(idx);
      } else {
        const w = WORKS[idx];
        if (w.primaryExternal) {
          window.open(w.primaryUrl, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = w.primaryUrl;
        }
      }
    });
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const w = WORKS[idx];
        if (w.primaryExternal) {
          window.open(w.primaryUrl, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = w.primaryUrl;
        }
      }
    });
  });

  // Clicking the right cinema plate opens the active work
  plateFrame.addEventListener("click", () => {
    const w = WORKS[activeIndex];
    if (w.primaryExternal) {
      window.open(w.primaryUrl, "_blank", "noopener,noreferrer");
    } else {
      window.location.href = w.primaryUrl;
    }
  });

  // Desktop keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "j") {
      selectWork(activeIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "k") {
      selectWork(activeIndex - 1);
    } else if (e.key >= "1" && e.key <= String(WORKS.length)) {
      selectWork(Number(e.key) - 1);
    }
  });

  // Desktop wheel cycling (only when full-viewport desktop exhibition is visible)
  window.addEventListener(
    "wheel",
    (e) => {
      if (window.innerWidth <= 920) return;
      if (Math.abs(e.deltaY) < 18) return;
      const now = Date.now();
      if (now < wheelCooldown) return;
      wheelCooldown = now + 420;
      selectWork(activeIndex + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: true }
  );

  langToggle.addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    applyLanguage();
  });

  // Subtle ambient stardust canvas
  const canvas = document.getElementById("dust-canvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  let cw = 0;
  let ch = 0;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    particles.length = 0;
    const count = Math.min(54, Math.max(24, Math.floor(window.innerWidth / 28)));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.6 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.16,
        a: 0.12 + Math.random() * 0.32,
      });
    }
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick() {
    ctx.clearRect(0, 0, cw, ch);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = ch + 10;
        p.x = Math.random() * cw;
      }
      if (p.x < -10) p.x = cw + 10;
      if (p.x > cw + 10) p.x = -10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(243, 238, 229, ${p.a})`;
      ctx.fill();
    }
    if (!reducedMotion) requestAnimationFrame(tick);
  }

  resizeCanvas();
  initParticles();
  if (!reducedMotion) {
    requestAnimationFrame(tick);
  } else {
    tick();
  }
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });

  // Boot
  selectWork(0, true);
  renderMobileMonograph();
})();
