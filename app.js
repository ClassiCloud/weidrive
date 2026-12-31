/* 个人分享站交互逻辑 */
(function () {
  "use strict";

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));

  /* ---------- 主题 ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("share-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

  const themeBtn = $("#theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("share-theme", next);
    });
  }

  /* ---------- 工具 ---------- */
  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; }
  }
  function initialOf(text) {
    return (text || "?").trim().charAt(0).toUpperCase();
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove("show"); }, 2000);
  }
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); resolve(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  /* ---------- 渲染：分享链接 ---------- */
  const linkGrid = $("#link-grid");
  const filters = $("#filters");
  let activeCat = "全部";
  let keyword = "";

  function faviconHtml(letter, hue, url) {
    const bg = 'linear-gradient(135deg, hsl(' + hue + ' 50% 45%), hsl(' + Math.min(hue + 10, 50) + ' 52% 35%))';
    const img = url
      ? '<img src="https://icons.duckduckgo.com/ip3/' + encodeURIComponent(hostOf(url)) + '.ico" alt="" loading="lazy" onerror="this.remove()">'
      : "";
    return '<span class="favicon" style="background:' + bg + '">' + img + escapeHtml(letter || initialOf(url)) + "</span>";
  }

  function cardHtml(item) {
    return (
      '<a class="card" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<div class="card-top">' +
      faviconHtml(item.letter, item.hue, item.url) +
      "<div><h3>" + escapeHtml(item.title) + "</h3></div>" +
      "</div>" +
      "<p>" + escapeHtml(item.desc) + "</p>" +
      '<div class="card-foot"><span class="badge">' + escapeHtml(item.category) + "</span>" +
      '<span class="go">打开 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></span>' +
      "</div></a>"
    );
  }

  function renderLinks() {
    if (!linkGrid) return;
    const list = SITE.links.filter(function (item) {
      const catOk = activeCat === "全部" || item.category === activeCat;
      const kw = keyword.trim().toLowerCase();
      const kwOk =
        !kw ||
        [item.title, item.desc, item.category].concat(item.tags || []).join(" ").toLowerCase().indexOf(kw) > -1;
      return catOk && kwOk;
    });
    linkGrid.innerHTML = list.map(cardHtml).join("");
    const empty = $("#link-empty");
    if (empty) empty.hidden = list.length !== 0;
  }

  function renderFilters() {
    if (!filters) return;
    const cats = ["全部"];
    SITE.links.forEach(function (i) { if (cats.indexOf(i.category) === -1) cats.push(i.category); });
    filters.innerHTML = cats
      .map(function (c) {
        const n = c === "全部" ? SITE.links.length : SITE.links.filter(function (i) { return i.category === c; }).length;
        return '<button class="chip' + (c === activeCat ? " active" : "") + '" type="button" data-cat="' +
          escapeHtml(c) + '">' + escapeHtml(c) + " (" + n + ")</button>";
      })
      .join("");
    $$(".chip", filters).forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat");
        renderFilters();
        renderLinks();
      });
    });
  }

  const searchInput = $("#search");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      keyword = searchInput.value;
      renderLinks();
    });
  }

  /* ---------- 渲染：笔记 ---------- */
  const noteList = $("#note-list");
  function renderNotes() {
    if (!noteList) return;
    noteList.innerHTML = SITE.notes
      .map(function (n) {
        const tags = (n.tags || [])
          .map(function (t) { return '<span class="note-tag">#' + escapeHtml(t) + "</span>"; })
          .join("");
        const cta = n.link
          ? '<div class="note-cta"><a href="' + escapeHtml(n.link) + '" target="_blank" rel="noopener noreferrer">阅读原文 <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a></div>'
          : '<div class="note-cta"><span class="note-tag">站内笔记</span></div>';
        return (
          '<article class="note">' +
          '<div class="note-date">' + escapeHtml(n.date) + "</div>" +
          "<div><h3>" + escapeHtml(n.title) + "</h3><p>" + escapeHtml(n.excerpt) + "</p>" +
          '<div class="note-tags">' + tags + "</div></div>" +
          cta + "</article>"
        );
      })
      .join("");
    const count = $("#note-count");
    if (count) count.textContent = SITE.notes.length + " 篇";
  }

  /* ---------- 渲染：项目 ---------- */
  const projectGrid = $("#project-grid");
  function renderProjects() {
    if (!projectGrid) return;
    projectGrid.innerHTML = SITE.projects
      .map(function (p) {
        return (
          '<a class="project" href="' + escapeHtml(p.url) + '" target="_blank" rel="noopener noreferrer">' +
          faviconHtml(p.letter, p.hue, p.url) +
          "<div><h3>" + escapeHtml(p.title) +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></h3>' +
          "<p>" + escapeHtml(p.desc) + "</p></div></a>"
        );
      })
      .join("");
  }

  /* ---------- 渲染：联系方式 ---------- */
  const contactGrid = $("#contact-grid");
  function renderContacts() {
    if (!contactGrid) return;
    contactGrid.innerHTML = SITE.contacts
      .map(function (c) {
        const href = c.type === "email" ? "mailto:" + c.value : c.url;
        const tag = c.type === "email" ? "button" : "a";
        const attrs = c.type === "email" ? ' type="button" data-email="' + escapeHtml(c.value) + '"' : ' target="_blank" rel="noopener noreferrer"';
        return "<" + tag + ' class="contact-card" ' + attrs + ' href="' + escapeHtml(href) + '">' +
          faviconHtml(c.label.charAt(0), c.hue, "") +
          "<div><b>" + escapeHtml(c.label) + "</b><span>" + escapeHtml(c.value) + "</span></div>" +
          '<span class="hint">' + escapeHtml(c.hint) + "</span></" + tag + ">";
      })
      .join("");
    $$("[data-email]", contactGrid).forEach(function (el) {
      el.addEventListener("click", function () {
        copyText(el.getAttribute("data-email")).then(
          function () { toast("邮箱已复制：" + el.getAttribute("data-email")); },
          function () { toast("复制失败，请手动复制邮箱"); }
        );
      });
    });
  }

  /* ---------- 技能标签 ---------- */
  function renderSkills() {
    const box = $("#skill-tags");
    if (!box) return;
    box.innerHTML = SITE.skills.map(function (s) { return '<span class="tag">' + escapeHtml(s) + "</span>"; }).join("");
  }

  /* ---------- 复制本站链接 ---------- */
  const copyPage = $("#copy-page");
  if (copyPage) {
    copyPage.addEventListener("click", function () {
      copyText(location.href).then(
        function () { toast("本站链接已复制到剪贴板"); },
        function () { toast("复制失败，请手动复制地址栏"); }
      );
    });
  }

  /* ---------- 回到顶部 ---------- */
  const toTop = $("#to-top");
  if (toTop) {
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- 年份 ---------- */
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 滚动显现 ---------- */
  if ("IntersectionObserver" in window) {
    const targets = $$(".section-head, .card, .note, .project, .about-card, .contact-card, .stats li");
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach(function (t) {
      t.classList.add("reveal");
      io.observe(t);
    });
  }

  /* ---------- 首次渲染 ---------- */
  renderFilters();
  renderLinks();
  renderNotes();
  renderProjects();
  renderContacts();
  renderSkills();
})();
