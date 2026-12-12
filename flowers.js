/**
 * مولد الورد والزهور المائية (بأسلوب مشابه تماماً للفيديو)
 * يولد زهور متعددة الطبقات (بيوني، ورد جوري، زنبق، زهور الكرز، أوراق خضراء)
 */
(function (global) {
  const PALETTES = [
    { outer: "#F7CED8", mid: "#EA9EB1", inner: "#CF6882", center: "#F6D992" },
    { outer: "#FCE4DF", mid: "#F3B9AF", inner: "#DF847C", center: "#FCE7B2" },
    { outer: "#FFF5EC", mid: "#F6DEC9", inner: "#E4B297", center: "#F5CF83" },
    { outer: "#F2BFD0", mid: "#DF85A3", inner: "#B94E72", center: "#F4CE86" },
    { outer: "#F9D6E0", mid: "#EE9EB5", inner: "#D46B8A", center: "#FFF0C2" },
    { outer: "#E9C7DE", mid: "#CF96BE", inner: "#A86694", center: "#F7DC9C" }
  ];

  let uid = 0;

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function createPeonySVG(size, palette) {
    const id = ++uid;
    const p = palette || pick(PALETTES);
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="peoO${id}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${p.mid}" />
            <stop offset="100%" stop-color="${p.outer}" />
          </radialGradient>
          <radialGradient id="peoI${id}" cx="45%" cy="45%" r="55%">
            <stop offset="0%" stop-color="${p.inner}" />
            <stop offset="100%" stop-color="${p.mid}" />
          </radialGradient>
        </defs>
        <g opacity="0.96">
          <ellipse cx="60" cy="24" rx="22" ry="18" fill="url(#peoO${id})"/>
          <ellipse cx="60" cy="96" rx="22" ry="18" fill="url(#peoO${id})"/>
          <ellipse cx="24" cy="60" rx="18" ry="22" fill="url(#peoO${id})"/>
          <ellipse cx="96" cy="60" rx="18" ry="22" fill="url(#peoO${id})"/>
          <ellipse cx="34" cy="34" rx="20" ry="16" transform="rotate(-45 34 34)" fill="${p.outer}"/>
          <ellipse cx="86" cy="34" rx="20" ry="16" transform="rotate(45 86 34)" fill="${p.outer}"/>
          <ellipse cx="34" cy="86" rx="20" ry="16" transform="rotate(45 34 86)" fill="${p.outer}"/>
          <ellipse cx="86" cy="86" rx="20" ry="16" transform="rotate(-45 86 86)" fill="${p.outer}"/>
          <circle cx="60" cy="60" r="29" fill="url(#peoI${id})"/>
          <ellipse cx="49" cy="54" rx="16" ry="13" transform="rotate(-20 49 54)" fill="${p.mid}" opacity="0.88"/>
          <ellipse cx="71" cy="54" rx="16" ry="13" transform="rotate(20 71 54)" fill="${p.mid}" opacity="0.88"/>
          <ellipse cx="60" cy="70" rx="17" ry="13" fill="${p.inner}" opacity="0.9"/>
          <circle cx="60" cy="58" r="10" fill="${p.inner}"/>
          <circle cx="60" cy="58" r="4.5" fill="${p.center}"/>
          <circle cx="54" cy="55" r="1.8" fill="#FFF7DF"/>
          <circle cx="65" cy="55" r="1.8" fill="#FFF7DF"/>
          <circle cx="60" cy="63" r="1.8" fill="#FFF7DF"/>
        </g>
      </svg>`;
  }

  function createRoseSVG(size, palette) {
    const id = ++uid;
    const p = palette || pick(PALETTES);
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="ros${id}" cx="45%" cy="40%" r="58%">
            <stop offset="0%" stop-color="${p.inner}" />
            <stop offset="55%" stop-color="${p.mid}" />
            <stop offset="100%" stop-color="${p.outer}" />
          </radialGradient>
        </defs>
        <g opacity="0.97">
          <path d="M60 12 C84 12, 106 32, 106 58 C106 86, 84 106, 60 106 C34 106, 14 86, 14 58 C14 32, 36 12, 60 12 Z" fill="${p.outer}"/>
          <circle cx="42" cy="40" r="24" fill="${p.outer}"/>
          <circle cx="78" cy="40" r="24" fill="${p.outer}"/>
          <circle cx="40" cy="74" r="24" fill="${p.mid}" opacity="0.82"/>
          <circle cx="80" cy="74" r="24" fill="${p.mid}" opacity="0.82"/>
          <circle cx="60" cy="60" r="30" fill="url(#ros${id})"/>
          <path d="M44 56 C44 42, 74 40, 76 56 C78 72, 46 76, 44 60" stroke="#FFF4F6" stroke-opacity="0.45" stroke-width="3" stroke-linecap="round"/>
          <path d="M51 58 C51 49, 69 49, 69 58 C69 66, 54 67, 54 59" stroke="${p.inner}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="60" cy="58" r="7" fill="${p.inner}"/>
        </g>
      </svg>`;
  }

  function createLilySVG(size, palette) {
    const p = palette || pick(PALETTES);
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.95">
          ${[0, 60, 120, 180, 240, 300]
            .map(
              (deg) => `
              <g transform="rotate(${deg} 60 60)">
                <path d="M60 60 C44 36, 48 16, 60 8 C72 16, 76 36, 60 60 Z" fill="${deg % 120 === 0 ? p.outer : p.mid}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="1"/>
                <path d="M60 56 L60 22" stroke="${p.inner}" stroke-opacity="0.4" stroke-width="1.4" stroke-linecap="round"/>
              </g>`
            )
            .join("")}
          <circle cx="60" cy="60" r="9" fill="${p.inner}" opacity="0.8"/>
          <circle cx="53" cy="52" r="2.2" fill="#E8B957"/>
          <circle cx="67" cy="52" r="2.2" fill="#E8B957"/>
          <circle cx="60" cy="48" r="2.2" fill="#E8B957"/>
          <circle cx="55" cy="66" r="2.2" fill="#E8B957"/>
          <circle cx="65" cy="66" r="2.2" fill="#E8B957"/>
        </g>
      </svg>`;
  }

  function createLeafSprigSVG(size) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 102 C45 78, 72 48, 98 18" stroke="#6E8664" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="42" cy="72" rx="14" ry="7" transform="rotate(-65 42 72)" fill="#8EA884" opacity="0.9"/>
        <ellipse cx="64" cy="80" rx="14" ry="7" transform="rotate(-10 64 80)" fill="#9DB693" opacity="0.9"/>
        <ellipse cx="60" cy="48" rx="13" ry="6.5" transform="rotate(-70 60 48)" fill="#849E7A" opacity="0.92"/>
        <ellipse cx="80" cy="58" rx="13" ry="6.5" transform="rotate(-15 80 58)" fill="#9FB896" opacity="0.9"/>
        <ellipse cx="86" cy="30" rx="11" ry="5.5" transform="rotate(-45 86 30)" fill="#A9C0A1" opacity="0.9"/>
      </svg>`;
  }

  function createRandomFlowerSVG(size) {
    const roll = Math.random();
    if (roll < 0.38) return createPeonySVG(size);
    if (roll < 0.72) return createRoseSVG(size);
    if (roll < 0.9) return createLilySVG(size);
    return createLeafSprigSVG(size);
  }

  function createCornerClusterHTML() {
    return `
      <svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.92">
          <!-- أوراق خضراء -->
          <ellipse cx="95" cy="40" rx="28" ry="12" transform="rotate(14 95 40)" fill="#8FA885"/>
          <ellipse cx="42" cy="108" rx="28" ry="12" transform="rotate(75 42 108)" fill="#819A77"/>
          <ellipse cx="145" cy="24" rx="22" ry="9" transform="rotate(8 145 24)" fill="#A4BC9B"/>
          <ellipse cx="26" cy="160" rx="22" ry="9" transform="rotate(82 26 160)" fill="#A4BC9B"/>
          <!-- وردات متداخلة -->
          <g transform="translate(8, 10) scale(0.95)">${createPeonySVG(115, PALETTES[0])}</g>
          <g transform="translate(82, -8) scale(0.8)">${createRoseSVG(100, PALETTES[2])}</g>
          <g transform="translate(-8, 86) scale(0.82)">${createLilySVG(100, PALETTES[3])}</g>
          <g transform="translate(65, 58) scale(0.65)">${createRoseSVG(96, PALETTES[4])}</g>
        </g>
      </svg>`;
  }

  function createBouquetHTML() {
    return `
      <svg viewBox="0 0 320 340" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- أوراق خلفية الباقة -->
        <g opacity="0.92">
          <ellipse cx="92" cy="110" rx="34" ry="14" transform="rotate(-48 92 110)" fill="#7F9876"/>
          <ellipse cx="228" cy="110" rx="34" ry="14" transform="rotate(48 228 110)" fill="#7F9876"/>
          <ellipse cx="160" cy="64" rx="16" ry="38" fill="#8EA684"/>
          <ellipse cx="118" cy="78" rx="15" ry="34" transform="rotate(-22 118 78)" fill="#9BB392"/>
          <ellipse cx="202" cy="78" rx="15" ry="34" transform="rotate(22 202 78)" fill="#9BB392"/>
        </g>

        <!-- زهور الباقة الكثيفة -->
        <g transform="translate(64, 58)">${createLilySVG(102, PALETTES[2])}</g>
        <g transform="translate(154, 54)">${createPeonySVG(104, PALETTES[0])}</g>
        <g transform="translate(106, 28)">${createRoseSVG(108, PALETTES[3])}</g>
        <g transform="translate(46, 108)">${createRoseSVG(94, PALETTES[1])}</g>
        <g transform="translate(178, 108)">${createLilySVG(96, PALETTES[4])}</g>
        <g transform="translate(108, 92)">${createPeonySVG(112, PALETTES[4])}</g>
        <g transform="translate(80, 134)">${createRoseSVG(84, PALETTES[2])}</g>
        <g transform="translate(158, 136)">${createRoseSVG(82, PALETTES[5])}</g>

        <!-- ورق التغليف الكرافت والشريطة الوردية -->
        <path d="M74 176 L160 324 L246 176 Q160 202 74 176 Z" fill="#E3CEAE" stroke="#CBB18B" stroke-width="2"/>
        <path d="M90 182 L160 318 L230 182 Q160 204 90 182 Z" fill="#EDDDC1"/>
        <path d="M126 248 Q160 264 194 248" stroke="#D97D94" stroke-width="9" stroke-linecap="round"/>
        <circle cx="160" cy="256" r="10" fill="#CC647E"/>
        <path d="M158 258 L142 290" stroke="#CC647E" stroke-width="6" stroke-linecap="round"/>
        <path d="M162 258 L178 290" stroke="#CC647E" stroke-width="6" stroke-linecap="round"/>
      </svg>`;
  }

  function populateCornerFlorals() {
    const host = document.getElementById("corner-florals");
    if (!host) return;
    const html = createCornerClusterHTML();
    ["tl", "tr", "bl", "br"].forEach((pos) => {
      const div = document.createElement("div");
      div.className = `corner-cluster ${pos}`;
      div.innerHTML = html;
      host.appendChild(div);
    });

    const splashHost = document.getElementById("envelope-surrounding-flowers");
    if (splashHost) {
      const spots = [
        { top: "8%", left: "6%", size: 84, delay: "0s" },
        { top: "14%", right: "8%", size: 92, delay: "0.8s" },
        { bottom: "16%", left: "10%", size: 88, delay: "1.4s" },
        { bottom: "12%", right: "7%", size: 96, delay: "0.4s" },
        { top: "48%", left: "3%", size: 70, delay: "1.1s" },
        { top: "42%", right: "4%", size: 74, delay: "1.8s" }
      ];
      spots.forEach((sp) => {
        const el = document.createElement("div");
        el.className = "splash-flower-accent";
        el.style.top = sp.top || "auto";
        el.style.bottom = sp.bottom || "auto";
        el.style.left = sp.left || "auto";
        el.style.right = sp.right || "auto";
        el.style.animationDelay = sp.delay;
        el.innerHTML = createRandomFlowerSVG(sp.size);
        splashHost.appendChild(el);
      });
    }

    const tr = document.getElementById("letter-rose-tr");
    const bl = document.getElementById("letter-rose-bl");
    if (tr) tr.innerHTML = createPeonySVG(105, PALETTES[0]);
    if (bl) bl.innerHTML = createRoseSVG(105, PALETTES[4]);

    const bouquetHost = document.getElementById("bouquet-illustration");
    if (bouquetHost) bouquetHost.innerHTML = createBouquetHTML();

    const halo = document.getElementById("cassette-floral-halo");
    if (halo) {
      const leftSprig = document.createElement("div");
      leftSprig.style.cssText = "position:absolute; left:-18px; top:18px; opacity:0.88;";
      leftSprig.innerHTML = createPeonySVG(78, PALETTES[0]);
      const rightSprig = document.createElement("div");
      rightSprig.style.cssText = "position:absolute; right:-18px; bottom:24px; opacity:0.88;";
      rightSprig.innerHTML = createRoseSVG(76, PALETTES[2]);
      halo.appendChild(leftSprig);
      halo.appendChild(rightSprig);
    }
  }

  /**
   * انفجار الورد الضخم اللي بيملى الشاشة كلها عند فتح الظرف (زي الفيديو)
   */
  function triggerFullScreenBloom(onMidpoint, onComplete) {
    const overlay = document.getElementById("bloom-transition");
    const canvas = document.getElementById("bloom-canvas");
    if (!overlay || !canvas) {
      if (onMidpoint) onMidpoint();
      if (onComplete) onComplete();
      return;
    }

    canvas.innerHTML = "";
    overlay.classList.remove("fading");
    overlay.classList.add("active");

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const maxRadius = Math.hypot(vw, vh) * 0.62;
    const totalFlowers = vw < 600 ? 78 : 115;

    for (let i = 0; i < totalFlowers; i++) {
      const node = document.createElement("div");
      node.className = "bloom-flower-node";

      // توزيع حلزوني ذهبي عشان الورد يغطي كل الشاشة بدون فراغات
      const ratio = i / totalFlowers;
      const angle = i * 2.39996 + (Math.random() - 0.5) * 0.35;
      const radius = Math.pow(ratio, 0.58) * maxRadius;
      const tx = Math.cos(angle) * radius;
      const ty = Math.sin(angle) * radius;
      const size = Math.round((vw < 600 ? 95 : 135) + Math.random() * 115);
      const scale = (1.1 + Math.random() * 0.85).toFixed(2);
      const rot = Math.round((Math.random() - 0.5) * 90);
      const delay = (ratio * 0.68).toFixed(2);
      const dur = (1.15 + Math.random() * 0.55).toFixed(2);

      node.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      node.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      node.style.setProperty("--scale", scale);
      node.style.setProperty("--rot", `${rot}deg`);
      node.style.setProperty("--delay", `${delay}s`);
      node.style.setProperty("--dur", `${dur}s`);
      node.innerHTML = createRandomFlowerSVG(size);

      canvas.appendChild(node);
    }

    // في نص الانفجار نجهز الصفحة الرئيسية تحت الورد
    setTimeout(() => {
      if (onMidpoint) onMidpoint();
    }, 1350);

    // بعد ما الورد يملى الشاشة، ينقشع بنعومة عشان يكشف الموقع
    setTimeout(() => {
      overlay.classList.add("fading");
      spawnPetalShower(32);
    }, 2350);

    setTimeout(() => {
      overlay.classList.remove("active", "fading");
      canvas.innerHTML = "";
      if (onComplete) onComplete();
    }, 3100);
  }

  function spawnOnePetal() {
    const layer = document.getElementById("petals-layer");
    if (!layer) return;

    const p = pick(PALETTES);
    const el = document.createElement("div");
    el.className = "falling-petal";
    const size = 16 + Math.random() * 18;
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 6;
    const drift = `${((Math.random() - 0.5) * 160).toFixed(0)}px`;
    const spin = `${(180 + Math.random() * 320).toFixed(0)}deg`;

    el.style.left = `${left}vw`;
    el.style.animationDuration = `${duration.toFixed(2)}s`;
    el.style.setProperty("--drift", drift);
    el.style.setProperty("--spin", spin);
    el.innerHTML = `
      <svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none">
        <path d="M16 3 C24 8, 28 19, 16 29 C4 19, 8 8, 16 3 Z" fill="${p.mid}" opacity="0.82"/>
        <path d="M16 7 C20 12, 22 19, 16 26" stroke="${p.outer}" stroke-width="1.5" opacity="0.6"/>
      </svg>`;

    layer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  function spawnPetalShower(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(spawnOnePetal, i * 75);
    }
  }

  let ambientInterval = null;
  function startAmbientPetals() {
    if (ambientInterval) return;
    ambientInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        spawnOnePetal();
      }
    }, 900);
  }

  global.FloralEngine = {
    populateCornerFlorals,
    triggerFullScreenBloom,
    spawnPetalShower,
    startAmbientPetals
  };
})(window);
