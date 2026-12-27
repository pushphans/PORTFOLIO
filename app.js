(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const state = {
    activeCategory: "all",
    openProjectId:
      (data.projects.find((p) => p.defaultOpen) || data.projects[0] || {}).id || null,
    toastTimer: null,
  };

  /* ---------- Utilities ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (v === null || v === undefined || v === false) return;
        if (k === "className") {
          node.className = v;
        } else if (k === "text") {
          node.textContent = v;
        } else if (k.startsWith("data-")) {
          node.setAttribute(k, String(v));
        } else if (v === true) {
          node.setAttribute(k, "");
        } else {
          node.setAttribute(k, String(v));
        }
      });
    }
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach((child) => {
        if (child === null || child === undefined || child === false) return;
        node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
      });
    }
    return node;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  /* ---------- Profile binding ---------- */
  function bindProfile() {
    const p = data.profile;
    document.getElementById("brand-name").textContent = p.name;
    document.getElementById("hero-role").textContent = `${p.role} (${p.focus})`;
    document.getElementById("hero-summary").textContent = p.summary;
    document.getElementById("hero-location").textContent = p.location;
    document.getElementById("availability-copy").textContent = p.availability;
    document.getElementById("availability-meta").textContent =
      `Based in ${p.location}. Available for remote and on-site engineering teams.`;

    const ghIds = ["hero-github", "footer-github"];
    ghIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node && p.github) node.href = p.github;
    });

    const liIds = ["hero-linkedin", "footer-linkedin"];
    liIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node && p.linkedin) node.href = p.linkedin;
    });

    const emailNode = document.getElementById("footer-email");
    if (emailNode) {
      emailNode.textContent = p.email;
      emailNode.href = `mailto:${p.email}`;
    }

    const phoneNode = document.getElementById("footer-phone");
    if (phoneNode) {
      phoneNode.textContent = p.phone;
      phoneNode.href = `tel:${p.phone.replace(/[^+\d]/g, "")}`;
    }

    const resumeLink = document.getElementById("hero-resume-link");
    if (resumeLink && p.resumeUrl) {
      resumeLink.href = p.resumeUrl;
      resumeLink.hidden = false;
    }

    const year = new Date().getFullYear();
    document.getElementById("footer-copyright").textContent =
      `${p.name}, ${year}. Static portfolio hosted without a build step.`;
  }

  /* ---------- Hero interactive latency schematic ---------- */
  const PIPELINE_MODES = {
    baseline: {
      latency: "~35s",
      label: "end-to-end response",
      delta: "Before optimization",
      caption:
        "Earlier prompt chains and sequential tool calls produced ~35 second waits on complex database-backed requests.",
      stages: {
        prompt: { width: "86%", note: "Long serial prompt" },
        tools: { width: "94%", note: "Sequential calls" },
        guardrails: { width: "48%", note: "Blocking check" },
        stream: { width: "62%", note: "Delayed final output" },
      },
    },
    optimized: {
      latency: "<7s",
      label: "end-to-end response",
      delta: "80% reduction",
      caption:
        "Refactored prompt pipelines and execution flows at Zonixsoft cut response time from ~35 seconds to under 7 seconds.",
      stages: {
        prompt: { width: "22%", note: "Streamlined" },
        tools: { width: "28%", note: "Tighter execution" },
        guardrails: { width: "14%", note: "Bounded checks" },
        stream: { width: "16%", note: "Delivered fast" },
      },
    },
  };

  function setupPipelineSwitch() {
    const plate = document.getElementById("pipeline-plate");
    const buttons = document.querySelectorAll("[data-pipeline-mode]");
    const latencyEl = document.getElementById("pipeline-latency");
    const labelEl = document.getElementById("pipeline-latency-label");
    const deltaEl = document.getElementById("pipeline-delta");
    const captionEl = document.getElementById("plate-caption");

    function applyMode(modeKey) {
      const cfg = PIPELINE_MODES[modeKey];
      if (!cfg) return;
      plate.setAttribute("data-mode", modeKey);
      latencyEl.textContent = cfg.latency;
      labelEl.textContent = cfg.label;
      deltaEl.textContent = cfg.delta;
      captionEl.textContent = cfg.caption;

      buttons.forEach((btn) => {
        const active = btn.getAttribute("data-pipeline-mode") === modeKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      Object.entries(cfg.stages).forEach(([key, stage]) => {
        const row = plate.querySelector(`[data-stage="${key}"]`);
        if (!row) return;
        const bar = row.querySelector(".stage-bar");
        const note = row.querySelector("[data-stage-note]");
        if (bar) bar.style.width = stage.width;
        if (note) note.textContent = stage.note;
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyMode(btn.getAttribute("data-pipeline-mode"));
      });
    });

    applyMode("optimized");
  }

  /* ---------- Bespoke SVG architecture diagrams ---------- */
  function diagramMarkup(kind) {
    const box = (x, y, w, h, title, sub, accent) => {
      const stroke = accent ? "#1B4DFF" : "#15222E";
      const fill = accent ? "#E8EEFF" : "#FFFFFF";
      const titleY = sub ? y + h / 2 - 4 : y + h / 2 + 4;
      const subY = y + h / 2 + 12;
      return `
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${accent ? 1.5 : 1.25}"/>
        <text x="${x + w / 2}" y="${titleY}" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="11.2" font-weight="600" fill="#15222E">${title}</text>
        ${sub ? `<text x="${x + w / 2}" y="${subY}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#4E5E6D">${sub}</text>` : ""}
      `;
    };

    const line = (x1, y1, x2, y2, accent) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${accent ? "#1B4DFF" : "#6D7F91"}" stroke-width="1.35"/>`;

    const arrowHead = (x, y, dir, accent) => {
      const c = accent ? "#1B4DFF" : "#6D7F91";
      if (dir === "right") return `<polygon points="${x},${y} ${x - 6},${y - 3.5} ${x - 6},${y + 3.5}" fill="${c}"/>`;
      if (dir === "left") return `<polygon points="${x},${y} ${x + 6},${y - 3.5} ${x + 6},${y + 3.5}" fill="${c}"/>`;
      if (dir === "down") return `<polygon points="${x},${y} ${x - 3.5},${y - 6} ${x + 3.5},${y - 6}" fill="${c}"/>`;
      return "";
    };

    if (kind === "monolith") {
      return {
        label: "Modular monolith topology",
        tag: "FastAPI + LangGraph",
        svg: `<svg viewBox="0 0 420 238" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CorpAssist modular monolith architecture diagram">
          <rect x="8" y="66" width="404" height="84" rx="4" fill="none" stroke="#9FB0C1" stroke-dasharray="4 4"/>
          <text x="16" y="80" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#4E5E6D">single deployable FastAPI service</text>
          ${box(142, 10, 136, 42, "Client & SSE", "JWT access / refresh", false)}
          ${line(210, 52, 210, 92, true)}${arrowHead(210, 92, "down", true)}
          ${box(22, 92, 112, 46, "HR / IT Modules", "repository layer", false)}
          ${box(154, 92, 112, 46, "LangGraph Tools", "HITL + state", true)}
          ${box(286, 92, 112, 46, "Background Jobs", "async tasks", false)}
          ${line(134, 115, 154, 115, false)}${line(266, 115, 286, 115, false)}
          <path d="M78 138 V158 H114 V178" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(114, 178, "down", false)}
          ${line(210, 138, 210, 158, true)}<path d="M210 158 H160 V178" fill="none" stroke="#1B4DFF" stroke-width="1.35"/>${arrowHead(160, 178, "down", true)}
          <path d="M342 138 V158 H306 V178" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(306, 178, "down", false)}
          ${box(22, 178, 178, 46, "PostgreSQL + pgvector", "selectinload + vectors", false)}
          ${box(220, 178, 178, 46, "Redis Cache-Aside", "write-time invalidation", false)}
        </svg>`,
      };
    }

    if (kind === "microservices") {
      return {
        label: "Service isolation topology",
        tag: "REST + Celery",
        svg: `<svg viewBox="0 0 420 234" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OrderGuard microservices architecture diagram">
          ${box(18, 20, 156, 52, "Commerce Service", "idempotent refunds", false)}
          ${box(246, 20, 156, 52, "AI Dispute Service", "supervisor / worker", true)}
          ${line(174, 46, 246, 46, true)}${arrowHead(246, 46, "right", true)}
          <text x="210" y="38" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#1B4DFF">HTTPX retry</text>
          ${line(96, 72, 96, 108, false)}${arrowHead(96, 108, "down", false)}
          ${line(324, 72, 324, 108, true)}${arrowHead(324, 108, "down", true)}
          ${box(18, 108, 156, 46, "Order Database", "isolated store", false)}
          ${box(246, 108, 156, 46, "Qdrant Vector DB", "policy RAG", true)}
          <path d="M96 154 V167 H110 V178" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(110, 178, "down", false)}
          <path d="M324 154 V167 H310 V178" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(310, 178, "down", false)}
          ${box(18, 178, 180, 44, "Redis", "cache + rate limits", false)}
          ${box(222, 178, 180, 44, "Celery Workers", "ingest + refund status", false)}
        </svg>`,
      };
    }

    if (kind === "voice-agent") {
      return {
        label: "Guarded tool loop",
        tag: "CRM assistant",
        svg: `<svg viewBox="0 0 420 206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Multi-Agent Voice and CRM Assistant flow diagram">
          ${box(18, 26, 110, 48, "Voice / Chat", "user session", false)}
          ${line(128, 50, 154, 50, true)}${arrowHead(154, 50, "right", true)}
          ${box(154, 26, 112, 48, "LangGraph Flow", "session state", true)}
          ${line(266, 50, 292, 50, true)}${arrowHead(292, 50, "right", true)}
          ${box(292, 26, 110, 48, "Guardrails", "bounded checks", false)}
          ${line(347, 74, 347, 124, false)}${arrowHead(347, 124, "down", false)}
          ${box(18, 124, 176, 52, "Application Data", "verified CRM records", false)}
          ${box(226, 124, 176, 52, "Guarded Backend Tools", "FastAPI action layer", true)}
          ${line(226, 150, 194, 150, false)}${arrowHead(194, 150, "left", false)}
        </svg>`,
      };
    }

    if (kind === "mobile-b2b") {
      return {
        label: "Client delivery flow",
        tag: "Flutter B2B",
        svg: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="B2B pharmaceutical mobile application architecture diagram">
          ${box(18, 68, 110, 54, "Flutter App", "role-based UI", true)}
          ${line(128, 95, 154, 95, true)}${arrowHead(154, 95, "right", true)}
          ${box(154, 68, 112, 54, "REST APIs", "auth + workflows", false)}
          <path d="M266 84 H280 V55 H292" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(292, 55, "right", false)}
          <path d="M266 106 H280 V135 H292" fill="none" stroke="#6D7F91" stroke-width="1.35"/>${arrowHead(292, 135, "right", false)}
          ${box(292, 30, 110, 50, "B2B Operations", "pharma flows", false)}
          ${box(292, 110, 110, 50, "Release Pipeline", "prod release", false)}
        </svg>`,
      };
    }

    return {
      label: "System overview",
      tag: "architecture",
      svg: `<svg viewBox="0 0 420 176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Project architecture diagram">
        ${box(18, 62, 108, 48, "Interface", "client / API", false)}
        ${line(126, 86, 154, 86, true)}${arrowHead(154, 86, "right", true)}
        ${box(156, 62, 108, 48, "Core Service", "business logic", true)}
        ${line(264, 86, 292, 86, false)}${arrowHead(292, 86, "right", false)}
        ${box(294, 62, 108, 48, "Data / AI", "persistent layer", false)}
      </svg>`,
    };
  }

  /* ---------- Filters & Projects Ledger ---------- */
  function countForCategory(catId) {
    if (catId === "all") return data.projects.length;
    return data.projects.filter((p) => (p.categories || []).includes(catId)).length;
  }

  function renderFilters() {
    const bar = document.getElementById("filter-bar");
    bar.textContent = "";

    data.categories.forEach((cat) => {
      const count = countForCategory(cat.id);
      if (cat.id !== "all" && count === 0) return;

      const isActive = state.activeCategory === cat.id;
      const btn = el(
        "button",
        {
          type: "button",
          role: "tab",
          className: `filter-btn${isActive ? " is-active" : ""}`,
          "aria-selected": String(isActive),
          "data-category": cat.id,
        },
        [
          cat.label,
          el("span", { className: "filter-count", text: String(count) }),
        ]
      );

      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        const visible = getVisibleProjects();
        if (!visible.some((p) => p.id === state.openProjectId)) {
          state.openProjectId = visible[0] ? visible[0].id : null;
        }
        renderFilters();
        renderProjects();
      });

      bar.appendChild(btn);
    });
  }

  function getVisibleProjects() {
    if (state.activeCategory === "all") return data.projects;
    return data.projects.filter((p) => (p.categories || []).includes(state.activeCategory));
  }

  function renderProjects() {
    const ledger = document.getElementById("projects-ledger");
    ledger.textContent = "";

    const visible = getVisibleProjects();
    if (visible.length === 0) {
      ledger.appendChild(
        el("p", {
          className: "empty-state",
          text: "No projects listed under this filter yet. Add entries inside data/portfolio.js to display them here.",
        })
      );
      return;
    }

    visible.forEach((project) => {
      const isOpen = state.openProjectId === project.id;
      const panelId = `panel-${project.id}`;

      const row = el("article", {
        className: `project-row${isOpen ? " is-open" : ""}`,
        "data-project-id": project.id,
      });

      const trigger = el(
        "button",
        {
          type: "button",
          className: "project-trigger",
          "aria-expanded": String(isOpen),
          "aria-controls": panelId,
        },
        [
          el("span", { className: "project-name-wrap" }, [
            el("span", { className: "project-name", text: project.title }),
            el("span", { className: "project-subtitle", text: project.subtitle }),
          ]),
          el("span", { className: "project-scope", text: project.scope }),
          el("span", { className: "project-year", text: project.year }),
          el("span", {
            className: "project-toggle-label",
            text: isOpen ? "Collapse" : "Inspect",
          }),
        ]
      );

      trigger.addEventListener("click", () => {
        state.openProjectId = state.openProjectId === project.id ? null : project.id;
        renderProjects();
      });

      const linksContainer = el("div", { className: "project-links" });
      if (project.links && project.links.github) {
        linksContainer.appendChild(
          el("a", {
            className: "inline-link",
            href: project.links.github,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "View source",
          })
        );
      }
      if (project.links && project.links.live) {
        linksContainer.appendChild(
          el("a", {
            className: "inline-link",
            href: project.links.live,
            target: "_blank",
            rel: "noopener noreferrer",
            text: "Live demo",
          })
        );
      }
      if (linksContainer.children.length === 0 && project.visibilityNote) {
        linksContainer.appendChild(
          el("span", { className: "project-visibility", text: project.visibilityNote })
        );
      }

      const leftCol = el("div", null, [
        el("p", { className: "project-summary", text: project.summary }),
        project.architectureNote
          ? el("p", { className: "project-arch-note", text: project.architectureNote })
          : null,
        el(
          "ul",
          { className: "project-highlights" },
          (project.highlights || []).map((item) => el("li", { text: item }))
        ),
        el(
          "div",
          { className: "project-stack", "aria-label": "Technologies used" },
          (project.stack || []).map((tech) =>
            el("span", { className: "stack-item", text: tech })
          )
        ),
        linksContainer.children.length > 0 ? linksContainer : null,
      ]);

      const rightCol = el("div", { className: "diagram-frame" });
      if (project.image) {
        rightCol.appendChild(
          el("img", {
            className: "project-shot",
            src: project.image,
            alt: `${project.title} preview`,
            loading: "lazy",
          })
        );
      } else {
        const diag = diagramMarkup(project.diagram);
        rightCol.appendChild(
          el("div", { className: "diagram-caption" }, [
            el("span", { text: diag.label }),
            el("code", { text: diag.tag }),
          ])
        );
        const svgWrap = el("div");
        svgWrap.innerHTML = diag.svg;
        rightCol.appendChild(svgWrap);
      }

      const panel = el(
        "div",
        {
          id: panelId,
          className: "project-panel",
          hidden: !isOpen,
        },
        [el("div", { className: "project-detail-grid" }, [leftCol, rightCol])]
      );

      row.appendChild(trigger);
      row.appendChild(panel);
      ledger.appendChild(row);
    });
  }

  /* ---------- Experience, Capabilities, Education ---------- */
  function renderExperience() {
    const container = document.getElementById("experience-ledger");
    container.textContent = "";

    data.experience.forEach((item) => {
      const row = el("article", { className: "exp-row" }, [
        el("div", { className: "exp-meta" }, [
          el("span", { className: "exp-period", text: item.period }),
          el("span", { className: "exp-location", text: item.location }),
        ]),
        el("div", null, [
          el("div", { className: "exp-head" }, [
            el("h3", { className: "exp-role", text: item.role }),
            el("span", { className: "exp-company", text: item.company }),
          ]),
          el(
            "ul",
            { className: "exp-points" },
            item.points.map((pt) => el("li", { text: pt }))
          ),
        ]),
      ]);
      container.appendChild(row);
    });
  }

  function renderCapabilities() {
    const list = document.getElementById("capability-list");
    list.textContent = "";

    data.capabilities.forEach((cap) => {
      list.appendChild(
        el("div", { className: "capability-row" }, [
          el("dt", { text: cap.group }),
          el("dd", { text: cap.items }),
        ])
      );
    });

    const edu = document.getElementById("education-entry");
    edu.textContent = "";
    edu.appendChild(el("p", { className: "edu-degree", text: data.education.degree }));
    edu.appendChild(el("p", { className: "edu-school", text: data.education.institution }));
    edu.appendChild(el("p", { className: "edu-period", text: data.education.period }));
  }

  /* ---------- Copy email, print, header scroll ---------- */
  function setupActions() {
    const copyButtons = document.querySelectorAll("[data-copy-email]");
    copyButtons.forEach((btn) => {
      btn.addEventListener("click", async () => {
        const email = data.profile.email;
        const original = btn.textContent.trim();
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        btn.textContent = "Email copied";
        btn.classList.add("is-copied");
        showToast(`Copied ${email}`);
        window.setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove("is-copied");
        }, 2000);
      });
    });

    const printBtn = document.getElementById("print-cv");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const header = document.getElementById("site-header");
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  bindProfile();
  setupPipelineSwitch();
  renderFilters();
  renderProjects();
  renderExperience();
  renderCapabilities();
  setupActions();
})();
