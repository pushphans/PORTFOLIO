(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const state = {
    category: "all",
    activeProjectId: null,
    modalView: "art",
    toastTimer: null,
    lastFocused: null,
  };

  /* ---------- Helpers ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === null || v === undefined || v === false) return;
        if (k === "className") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (v === true) node.setAttribute(k, "");
        else node.setAttribute(k, String(v));
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c === null || c === undefined || c === false) return;
        node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
      });
    }
    return node;
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ---------- Bespoke Dark Isometric Artwork (Fallback + Animated Covers) ---------- */
  function coverArtSvg(kind) {
    if (kind === "corpassist") {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CorpAssist modular monolith visual">
        <defs>
          <radialGradient id="ca-glow" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stop-color="#D6AB56" stop-opacity="0.16"/>
            <stop offset="55%" stop-color="#7B96BF" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#05070A" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="ca-slab" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#202834" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#0C1016" stop-opacity="0.96"/>
          </linearGradient>
          <linearGradient id="ca-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D6AB56" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#131922" stop-opacity="0.88"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="#06080B"/>
        <rect width="640" height="400" fill="url(#ca-glow)"/>
        <g opacity="0.14" stroke="#9BA8B8" stroke-width="0.6">
          <path d="M80 280 L320 140 L560 280 L320 420 Z" fill="none"/>
          <path d="M140 280 L320 175 L500 280" fill="none"/>
          <path d="M200 280 L320 210 L440 280" fill="none"/>
        </g>
        <!-- Outer titanium monolith frame -->
        <g class="float-layer">
          <polygon points="320,82 496,178 320,274 144,178" fill="url(#ca-slab)" stroke="rgba(243,245,248,0.18)" stroke-width="1.2"/>
          <polygon points="144,178 320,274 320,298 144,202" fill="#0B0F15" stroke="rgba(243,245,248,0.1)"/>
          <polygon points="496,178 320,274 320,298 496,202" fill="#0F141C" stroke="rgba(243,245,248,0.12)"/>
          <!-- Inner nested module slabs -->
          <polygon points="212,178 320,119 378,151 270,210" fill="#141A24" stroke="rgba(243,245,248,0.22)" stroke-width="1"/>
          <polygon points="282,216 390,157 428,178 320,237" fill="url(#ca-glass)" stroke="rgba(214,171,86,0.6)" stroke-width="1.2"/>
          <polygon points="236,154 320,108 352,126 268,172" fill="#10151D" stroke="rgba(214,171,86,0.38)" stroke-width="1"/>
        </g>
        <!-- Upper floating RAG/vector layer -->
        <g class="float-layer-delay">
          <polygon points="320,56 444,124 320,192 196,124" fill="rgba(18,24,33,0.45)" stroke="rgba(214,171,86,0.42)" stroke-width="1"/>
          <circle cx="320" cy="124" r="5" fill="#D6AB56"/>
          <circle cx="256" cy="124" r="3" fill="#C7D5E8" opacity="0.8"/>
          <circle cx="384" cy="124" r="3" fill="#C7D5E8" opacity="0.8"/>
        </g>
        <!-- Animated brass data traces -->
        <path d="M210 250 L270 216 M320 274 L320 237 M430 250 L370 216" stroke="rgba(214,171,86,0.25)" stroke-width="1.2"/>
        <path d="M120 310 L320 200 L520 310" fill="none" stroke="#D6AB56" stroke-width="1.5" opacity="0.8" class="pulse-dash"/>
        <circle cx="320" cy="298" r="3" fill="#D6AB56" opacity="0.8"/>
      </svg>`;
    }

    if (kind === "orderguard") {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OrderGuard microservices visual">
        <defs>
          <radialGradient id="og-glow" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stop-color="#D6AB56" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#05070A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#06080B"/>
        <rect width="640" height="400" fill="url(#og-glow)"/>
        <rect x="164" y="92" width="76" height="224" rx="4" fill="#131922" stroke="rgba(243,245,248,0.22)" stroke-width="1.2"/>
        <rect x="178" y="108" width="48" height="192" rx="2" fill="#090C11" stroke="rgba(243,245,248,0.1)"/>
        <rect x="400" y="92" width="76" height="224" rx="4" fill="#131922" stroke="rgba(243,245,248,0.22)" stroke-width="1.2"/>
        <rect x="414" y="108" width="48" height="192" rx="2" fill="#090C11" stroke="rgba(243,245,248,0.1)"/>
        <line x1="240" y1="160" x2="400" y2="160" stroke="rgba(214,171,86,0.45)" stroke-width="1.4"/>
        <line x1="240" y1="196" x2="400" y2="196" stroke="rgba(214,171,86,0.45)" stroke-width="1.4"/>
        <line x1="240" y1="160" x2="400" y2="160" stroke="#E4BF74" stroke-width="2" class="pulse-dash"/>
        <line x1="240" y1="196" x2="400" y2="196" stroke="#C7D5E8" stroke-width="1.8" class="pulse-dash-slow"/>
      </svg>`;
    }

    if (kind === "voice-crm") {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Voice and CRM assistant acoustic visual">
        <defs>
          <radialGradient id="vc-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#D6AB56" stop-opacity="0.22"/>
            <stop offset="48%" stop-color="#9BB1CF" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#05070A" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="#06080B"/>
        <rect width="640" height="400" fill="url(#vc-glow)"/>
        <g fill="none" stroke="rgba(243,245,248,0.12)" stroke-width="1.1">
          <circle cx="320" cy="200" r="168"/>
          <circle cx="320" cy="200" r="138"/>
          <circle cx="320" cy="200" r="108" class="breathe-ring"/>
          <circle cx="320" cy="200" r="78"/>
          <circle cx="320" cy="200" r="48"/>
        </g>
        <!-- Brass guardrail arc -->
        <path d="M210 120 A138 138 0 0 1 452 242" fill="none" stroke="#D6AB56" stroke-width="2.2" stroke-linecap="round" opacity="0.88"/>
        <path d="M182 222 A138 138 0 0 1 320 62" fill="none" stroke="#C7D5E8" stroke-width="1.2" opacity="0.55" class="pulse-dash-slow"/>
        <!-- Subtle inner sound bars -->
        <g fill="#D6AB56" opacity="0.9">
          <rect x="292" y="188" width="4" height="24" rx="2"/>
          <rect x="304" y="172" width="4" height="56" rx="2"/>
          <rect x="318" y="160" width="4" height="80" rx="2"/>
          <rect x="332" y="176" width="4" height="48" rx="2"/>
          <rect x="344" y="190" width="4" height="20" rx="2"/>
        </g>
      </svg>`;
    }

    if (kind === "pharma-b2b") {
      return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="B2B pharmaceutical mobile app visual">
        <defs>
          <radialGradient id="pb-glow" cx="55%" cy="48%" r="54%">
            <stop offset="0%" stop-color="#B7C9E2" stop-opacity="0.14"/>
            <stop offset="60%" stop-color="#D6AB56" stop-opacity="0.06"/>
            <stop offset="100%" stop-color="#05070A" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pb-device" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E2530"/>
            <stop offset="100%" stop-color="#0C1016"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="#06080B"/>
        <rect width="640" height="400" fill="url(#pb-glow)"/>
        <g class="float-layer">
          <!-- Frosted dark device monolith -->
          <rect x="236" y="70" width="168" height="260" rx="22" fill="url(#pb-device)" stroke="rgba(243,245,248,0.2)" stroke-width="1.3"/>
          <rect x="248" y="84" width="144" height="232" rx="14" fill="#0A0E14" stroke="rgba(243,245,248,0.08)"/>
          <line x1="296" y1="98" x2="344" y2="98" stroke="rgba(243,245,248,0.2)" stroke-width="3" stroke-linecap="round"/>
          <!-- Clean minimalist geometric cards inside screen -->
          <rect x="266" y="122" width="108" height="44" rx="6" fill="rgba(214,171,86,0.1)" stroke="rgba(214,171,86,0.42)" stroke-width="1"/>
          <rect x="266" y="178" width="108" height="32" rx="5" fill="rgba(243,245,248,0.04)" stroke="rgba(243,245,248,0.1)"/>
          <rect x="266" y="220" width="50" height="50" rx="5" fill="rgba(243,245,248,0.04)" stroke="rgba(243,245,248,0.1)"/>
          <rect x="324" y="220" width="50" height="50" rx="5" fill="rgba(243,245,248,0.04)" stroke="rgba(243,245,248,0.1)"/>
        </g>
        <!-- Precision orbital nodes -->
        <g fill="none" stroke="rgba(214,171,86,0.26)" stroke-width="1.1">
          <ellipse cx="320" cy="200" rx="212" ry="72" transform="rotate(-14 320 200)"/>
        </g>
        <ellipse cx="320" cy="200" rx="212" ry="72" transform="rotate(-14 320 200)" fill="none" stroke="#D6AB56" stroke-width="1.5" class="pulse-dash-slow"/>
        <circle cx="132" cy="244" r="5" fill="#151B24" stroke="#D6AB56" stroke-width="1.5"/>
        <circle cx="508" cy="154" r="5" fill="#151B24" stroke="#C7D5E8" stroke-width="1.5"/>
      </svg>`;
    }

    return `<svg viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project architectural visual">
      <rect width="640" height="400" fill="#06080B"/>
      <g class="float-layer">
        <polygon points="320,96 472,180 320,264 168,180" fill="#131922" stroke="rgba(214,171,86,0.45)" stroke-width="1.2"/>
        <polygon points="320,140 472,224 320,308 168,224" fill="rgba(16,21,29,0.8)" stroke="rgba(243,245,248,0.18)" stroke-width="1.1"/>
      </g>
      <path d="M168 180 L472 180" stroke="#D6AB56" stroke-width="1.5" class="pulse-dash"/>
    </svg>`;
  }

  /* ---------- Dark System Architecture Diagrams (inside Modal -> Architecture) ---------- */
  function archDiagramSvg(kind) {
    const box = (x, y, w, h, title, sub, accent) => {
      const stroke = accent ? "#D6AB56" : "rgba(243,245,248,0.28)";
      const fill = accent ? "rgba(214,171,86,0.12)" : "#11161E";
      const ty = sub ? y + h / 2 - 4 : y + h / 2 + 4;
      const sy = y + h / 2 + 12;
      return `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${accent ? 1.5 : 1.15}"/>
        <text x="${x + w / 2}" y="${ty}" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="11.5" font-weight="600" fill="#F3F5F8">${title}</text>
        ${sub ? `<text x="${x + w / 2}" y="${sy}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#9BA6B4">${sub}</text>` : ""}
      `;
    };
    const arrow = (x, y, dir, accent) => {
      const c = accent ? "#D6AB56" : "#758294";
      if (dir === "right") return `<polygon points="${x},${y} ${x - 6},${y - 3.5} ${x - 6},${y + 3.5}" fill="${c}"/>`;
      if (dir === "left") return `<polygon points="${x},${y} ${x + 6},${y - 3.5} ${x + 6},${y + 3.5}" fill="${c}"/>`;
      if (dir === "down") return `<polygon points="${x},${y} ${x - 3.5},${y - 6} ${x + 3.5},${y - 6}" fill="${c}"/>`;
      return "";
    };

    if (kind === "monolith") {
      return `<svg viewBox="0 0 470 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CorpAssist supervisor workflow architecture diagram">
        <rect x="16" y="76" width="438" height="106" rx="8" fill="none" stroke="rgba(243,245,248,0.2)" stroke-dasharray="4 4"/>
        <text x="28" y="92" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#8A97A8">LangGraph supervisor (Groq + AiContext via ToolRuntime)</text>
        ${box(145, 12, 180, 44, "POST /ai/chat + REST", "PyJWT + Argon2 rotation", false)}
        <line x1="235" y1="56" x2="235" y2="104" stroke="#D6AB56" stroke-width="1.4"/>${arrow(235, 104, "down", true)}
        ${box(165, 104, 140, 46, "supervisor_node", "Command(goto=...)", true)}
        <line x1="165" y1="127" x2="146" y2="127" stroke="#D6AB56" stroke-width="1.3"/>${arrow(146, 127, "left", true)}
        <line x1="305" y1="127" x2="324" y2="127" stroke="#D6AB56" stroke-width="1.3"/>${arrow(324, 127, "right", true)}
        ${box(28, 104, 118, 46, "ticket_agent", "create / get / list", false)}
        ${box(324, 104, 118, 46, "leave_agent", "full leave CRUD", false)}
        <path d="M87 150 V172 H130 V198" fill="none" stroke="#758294" stroke-width="1.3"/>${arrow(130, 198, "down", false)}
        <path d="M383 150 V172 H340 V198" fill="none" stroke="#758294" stroke-width="1.3"/>${arrow(340, 198, "down", false)}
        ${box(28, 198, 200, 48, "Domain Services", "isolated async DB session", false)}
        ${box(242, 198, 200, 48, "PostgreSQL + Alembic", "users, tokens, tickets, leaves", false)}
        <line x1="228" y1="222" x2="242" y2="222" stroke="#D6AB56" stroke-width="1.3"/>${arrow(242, 222, "right", true)}
      </svg>`;
    }

    if (kind === "microservices") {
      return `<svg viewBox="0 0 470 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OrderGuard two-service architecture diagram">
        ${box(18, 18, 172, 54, "Main Backend (:8000)", "auth, catalog, stock SoR", false)}
        ${box(280, 18, 172, 54, "AI Microservice (:8001)", "cart, orders, /ai/chat", true)}
        <line x1="280" y1="38" x2="190" y2="38" stroke="#D6AB56" stroke-width="1.5"/>${arrow(190, 38, "left", true)}
        <line x1="280" y1="54" x2="190" y2="54" stroke="#9BA6B4" stroke-width="1.25"/>${arrow(190, 54, "left", false)}
        <text x="235" y="30" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8" fill="#E4BF74">X-Service-Token</text>
        <text x="235" y="68" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="7.8" fill="#9BA6B4">httpx reads</text>
        <line x1="104" y1="72" x2="104" y2="108" stroke="#758294" stroke-width="1.3"/>${arrow(104, 108, "down", false)}
        <line x1="366" y1="72" x2="366" y2="108" stroke="#D6AB56" stroke-width="1.3"/>${arrow(366, 108, "down", true)}
        ${box(18, 108, 172, 48, "Internal Batch Write", "atomic stock decrement", false)}
        ${box(280, 108, 172, 48, "LangGraph Supervisor", "Groq Llama 3.3 70B", true)}
        <line x1="104" y1="156" x2="104" y2="196" stroke="#758294" stroke-width="1.3"/>${arrow(104, 196, "down", false)}
        <path d="M326 156 V176 H284 V196" fill="none" stroke="#D6AB56" stroke-width="1.25"/>${arrow(284, 196, "down", true)}
        <path d="M402 156 V176 H400 V196" fill="none" stroke="#D6AB56" stroke-width="1.25"/>${arrow(400, 196, "down", true)}
        ${box(18, 196, 172, 48, "order_guard DB", "users, tokens, products", false)}
        ${box(228, 196, 108, 48, "cart_agent", "5 ReAct tools", false)}
        ${box(344, 196, 108, 48, "orders_agent", "4 ReAct tools", false)}
      </svg>`;
    }

    if (kind === "voice-agent") {
      return `<svg viewBox="0 0 460 218" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Voice and CRM assistant architecture">
        ${box(24, 30, 120, 50, "Voice / Chat", "user session", false)}
        <line x1="144" y1="55" x2="170" y2="55" stroke="#D6AB56" stroke-width="1.4"/>${arrow(170, 55, "right", true)}
        ${box(170, 30, 120, 50, "LangGraph Flow", "session state", true)}
        <line x1="290" y1="55" x2="316" y2="55" stroke="#D6AB56" stroke-width="1.4"/>${arrow(316, 55, "right", true)}
        ${box(316, 30, 120, 50, "Guardrails", "bounded checks", false)}
        <line x1="376" y1="80" x2="376" y2="132" stroke="#758294" stroke-width="1.3"/>${arrow(376, 132, "down", false)}
        ${box(24, 132, 190, 54, "Application Data", "verified CRM records", false)}
        ${box(246, 132, 190, 54, "Guarded Backend Tools", "FastAPI action layer", true)}
        <line x1="246" y1="159" x2="214" y2="159" stroke="#758294" stroke-width="1.3"/>${arrow(214, 159, "left", false)}
      </svg>`;
    }

    if (kind === "mobile-b2b") {
      return `<svg viewBox="0 0 460 202" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="B2B pharmaceutical app architecture">
        ${box(24, 74, 120, 54, "Flutter Client", "role-based UI", true)}
        <line x1="144" y1="101" x2="170" y2="101" stroke="#D6AB56" stroke-width="1.4"/>${arrow(170, 101, "right", true)}
        ${box(170, 74, 120, 54, "REST APIs", "auth + workflows", false)}
        <path d="M290 90 H304 V58 H316" fill="none" stroke="#758294" stroke-width="1.3"/>${arrow(316, 58, "right", false)}
        <path d="M290 112 H304 V144 H316" fill="none" stroke="#758294" stroke-width="1.3"/>${arrow(316, 144, "right", false)}
        ${box(316, 32, 120, 52, "B2B Operations", "pharma flows", false)}
        ${box(316, 118, 120, 52, "Production Deploy", "shipped release", false)}
      </svg>`;
    }

    return `<svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project architecture">
      ${box(24, 64, 120, 52, "Client", "interface", false)}
      <line x1="144" y1="90" x2="170" y2="90" stroke="#D6AB56" stroke-width="1.4"/>${arrow(170, 90, "right", true)}
      ${box(170, 64, 120, 52, "Core Service", "FastAPI / logic", true)}
      <line x1="290" y1="90" x2="316" y2="90" stroke="#758294" stroke-width="1.3"/>${arrow(316, 90, "right", false)}
      ${box(316, 64, 120, 52, "Data / AI", "storage + models", false)}
    </svg>`;
  }

  /* ---------- Profile binding ---------- */
  function bindProfile() {
    const p = data.profile;
    document.getElementById("brand-name").textContent = p.name;
    document.getElementById("availability-label").textContent = p.availabilityLabel;
    document.getElementById("hero-role").textContent = `${p.role} — ${p.focus}`;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-summary").textContent = p.summary;
    document.getElementById("meta-location").textContent = p.location;

    if (p.heroImage) {
      const heroImg = document.getElementById("hero-backdrop-img");
      if (heroImg) {
        heroImg.src = p.heroImage;
        heroImg.hidden = false;
      }
    }

    ["hero-github", "footer-github"].forEach((id) => {
      const n = document.getElementById(id);
      if (n && p.github) n.href = p.github;
    });
    ["hero-linkedin", "footer-linkedin"].forEach((id) => {
      const n = document.getElementById(id);
      if (n && p.linkedin) n.href = p.linkedin;
    });

    const emailNode = document.getElementById("footer-email");
    emailNode.textContent = p.email;
    emailNode.href = `mailto:${p.email}`;

    const phoneNode = document.getElementById("footer-phone");
    phoneNode.textContent = p.phone;
    phoneNode.href = `tel:${p.phone.replace(/[^+\d]/g, "")}`;

    const resumeBtn = document.getElementById("hero-resume-btn");
    if (resumeBtn && p.resumeUrl) {
      resumeBtn.href = p.resumeUrl;
      resumeBtn.hidden = false;
    }

    const proof = document.getElementById("proof-strip");
    proof.textContent = "";
    (p.proofStrip || []).forEach((item) => {
      proof.appendChild(
        el("div", { className: "proof-item" }, [
          el("span", { className: "proof-value", text: item.value }),
          el("span", { className: "proof-label", text: item.label }),
        ])
      );
    });

    document.getElementById("footer-copy").textContent =
      `${p.name}, ${new Date().getFullYear()}. Static portfolio ready for Cloudflare Pages, Netlify & Render.`;
  }

  /* ---------- Ambient Hero Flow Canvas ---------- */
  function setupHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let visible = true;
    const mouse = { x: 0.72, y: 0.42, tx: 0.72, ty: 0.42 };

    const tracks = [
      { y1: 0.24, y2: 0.16, y3: 0.28, color: "rgba(214,171,86,0.22)", pulse: 0.9, speed: 0.00018, offset: 0.1 },
      { y1: 0.38, y2: 0.46, y3: 0.32, color: "rgba(186,208,240,0.14)", pulse: 0.65, speed: 0.00014, offset: 0.45 },
      { y1: 0.54, y2: 0.36, y3: 0.56, color: "rgba(214,171,86,0.16)", pulse: 0.75, speed: 0.00016, offset: 0.72 },
      { y1: 0.68, y2: 0.62, y3: 0.74, color: "rgba(186,208,240,0.12)", pulse: 0.5, speed: 0.00012, offset: 0.28 },
      { y1: 0.80, y2: 0.70, y3: 0.66, color: "rgba(214,171,86,0.12)", pulse: 0.55, speed: 0.00015, offset: 0.88 },
    ];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function cubicPoint(p0, p1, p2, p3, t) {
      const mt = 1 - t;
      return (
        mt * mt * mt * p0 +
        3 * mt * mt * t * p1 +
        3 * mt * t * t * p2 +
        t * t * t * p3
      );
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      const shiftX = (mouse.x - 0.5) * 40;
      const shiftY = (mouse.y - 0.5) * 28;
      const startX = width * 0.36;

      // Subtle perspective architectural grid on right half
      ctx.strokeStyle = "rgba(243,245,248,0.032)";
      ctx.lineWidth = 1;
      const step = 64;
      for (let x = startX; x < width + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + shiftX * 0.25, 0);
        ctx.lineTo(x + shiftX * 0.25, height);
        ctx.stroke();
      }
      for (let y = 0; y < height + step; y += step) {
        ctx.beginPath();
        ctx.moveTo(startX, y + shiftY * 0.25);
        ctx.lineTo(width, y + shiftY * 0.25);
        ctx.stroke();
      }

      // Routing paths & flowing warm-brass light pulses
      tracks.forEach((tr) => {
        const p0x = startX - 40;
        const p0y = height * tr.y1;
        const p1x = width * 0.58 + shiftX * 0.6;
        const p1y = height * tr.y2 + shiftY * 0.8;
        const p2x = width * 0.82 - shiftX * 0.3;
        const p2y = height * tr.y3 - shiftY * 0.4;
        const p3x = width + 20;
        const p3y = height * (tr.y3 - 0.06);

        ctx.beginPath();
        ctx.moveTo(p0x, p0y);
        ctx.bezierCurveTo(p1x, p1y, p2x, p2y, p3x, p3y);
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Moving pulse dot + soft glow
        const t = reduced ? tr.offset : (time * tr.speed + tr.offset) % 1;
        const px = cubicPoint(p0x, p1x, p2x, p3x, t);
        const py = cubicPoint(p0y, p1y, p2y, p3y, t);

        const g = ctx.createRadialGradient(px, py, 0, px, py, 24);
        g.addColorStop(0, `rgba(228,191,116,${0.65 * tr.pulse})`);
        g.addColorStop(1, "rgba(228,191,116,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 24, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#F5DFB0";
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduced && visible) {
        rafId = window.requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", () => {
      resize();
      if (reduced) draw(0);
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        mouse.tx = e.clientX / Math.max(1, window.innerWidth);
        mouse.ty = e.clientY / Math.max(1, window.innerHeight);
      },
      { passive: true }
    );

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !reduced && !rafId) {
          rafId = window.requestAnimationFrame(draw);
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas.parentElement);

    if (reduced) draw(0);
    else rafId = window.requestAnimationFrame(draw);
  }

  /* ---------- Sliding Filter Tabs ---------- */
  function countCat(id) {
    if (id === "all") return data.projects.length;
    return data.projects.filter((p) => (p.categories || []).includes(id)).length;
  }

  function updateFilterIndicator() {
    const bar = document.getElementById("filter-tabs");
    const indicator = document.getElementById("filter-indicator");
    const active = bar.querySelector(".filter-tab.is-active");
    if (!indicator || !active) return;
    const barRect = bar.getBoundingClientRect();
    const actRect = active.getBoundingClientRect();
    indicator.style.width = `${actRect.width}px`;
    indicator.style.transform = `translateX(${actRect.left - barRect.left}px)`;
  }

  function renderFilters() {
    const bar = document.getElementById("filter-tabs");
    bar.querySelectorAll(".filter-tab").forEach((b) => b.remove());

    data.categories.forEach((cat) => {
      const count = countCat(cat.id);
      if (cat.id !== "all" && count === 0) return;

      const isActive = state.category === cat.id;
      const btn = el(
        "button",
        {
          type: "button",
          role: "tab",
          className: `filter-tab${isActive ? " is-active" : ""}`,
          "aria-selected": String(isActive),
          "data-cat": cat.id,
        },
        [cat.label, el("span", { className: "filter-count", text: String(count) })]
      );

      btn.addEventListener("click", () => {
        if (state.category === cat.id) return;
        state.category = cat.id;
        bar.querySelectorAll(".filter-tab").forEach((t) => {
          const active = t.getAttribute("data-cat") === cat.id;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        updateFilterIndicator();
        renderProjects();
      });

      bar.appendChild(btn);
    });

    window.requestAnimationFrame(updateFilterIndicator);
  }

  /* ---------- Project Showcase Cards ---------- */
  function getVisibleProjects() {
    if (state.category === "all") return data.projects;
    return data.projects.filter((p) => (p.categories || []).includes(state.category));
  }

  function externalIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("fill", "none");
    svg.innerHTML =
      '<path d="M5 11L11 5M6.5 5H11v4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>';
    return svg;
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    grid.textContent = "";

    const list = getVisibleProjects();
    list.forEach((proj, idx) => {
      const card = el("article", {
        className: `project-card card-enter${proj.featured ? " is-featured" : ""}`,
        tabindex: "0",
        role: "button",
        "aria-label": `Open ${proj.title} case study`,
      });
      card.style.animationDelay = `${idx * 65}ms`;

      // Media stage
      const media = el("div", { className: "card-media" });
      if (proj.image) {
        media.appendChild(
          el("img", {
            src: proj.image,
            alt: `${proj.title} visual showcase`,
            loading: idx < 2 ? "eager" : "lazy",
          })
        );
      } else {
        const artWrap = el("div", { className: "art-canvas-wrap" });
        artWrap.innerHTML = coverArtSvg(proj.art);
        media.appendChild(artWrap);
      }

      media.appendChild(
        el("div", { className: "card-top-badges" }, [
          el("span", { className: "media-pill", text: proj.scope }),
          proj.metric
            ? el("span", { className: "media-pill media-pill-brass", text: proj.metric })
            : null,
        ])
      );

      // Stack chips (max 4 on card)
      const shownStack = (proj.stack || []).slice(0, 4);
      const extra = (proj.stack || []).length - shownStack.length;
      const stackRow = el(
        "div",
        { className: "card-stack" },
        shownStack.map((s) => el("span", { className: "chip", text: s }))
      );
      if (extra > 0) {
        stackRow.appendChild(el("span", { className: "chip chip-more", text: `+${extra}` }));
      }

      // Direct links (only rendered when non-empty)
      const quickLinks = el("div", { className: "card-quick-links" });
      if (proj.links && proj.links.github) {
        const gh = el(
          "a",
          {
            className: "quick-link",
            href: proj.links.github,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          ["GitHub", externalIcon()]
        );
        gh.addEventListener("click", (e) => e.stopPropagation());
        quickLinks.appendChild(gh);
      }
      if (proj.links && proj.links.live) {
        const live = el(
          "a",
          {
            className: "quick-link",
            href: proj.links.live,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          ["Live", externalIcon()]
        );
        live.addEventListener("click", (e) => e.stopPropagation());
        quickLinks.appendChild(live);
      }
      if (quickLinks.children.length === 0 && proj.visibilityNote) {
        quickLinks.appendChild(
          el("span", { className: "visibility-tag", text: proj.visibilityNote })
        );
      }

      const body = el("div", { className: "card-body" }, [
        el("div", { className: "card-title-row" }, [
          el("h3", { className: "card-title", text: proj.title }),
          el("span", { className: "card-year", text: proj.year }),
        ]),
        el("p", { className: "card-subtitle", text: proj.subtitle }),
        el("p", { className: "card-desc", text: proj.oneLiner || proj.summary }),
        stackRow,
        el("div", { className: "card-footer" }, [
          el("span", { className: "card-open-btn" }, ["Case study", el("span", { text: "→" })]),
          quickLinks,
        ]),
      ]);

      card.appendChild(media);
      card.appendChild(body);

      // Cursor spotlight tracking
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });

      card.addEventListener("click", () => openModal(proj.id));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(proj.id);
        }
      });

      grid.appendChild(card);
    });
  }

  /* ---------- Case-Study Modal ---------- */
  function renderModalVisual(proj) {
    const stage = document.getElementById("modal-visual-stage");
    stage.textContent = "";

    document.querySelectorAll("[data-modal-view]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-modal-view") === state.modalView);
    });

    if (state.modalView === "arch") {
      const wrap = el("div", { className: "arch-diagram-wrap" });
      wrap.innerHTML = archDiagramSvg(proj.diagram);
      stage.appendChild(wrap);
      return;
    }

    if (proj.image) {
      stage.appendChild(el("img", { src: proj.image, alt: `${proj.title} cover visual` }));
    } else {
      const wrap = el("div", { className: "art-canvas-wrap" });
      wrap.innerHTML = coverArtSvg(proj.art);
      stage.appendChild(wrap);
    }
  }

  function populateModal(proj) {
    document.getElementById("modal-scope").textContent = proj.scope;
    document.getElementById("modal-year").textContent = proj.year;
    document.getElementById("modal-title").textContent = proj.title;
    document.getElementById("modal-subtitle").textContent = proj.subtitle;
    document.getElementById("modal-summary").textContent = proj.summary;
    document.getElementById("modal-note").textContent = proj.architectureNote || "";
    document.getElementById("modal-note").hidden = !proj.architectureNote;

    const linksWrap = document.getElementById("modal-links");
    linksWrap.textContent = "";
    if (proj.links && proj.links.live) {
      linksWrap.appendChild(
        el(
          "a",
          {
            className: "btn btn-primary",
            href: proj.links.live,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          ["Live demo", externalIcon()]
        )
      );
    }
    if (proj.links && proj.links.github) {
      linksWrap.appendChild(
        el(
          "a",
          {
            className: "btn btn-ghost",
            href: proj.links.github,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          ["GitHub repo", externalIcon()]
        )
      );
    }

    const hl = document.getElementById("modal-highlights");
    hl.textContent = "";
    (proj.highlights || []).forEach((h) => hl.appendChild(el("li", { text: h })));

    const st = document.getElementById("modal-stack");
    st.textContent = "";
    (proj.stack || []).forEach((s) => st.appendChild(el("span", { className: "chip", text: s })));

    const list = data.projects;
    const idx = list.findIndex((p) => p.id === proj.id);
    const prev = list[(idx - 1 + list.length) % list.length];
    const next = list[(idx + 1) % list.length];
    document.getElementById("modal-prev-label").textContent = prev.title;
    document.getElementById("modal-next-label").textContent = next.title;

    renderModalVisual(proj);
  }

  function openModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;
    state.lastFocused = document.activeElement;
    state.activeProjectId = projectId;
    state.modalView = "art";
    populateModal(proj);

    const backdrop = document.getElementById("project-modal");
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close").focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("project-modal");
    if (backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    state.activeProjectId = null;
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function stepModal(delta) {
    if (!state.activeProjectId) return;
    const list = data.projects;
    const idx = list.findIndex((p) => p.id === state.activeProjectId);
    const next = list[(idx + delta + list.length) % list.length];
    state.activeProjectId = next.id;
    state.modalView = "art";
    populateModal(next);
    document.querySelector(".modal-scroll").scrollTop = 0;
  }

  function setupModal() {
    const backdrop = document.getElementById("project-modal");
    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-prev").addEventListener("click", () => stepModal(-1));
    document.getElementById("modal-next").addEventListener("click", () => stepModal(1));

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    document.querySelectorAll("[data-modal-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modalView = btn.getAttribute("data-modal-view");
        const proj = data.projects.find((p) => p.id === state.activeProjectId);
        if (proj) renderModalVisual(proj);
      });
    });

    window.addEventListener("keydown", (e) => {
      if (backdrop.hidden) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
    });
  }

  /* ---------- Experience, Stack, Education ---------- */
  function renderExperience() {
    const box = document.getElementById("timeline");
    box.textContent = "";

    data.experience.forEach((exp) => {
      box.appendChild(
        el("article", { className: "timeline-row reveal" }, [
          el("div", { className: "timeline-meta" }, [
            el("span", { className: "timeline-period", text: exp.period }),
            el("span", { className: "timeline-location", text: exp.location }),
            exp.impact
              ? el("span", { className: "timeline-impact", text: exp.impact })
              : null,
          ]),
          el("div", null, [
            el("div", { className: "timeline-head" }, [
              el("h3", { className: "timeline-role", text: exp.role }),
              el("span", { className: "timeline-company", text: exp.company }),
            ]),
            el(
              "ul",
              { className: "timeline-points" },
              exp.points.map((pt) => el("li", { text: pt }))
            ),
          ]),
        ])
      );
    });
  }

  function renderStackAndEducation() {
    const grid = document.getElementById("capability-grid");
    grid.textContent = "";
    data.capabilities.forEach((c) => {
      grid.appendChild(
        el("div", { className: "capability-row" }, [
          el("dt", { text: c.label }),
          el("dd", { text: c.value }),
        ])
      );
    });

    const edu = document.getElementById("education-content");
    edu.textContent = "";
    edu.appendChild(el("p", { className: "edu-degree", text: data.education.degree }));
    edu.appendChild(el("p", { className: "edu-school", text: data.education.institution }));
    edu.appendChild(el("p", { className: "edu-period", text: data.education.period }));
  }

  /* ---------- Scroll Progress, Header, Reveal Observer, Copy Email ---------- */
  function setupInteractions() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");

    function onScroll() {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    window.addEventListener("resize", updateFilterIndicator);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

    document.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = data.profile.email;
        const label = btn.querySelector(".btn-label") || btn;
        const orig = label.textContent;
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = email;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        btn.classList.add("is-copied");
        label.textContent = "Email copied";
        showToast(`Copied ${email}`);
        window.setTimeout(() => {
          btn.classList.remove("is-copied");
          label.textContent = orig;
        }, 2000);
      });
    });

    document.getElementById("print-btn").addEventListener("click", () => window.print());
  }

  bindProfile();
  setupHeroCanvas();
  renderFilters();
  renderProjects();
  renderExperience();
  renderStackAndEducation();
  setupModal();
  setupInteractions();
})();
