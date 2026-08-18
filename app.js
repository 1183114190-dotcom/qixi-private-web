(function () {
  const data = window.QIXI_DATA;
  const openedCards = new Set();
  let moonTaps = 0;
  let moonTimer = null;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function initOpening() {
    $("#opening-title").textContent = data.opening.title;
    const linesWrap = $(".opening-lines");
    data.opening.lines.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      linesWrap.appendChild(p);
    });

    const openButton = $(".open-button");
    $("span", openButton).textContent = data.opening.button;

    const lines = $$("p", linesWrap);
    setTimeout(() => lines[0]?.classList.add("is-visible"), 820);
    setTimeout(() => lines[1]?.classList.add("is-visible"), 1780);
    setTimeout(() => lines[2]?.classList.add("is-visible"), 2740);
    setTimeout(() => openButton.classList.add("is-visible"), 3600);

    openButton.addEventListener("click", () => {
      $(".scene-cards").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function buildCards() {
    const cardsWrap = $("#cards");
    data.cards.forEach((card) => {
      const button = document.createElement("button");
      button.className = "note-card reveal";
      button.type = "button";
      button.setAttribute("aria-expanded", "false");
      button.dataset.cardId = String(card.id);

      const hasImage = Boolean(card.image);
      button.innerHTML = `
        <div class="card-top">
          <span class="card-index">${String(card.id).padStart(2, "0")}</span>
          <h3 class="card-title">${escapeHtml(card.title)}</h3>
        </div>
        <div class="card-body">
          <div class="card-body-inner">
            <img class="card-image${hasImage ? " has-image" : ""}" alt="" loading="lazy">
            <p class="card-date">${escapeHtml(card.date || "")}</p>
            <p class="card-text">${escapeHtml(card.text || "")}</p>
          </div>
        </div>
      `;

      const image = $(".card-image", button);
      if (hasImage) {
        image.src = card.image;
        image.alt = card.title ? `${card.title} 的照片` : "一张照片";
      } else {
        image.remove();
      }

      button.addEventListener("click", () => toggleCard(button, card.id));
      cardsWrap.appendChild(button);
    });
  }

  function toggleCard(cardEl, id) {
    const willOpen = !cardEl.classList.contains("is-open");
    cardEl.classList.toggle("is-open", willOpen);
    cardEl.setAttribute("aria-expanded", String(willOpen));

    if (willOpen) {
      openedCards.add(id);
      document.body.classList.add("card-open");
      window.setTimeout(() => {
        cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 80);
    } else if ($$(".note-card.is-open").length === 0) {
      document.body.classList.remove("card-open");
    }

    updateStars();
  }

  function updateStars() {
    const stars = Array.from(openedCards).sort((a, b) => a - b).join(" ");
    document.body.dataset.stars = stars;
    document.body.classList.toggle("all-open", openedCards.size >= data.cards.length);
  }

  function initMood() {
    $("#mood-title").textContent = data.mood.title;
    const optionsWrap = $("#mood-options");
    const message = $("#mood-message");

    data.mood.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option.label;
      button.dataset.key = option.key;
      button.addEventListener("click", () => {
        $$(".mood-options button").forEach((item) => item.classList.remove("is-selected"));
        button.classList.add("is-selected");
        const pool = data.mood.messages[option.key] || [];
        const text = pool[Math.floor(Math.random() * pool.length)] || "";
        message.classList.remove("is-visible");
        window.setTimeout(() => {
          message.textContent = text;
          message.classList.add("is-visible");
        }, 120);
      });
      optionsWrap.appendChild(button);
    });
  }

  function initEnding() {
    const lines = data.ending.lines;
    $(".ending-line-1").textContent = lines[0] || "";
    $(".ending-line-2").textContent = lines[1] || "";
    $(".ending-line-3").textContent = lines[2] || "";
    $(".ending-line-4").textContent = lines[3] || "";
  }

  function initMoon() {
    const moon = $(".moon");
    const egg = $(".egg");
    egg.textContent = data.easterEggText;

    moon.addEventListener("click", () => {
      moonTaps += 1;
      clearTimeout(moonTimer);
      moonTimer = setTimeout(() => {
        moonTaps = 0;
      }, 1800);

      if (moonTaps >= 5) {
        document.body.classList.add("egg-visible");
        moonTaps = 0;
        setTimeout(() => document.body.classList.remove("egg-visible"), 5200);
      }
    });
  }

  function initReveals() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });

    $$(".reveal").forEach((item) => revealObserver.observe(item));

    const endingObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          endingObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    endingObserver.observe($(".ending-copy"));
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initOpening();
    buildCards();
    initMood();
    initEnding();
    initMoon();
    initReveals();
  });
})();
