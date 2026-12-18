(function renderHub() {
  const { team, members, products } = SITE_CONFIG;

  // 页面 title、h1 与描述已写入 index.html，便于搜索引擎直接抓取静态内容

  // SVG 映射
  const ICONS = {
    github: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    email: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    x: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    team: `<svg class="dock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    products: `<svg class="dock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`
  };

  // 浮动任务栏内容（h1 已放在 index.html 的 hero 中）
  const dockEl = document.getElementById("dock-content");
  const contactLinksHtml = (team.contacts || []).map(item => `
    <a
      href="${item.url}"
      target="${item.url.startsWith('mailto:') ? '_self' : '_blank'}"
      rel="noopener noreferrer"
      aria-label="${item.label}"
      title="${item.label}"
      data-tip="${item.label}"
    >
      ${ICONS[item.type] || ICONS.github}
      <span class="dock-contact-label">${item.label}</span>
    </a>
  `).join("");

  dockEl.innerHTML = `
    <a href="#top" data-no-confirm class="brand-mini" aria-label="返回顶部" data-tip="返回顶部">
      <span class="brand-mini-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
      </span>
    </a>
    <nav class="site-nav" aria-label="主导航">
      <span class="nav-indicator" aria-hidden="true"></span>
      <a href="#members" data-no-confirm data-nav="members" data-tip="团队">${ICONS.team}<span>团队</span></a>
      <a href="#products" data-no-confirm data-nav="products" data-tip="产品">${ICONS.products}<span>产品</span></a>
    </nav>
    <div class="dock-contacts">
      ${contactLinksHtml}
    </div>
  `;

  // 成员卡片
  const membersEl = document.getElementById("members-grid");
  membersEl.innerHTML = members.map(member => {
    const avatarHtml = member.avatarUrl
      ? `<img src="${member.avatarUrl}" alt="${member.name}" class="w-9 h-9 rounded-full object-cover border border-borderSubtle shrink-0" />`
      : `<div class="w-9 h-9 rounded-full bg-zinc-900 border border-borderSubtle flex items-center justify-center text-sm font-medium text-zinc-200 shrink-0">${member.initials}</div>`;

    const tagsHtml = (member.tags || []).map(tag => `
      <span class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs text-zinc-300 bg-zinc-900/90 border border-borderSubtle">
        ${tag}
      </span>
    `).join("");

    return `
      <a
        href="${member.blogUrl}"
        target="_blank"
        rel="noopener noreferrer"
        class="group block p-5 rounded-xl bg-surface border border-borderSubtle hover:bg-surfaceHover hover:border-borderHover transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-sky-400/50"
      >
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${avatarHtml}
            <h3 class="text-base font-medium text-zinc-100 group-hover:text-white truncate">
              ${member.name}
            </h3>
          </div>
          <span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 group-hover:text-sky-300 shrink-0 transition-colors duration-150">
            <span>${member.blogLabel || "Blog"}</span>
            <span class="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
          </span>
        </div>

        <p class="mt-3 text-sm text-zinc-400 leading-relaxed">
          ${member.bio}
        </p>

        <div class="mt-4 flex flex-wrap gap-1.5">
          ${tagsHtml}
        </div>
      </a>
    `;
  }).join("");

  // 状态指示灯
  const STATUS_STYLES = {
    online: "#22c55e",
    building: "#f59e0b",
    planned: "#52525b"
  };

  // 产品矩阵卡
  const productsEl = document.getElementById("products-grid");
  productsEl.innerHTML = products.map(product => {
    const hasUrl = Boolean(product.url && product.url.trim());
    const statusColor = STATUS_STYLES[product.status] || STATUS_STYLES.planned;

    const cardContent = `
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span
            class="status-dot"
            style="background-color: ${statusColor}"
            title="${product.statusText || ''}"
            aria-label="状态：${product.statusText || product.status}"
          ></span>
          <h3 class="text-base font-medium text-zinc-100 truncate">
            ${product.name}
          </h3>
        </div>
        <span class="inline-flex items-center px-2 py-0.5 rounded text-xs text-zinc-400 bg-zinc-900/80 border border-borderSubtle shrink-0">
          ${product.owner}
        </span>
      </div>

      <p class="mt-2.5 text-sm text-zinc-400 leading-relaxed flex-1">
        ${product.description}
      </p>

      <div class="mt-4 pt-3 border-t border-borderSubtle/70 flex items-center justify-between gap-3">
        <span class="text-xs text-zinc-500 truncate">
          ${product.category}
        </span>
        ${hasUrl
          ? `<span class="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-sky-300 shrink-0 transition-colors duration-150">
              <span>${product.ctaLabel || "访问网站"}</span>
              <span class="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
            </span>`
          : `<span class="inline-flex items-center text-xs text-zinc-500 shrink-0">
              ${product.ctaLabel || "即将上线"}
            </span>`
        }
      </div>
    `;

    if (hasUrl) {
      return `
        <a
          href="${product.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="group flex flex-col p-5 rounded-xl bg-surface border border-borderSubtle hover:bg-surfaceHover hover:border-borderHover transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-sky-400/50"
        >
          ${cardContent}
        </a>
      `;
    }

    return `
      <div class="flex flex-col p-5 rounded-xl bg-surface/60 border border-borderSubtle/70">
        ${cardContent}
      </div>
    `;
  }).join("");
})();

