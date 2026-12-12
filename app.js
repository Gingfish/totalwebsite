(function renderHub() {
  const { team, members, products } = SITE_CONFIG;

  // 更新页面标题
  if (team.name) {
    document.title = `${team.name} — 独立创作者门户`;
  }

  // 图标 SVG 映射
  const ICONS = {
    github: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    email: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    x: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`
  };

  // 渲染页眉
  const headerEl = document.getElementById("site-header");
  const contactLinksHtml = (team.contacts || []).map(item => `
    <a
      href="${item.url}"
      target="${item.url.startsWith('mailto:') ? '_self' : '_blank'}"
      rel="noopener noreferrer"
      aria-label="${item.label}"
      title="${item.label}"
      class="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-borderSubtle text-zinc-400 hover:text-zinc-100 hover:border-borderHover transition-colors duration-150"
    >
      ${ICONS[item.type] || ICONS.github}
    </a>
  `).join("");

  headerEl.innerHTML = `
    <div>
      <h1 class="text-lg sm:text-xl font-semibold tracking-tight text-zinc-50">
        ${team.name}
      </h1>
      <p class="text-sm text-zinc-400 mt-1">
        ${team.tagline}
      </p>
    </div>
    <div class="flex items-center gap-2 shrink-0">
      ${contactLinksHtml}
    </div>
  `;

  // 渲染成员卡片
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

  // 状态指示灯样式映射
  const STATUS_STYLES = {
    online: {
      dot: "bg-emerald-400",
      ring: "ring-2 ring-emerald-400/20"
    },
    building: {
      dot: "bg-amber-400",
      ring: "ring-2 ring-amber-400/20"
    },
    planned: {
      dot: "bg-zinc-600",
      ring: ""
    }
  };

  // 渲染产品矩阵卡片
  const productsEl = document.getElementById("products-grid");
  productsEl.innerHTML = products.map(product => {
    const hasUrl = Boolean(product.url && product.url.trim());
    const statusStyle = STATUS_STYLES[product.status] || STATUS_STYLES.planned;

    const cardContent = `
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span
            class="w-2 h-2 rounded-full shrink-0 ${statusStyle.dot} ${statusStyle.ring}"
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
