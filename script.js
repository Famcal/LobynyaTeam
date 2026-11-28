/* LOBYNYA TEAM — интерактив (чистый JS) */
(function () {
  "use strict";

  /* ---------- Данные состава (демо-профили) ---------- */
  const PLAYERS = [
    {
      id: "overovv",
      nick: "overovv",
      role: "Рифлер · Entry",
      badge: null,
      flag: "🇷🇺",
      country: "Россия",
      photo: "images/overovv.jpg",
      rating: "1.18",
      kd: "1.24",
      weapon: "AK-47",
      maps: 412,
      crosshair: "cl_crosshairsize 2; cl_crosshairgap -1; cl_crosshairthickness 0.6; cl_crosshaircolor 4; cl_crosshairdot 0; cl_crosshairstyle 4",
      bio: "Врывается первым и создаёт пространство для команды.",
    },
    {
      id: "yoyoyogeniu",
      nick: "yoyoyoGeniu...",
      role: "AWP · Снайпер",
      badge: "sniper",
      flag: "🇷🇺",
      country: "Россия",
      photo: "images/yoyoyogeniu.jpg",
      rating: "1.21",
      kd: "1.31",
      weapon: "AWP",
      maps: 388,
      crosshair: "cl_crosshairsize 1; cl_crosshairgap -3; cl_crosshairthickness 0.4; cl_crosshaircolor 1; cl_crosshairdot 1; cl_crosshairstyle 4",
      bio: "Держит дальние углы и решает раунды одним выстрелом.",
    },
    {
      id: "akich",
      nick: ".akich",
      role: "IGL · Капитан",
      badge: null,
      flag: "🇷🇺",
      country: "Россия",
      photo: "images/akich.jpg",
      rating: "1.09",
      kd: "1.02",
      weapon: "M4A1-S",
      maps: 445,
      crosshair: "cl_crosshairsize 2.5; cl_crosshairgap 0; cl_crosshairthickness 0.5; cl_crosshaircolor 2; cl_crosshairdot 0; cl_crosshairstyle 4",
      bio: "Читает игру соперника и ведёт команду по раундам.",
    },
    {
      id: "wild-garlic",
      nick: "Wild Garlic",
      role: "Саппорт · Lurker",
      badge: null,
      flag: "🇷🇺",
      country: "Россия",
      photo: "images/wild-garlic.jpg",
      rating: "1.14",
      kd: "1.15",
      weapon: "M4A4",
      maps: 401,
      crosshair: "cl_crosshairsize 1.5; cl_crosshairgap -2; cl_crosshairthickness 0.5; cl_crosshaircolor 4; cl_crosshairdot 0; cl_crosshairstyle 4",
      bio: "Разбивает защиту соперника флангами и утилити.",
    },
    {
      id: "vaaq",
      nick: "vaaq",
      role: "Играющий тренер · Капитан команды",
      badge: "captain",
      flag: "🇷🇺",
      country: "Россия",
      photo: "images/vaaq.jpg",
      rating: "1.06",
      kd: "0.98",
      weapon: "USP-S",
      maps: 377,
      crosshair: "cl_crosshairsize 2; cl_crosshairgap -0.5; cl_crosshairthickness 0.5; cl_crosshaircolor 5; cl_crosshairdot 0; cl_crosshairstyle 4",
      bio: "Играющий тренер и капитан: тактика, дисциплина и ведение состава.",
    },
  ];

  /* ---------- Достижения (демо-данные) ---------- */
  const ACHIEVEMENTS = [
    { type: "major", icon: "🏆", title: "IEM Major Cologne 2026", note: "Чемпионы · Гранд-финал 3:1" },
    { type: "stier", icon: "🥇", title: "IEM Katowice 2026", note: "Топ-4 · S-Tier" },
    { type: "stier", icon: "🥈", title: "BLAST Bounty Final", note: "Финалисты · S-Tier" },
    { type: "major", icon: "⭐", title: "Major Playoffs", note: "Первый плей-офф Major в истории состава" },
    { type: "stier", icon: "🥉", title: "ESL Pro League S24", note: "Полуфинал · S-Tier" },
    { type: "stier", icon: "🎯", title: "CCT Season 3", note: "Победа · международный финал" },
  ];

  /* ---------- Рендер состава ---------- */
  const rosterGrid = document.getElementById("roster-grid");
  PLAYERS.forEach((p, i) => {
    const card = document.createElement("button");
    card.className = "player-card";
    card.type = "button";
    card.dataset.player = p.id;
    card.setAttribute("aria-haspopup", "dialog");
    card.innerHTML = `
      <span class="player-number">${String(i + 1).padStart(2, "0")}</span>
      <span class="player-role">${p.id === "vaaq" ? "COACH" : "ROSTER"}</span>
      <span class="player-photo"><img src="${p.photo}" alt="${p.nick}" loading="lazy"></span>
      <span class="player-meta">
        <h3>${p.nick}</h3>
        <p><span class="flag">${p.flag}</span> ${p.role}</p>
        <span class="player-more">СТАТИСТИКА →</span>
      </span>`;
    rosterGrid.appendChild(card);
  });


  /* ---------- Модальные окна ---------- */
  const openModal = (modal) => {
    if (typeof modal.showModal === "function") modal.showModal();
    else modal.setAttribute("open", "");
  };
  const closeModal = (modal) => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  };

  const playerModal = document.getElementById("player-modal");
  const pmContent = playerModal.querySelector(".player-modal-content");

  function showPlayer(id) {
    const p = PLAYERS.find((x) => x.id === id);
    if (!p) return;
    const badgeHtml =
      p.badge === "sniper" ? "🎯 СНАЙПЕР" :
      p.badge === "captain" ? "👑 КАПИТАН" : "";
    pmContent.innerHTML = `
      <div class="pm-photo">
        <img src="${p.photo}" alt="${p.nick}">
        <div class="pm-tags">
          <span class="pm-tag">NICK · <b>${p.nick}</b></span>
          <span class="pm-tag">${p.flag} ${p.country}</span>
          <span class="pm-tag">ROLE · <b>${p.role}</b></span>
          ${badgeHtml ? `<span class="pm-tag">${badgeHtml}</span>` : ""}
        </div>
      </div>
      <h2>${p.nick}</h2>
      <p class="pm-bio">${p.bio}</p>
      <div class="pm-stats">
        <div><span>RATING 2.1</span><b>${p.rating}</b></div>
        <div><span>K/D</span><b>${p.kd}</b></div>
        <div><span>Карты</span><b>${p.maps}</b></div>
      </div>
      <div class="pm-weapon"><span>ОРУЖИЕ</span><b>${p.weapon}</b></div>
      <div class="pm-crosshair">
        <span class="pm-tag">ПРИЦЕЛ · КОНСОЛЬНЫЕ КОМАНДЫ</span>
        <code>${p.crosshair}</code>
        <button class="button button-primary copy-button" data-copy="${p.crosshair}">Скопировать код прицела</button>
      </div>`;
    bindCopy(pmContent);
    openModal(playerModal);
  }

  rosterGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".player-card");
    if (card) showPlayer(card.dataset.player);
  });

  /* ---------- Копирование прицела ---------- */
  function bindCopy(root) {
    root.querySelectorAll(".copy-button").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy || "";
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch { /* noop */ }
          ta.remove();
        }
        const prev = btn.textContent;
        btn.textContent = "Скопировано ✓";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1600);
      });
    });
  }

  document.querySelectorAll(".modal-close").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.closest("dialog")));
  });
  document.querySelectorAll("dialog.player-modal").forEach((dlg) => {
    dlg.addEventListener("click", (e) => { if (e.target === dlg) closeModal(dlg); });
  });

  /* ---------- Открытие произвольных модалок ---------- */
  const contactModal = document.getElementById("contact-modal");
  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.modal);
      if (target) openModal(target);
    });
  });
  bindCopy(document);

  /* ---------- Форма контакта -> mailto ---------- */
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = encodeURIComponent("LOBYNYA TEAM: " + (data.get("topic") || "Заявка"));
      const body = encodeURIComponent(
        "Имя: " + (data.get("name") || "") + "\nКонтакт: " + (data.get("contact") || "") + "\nТема: " + (data.get("topic") || "")
      );
      window.location.href = "mailto:manager@lobynya.team?subject=" + subject + "&body=" + body;
      closeModal(contactModal);
    });
  }


  /* ---------- Достижения + фильтры ---------- */
  const list = document.getElementById("achievement-list");
  ACHIEVEMENTS.forEach((a) => {
    const item = document.createElement("article");
    item.className = "achievement-item";
    item.dataset.type = a.type;
    item.innerHTML = `<span class="achievement-icon">${a.icon}</span><span><b>${a.title}</b><small>${a.note}</small></span>`;
    list.appendChild(item);
  });

  document.querySelectorAll(".filter-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((b) => b.classList.toggle("selected", b === btn));
      const f = btn.dataset.filter;
      document.querySelectorAll(".achievement-item").forEach((item) => {
        item.classList.toggle("hidden", !(f === "all" || item.dataset.type === f));
      });
    });
  });

  /* ---------- Счётчики ---------- */
  const counters = document.querySelectorAll("[data-count]");
  const runCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (String(el.dataset.count).split(".")[1] || "").length;
    const dur = 1200;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    };
    requestAnimationFrame(tick);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        runCounter(en.target);
        counterObserver.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((el) => counterObserver.observe(el));

  /* ---------- Появление секций ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        revealObserver.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section-block, .fan-section, .major-banner, .trophy-card").forEach((el) => {
    el.classList.add("reveal");
    revealObserver.observe(el);
  });

  /* ---------- Шкала плей-офф ---------- */
  const status = document.querySelector(".bracket-status");
  document.querySelectorAll(".bracket-stop").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".bracket-stop").forEach((b) => b.classList.toggle("active", b === btn));
      status.textContent = btn.dataset.round + " — счёт " + btn.dataset.score + (btn.classList.contains("final") ? " · ТРОФЕЙ НАШ!" : " · победа LOBYNYA");
    });
  });

  /* ---------- Мобильное меню ---------- */
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- Хайлайты: кнопка в модалке ---------- */
  const highlightModal = document.getElementById("highlight-modal");
  highlightModal.querySelector("[data-close-dialog]").addEventListener("click", () => closeModal(highlightModal));
})();