(function setupDockTaskbar() {
  const bar = document.getElementById("dock-taskbar");
  const handle = document.getElementById("dock-handle");
  if (!bar || !handle) return;

  const STORAGE_KEY = "whaleisland-dock-side";
  const SIDES = ["top", "right", "bottom", "left"];

  function applySide(side) {
    if (!SIDES.includes(side)) side = "bottom";
    bar.dataset.side = side;
    bar.style.left = "";
    bar.style.top = "";
    bar.style.right = "";
    bar.style.bottom = "";
    bar.style.transform = "";
    document.body.dataset.dock = side;
    try { window.localStorage.setItem(STORAGE_KEY, side); } catch (e) {}
  }

  let saved = "bottom";
  try { saved = window.localStorage.getItem(STORAGE_KEY) || "bottom"; } catch (e) {}
  applySide(saved);

  let drag = null;
  let suppressClick = false;

  function onPointerMove(event) {
    if (!drag) return;
    const maxLeft = window.innerWidth - bar.offsetWidth;
    const maxTop = window.innerHeight - bar.offsetHeight;
    const left = Math.min(Math.max(event.clientX - drag.offsetX, 0), maxLeft);
    const top = Math.min(Math.max(event.clientY - drag.offsetY, 0), maxTop);
    bar.style.left = left + "px";
    bar.style.top = top + "px";
  }

  function endDrag() {
    if (!drag) return;
    const rect = bar.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const distances = {
      left: cx,
      right: window.innerWidth - cx,
      top: cy,
      bottom: window.innerHeight - cy
    };
    const side = SIDES.reduce((best, current) => distances[current] < distances[best] ? current : best, "bottom");
    drag = null;
    document.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerup", endDrag);
    document.removeEventListener("pointercancel", endDrag);
    bar.classList.remove("is-dragging");
    suppressClick = true;
    applySide(side);
  }

  handle.addEventListener("pointerdown", function (event) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const rect = bar.getBoundingClientRect();
    drag = {
      offsetX: event.clientX - rect.left,
      offsetY: event.clientY - rect.top
    };
    bar.classList.add("is-dragging");
    document.addEventListener("pointermove", onPointerMove);
    document.addEventListener("pointerup", endDrag);
    document.addEventListener("pointercancel", endDrag);
    event.preventDefault();
  });

  document.addEventListener("click", function (event) {
    if (!suppressClick) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  handle.addEventListener("keydown", function (event) {
    const keyMap = { ArrowUp: "top", ArrowRight: "right", ArrowDown: "bottom", ArrowLeft: "left" };
    const side = keyMap[event.key];
    if (!side) return;
    event.preventDefault();
    applySide(side);
  });

  const menu = document.getElementById("dock-context-menu");
  if (menu) {
    const SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';
    const SVG_COPY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const SVG_TOP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>';
    const SVG_REFRESH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>';

    function iconForSide(side) {
      const paths = {
        top: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
        right: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>',
        bottom: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 15h18"/>',
        left: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>'
      };
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[side] + '</svg>';
    }

    function itemsFor(target) {
      if (!(target instanceof Element)) return [];
      if (bar.contains(target)) {
        return [
          { label: "顶部", action: "dock", value: "top", icon: iconForSide("top") },
          { label: "右侧", action: "dock", value: "right", icon: iconForSide("right") },
          { label: "底部", action: "dock", value: "bottom", icon: iconForSide("bottom") },
          { label: "左侧", action: "dock", value: "left", icon: iconForSide("left") }
        ];
      }

      const link = target.closest("a[href]");
      if (link) {
        return [
          { label: "在新标签页打开", action: "open", value: link.href, icon: SVG_OPEN },
          { label: "复制链接地址", action: "copy", value: link.href, icon: SVG_COPY }
        ];
      }

      const img = target.closest("img[src]");
      if (img) {
        return [
          { label: "在新标签页查看", action: "open", value: img.src, icon: SVG_OPEN },
          { label: "复制图片地址", action: "copy", value: img.src, icon: SVG_COPY }
        ];
      }

      const text = (window.getSelection() && window.getSelection().toString().trim()) || "";
      const items = [];
      if (text) items.push({ label: "复制所选文字", action: "copy", value: text, icon: SVG_COPY });
      items.push({ label: "返回顶部", action: "top", icon: SVG_TOP });
      items.push({ label: "刷新页面", action: "reload", icon: SVG_REFRESH });
      return items;
    }

    function closeMenu() {
      menu.hidden = true;
    }

    document.addEventListener("contextmenu", function (event) {
      event.preventDefault();
      if (menu.contains(event.target)) return;
      menu.innerHTML = itemsFor(event.target).map(function (item) {
        const value = String(item.value || "").replace(/"/g, "&quot;");
        return '<button type="button" role="menuitem" data-action="' + item.action + '" data-value="' + value + '">' + item.icon + '<span>' + item.label + '</span></button>';
      }).join("");
      menu.hidden = false;
      const rect = menu.getBoundingClientRect();
      const left = Math.min(event.clientX, window.innerWidth - rect.width - 8);
      const top = Math.min(event.clientY, window.innerHeight - rect.height - 8);
      menu.style.left = Math.max(8, left) + "px";
      menu.style.top = Math.max(8, top) + "px";
    });

    menu.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const action = button.dataset.action;
      const value = button.dataset.value;
      if (action === "dock") applySide(value);
      else if (action === "open") window.open(value, "_blank", "noopener,noreferrer");
      else if (action === "copy") {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(value);
        }
      } else if (action === "top") window.scrollTo({ top: 0, behavior: "smooth" });
      else if (action === "reload") window.location.reload();
      closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!menu.hidden && !menu.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("scroll", closeMenu, { passive: true });
  }
})();

(function setupNavIndicator() {
  const nav = document.querySelector(".site-nav");
  const indicator = nav && nav.querySelector(".nav-indicator");
  if (!nav || !indicator) return;

  const links = Array.from(nav.querySelectorAll("a[data-nav]"));
  if (!links.length) return;

  function moveTo(link) {
    if (!link) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.opacity = "1";
    indicator.style.width = link.offsetWidth + "px";
    indicator.style.height = link.offsetHeight + "px";
    indicator.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
  }

  function syncActive() {
    const probe = window.scrollY + 160;
    let active = null;
    links.forEach(link => {
      const section = document.getElementById(link.dataset.nav);
      if (section && section.offsetTop <= probe) active = link;
    });
    links.forEach(link => link.classList.toggle("is-active", link === active));
    moveTo(active);
  }

  links.forEach(link => link.addEventListener("click", () => {
    links.forEach(item => item.classList.toggle("is-active", item === link));
    moveTo(link);
  }));

  window.addEventListener("scroll", syncActive, { passive: true });
  window.addEventListener("resize", syncActive);
  window.addEventListener("load", syncActive);
  syncActive();
})();

(function setupExternalLinkConfirm() {
  const CONFIRM_SECONDS = 5;
  const overlay = document.getElementById("external-confirm");
  const countdownEl = document.getElementById("external-countdown");
  const urlEl = document.getElementById("external-url");
  const progressEl = document.getElementById("external-progress");
  const cancelBtn = document.getElementById("external-cancel");
  const continueBtn = document.getElementById("external-continue");
  const closeBtn = document.getElementById("external-close");

  if (!overlay || !countdownEl || !urlEl || !progressEl || !cancelBtn || !continueBtn) return;

  let timer = null;
  let remaining = CONFIRM_SECONDS;
  let pendingUrl = "";
  let lastFocused = null;

  function isExternal(url) {
    if (url.protocol === "mailto:") return true;
    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    return url.origin !== window.location.origin;
  }

  function clearTimer() {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  function resetProgress() {
    progressEl.style.transition = "none";
    progressEl.style.transform = "scaleX(1)";
    void progressEl.offsetWidth;
    progressEl.style.transition = "";
  }

  function hide() {
    clearTimer();
    overlay.classList.add("hidden");
    overlay.classList.remove("flex");
    pendingUrl = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function go() {
    if (!pendingUrl) return;
    const url = pendingUrl;
    clearTimer();
    pendingUrl = "";
    overlay.classList.add("hidden");
    overlay.classList.remove("flex");
    window.location.href = url;
  }

  function tick() {
    remaining -= 1;
    countdownEl.textContent = String(Math.max(remaining, 0));
    progressEl.style.transform = `scaleX(${Math.max(remaining, 0) / CONFIRM_SECONDS})`;
    if (remaining <= 0) go();
  }

  function show(url, anchor) {
    clearTimer();
    pendingUrl = url;
    lastFocused = anchor || document.activeElement;
    remaining = CONFIRM_SECONDS;
    countdownEl.textContent = String(remaining);
    urlEl.textContent = url;
    resetProgress();
    overlay.classList.remove("hidden");
    overlay.classList.add("flex");
    cancelBtn.focus();
    timer = window.setInterval(tick, 1000);
  }

  document.addEventListener("click", function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const anchor = event.target.closest("a[href]");
    if (!anchor || anchor.hasAttribute("data-no-confirm")) return;
    const url = new URL(anchor.href, window.location.href);
    if (!isExternal(url)) return;
    event.preventDefault();
    show(url.href, anchor);
  });

  cancelBtn.addEventListener("click", hide);
  if (closeBtn) closeBtn.addEventListener("click", hide);
  continueBtn.addEventListener("click", go);
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) hide();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !overlay.classList.contains("hidden")) hide();
  });
})();
