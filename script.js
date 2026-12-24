/* Agenda Cheia, Lucro Certo — página de vendas */

/* =====================================================================
   CONFIGURAÇÃO — troque só estas duas linhas quando tiver os links
   ===================================================================== */
// Link do checkout da Kiwify. Substitua SEU-CHECKOUT-AQUI pelo código real.
const CHECKOUT_URL = "https://pay.kiwify.com.br/tNOBUiH";

// Vídeo da página. Aceita link do YouTube (watch, youtu.be ou shorts),
// do Vimeo ou caminho de um arquivo .mp4 (ex.: "assets/video.mp4").
// Deixe vazio ("") para mostrar a prévia com a capa do kit.
const VIDEO_SRC = "./assets/video-apresentacao.mp4";
// Use true se o vídeo for vertical (9:16), como um Reels/Shorts.
const VIDEO_VERTICAL = true;
// Imagem mostrada antes do play (capa do player) e como poster do <video>.
const VIDEO_POSTER = "./assets/video-apresentacao-poster.webp";
/* ===================================================================== */

(function () {
  "use strict";

  // 1) Botões de compra: todos usam a mesma constante
  document.querySelectorAll("[data-checkout-link]").forEach(function (a) {
    a.setAttribute("href", CHECKOUT_URL);
    if (/^https?:\/\//.test(CHECKOUT_URL) && CHECKOUT_URL.indexOf("SEU-CHECKOUT-AQUI") === -1) {
      a.setAttribute("rel", "noopener");
    }
  });

  // 2) Vídeo
  var player = document.getElementById("video-pagina");
  var playBtn = document.getElementById("video-play");
  var poster = document.getElementById("video-poster");

  function youtubeId(url) {
    var m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    return m ? m[1] : null;
  }
  function vimeoId(url) {
    var m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return m ? m[1] : null;
  }

  // Formato do player já na carga da página (antes do play), para a capa não "pular" de 4:3 para 9:16.
  if (player && VIDEO_SRC && VIDEO_VERTICAL) player.classList.add("player--vertical");

  // Capa do player: quando há vídeo, usa um quadro do próprio vídeo (vertical) em vez da capa 4:3 do kit.
  if (player && VIDEO_SRC && VIDEO_POSTER && poster) {
    var posterImg = poster.querySelector("img");
    var posterSource = poster.querySelector("source");
    if (posterSource) posterSource.remove();
    if (posterImg) {
      posterImg.src = VIDEO_POSTER;
      posterImg.width = 720;
      posterImg.height = 1280;
      posterImg.alt = "Capa do vídeo de apresentação do kit Agenda Cheia, Lucro Certo";
    }
  }

  function loadVideo() {
    if (!player || !VIDEO_SRC) {
      if (poster) {
        var note = document.createElement("p");
        note.className = "player__notice";
        note.textContent = "O vídeo de apresentação estará disponível em breve. Enquanto isso, veja o kit logo abaixo.";
        poster.appendChild(note);
      }
      return;
    }
    if (VIDEO_VERTICAL) player.classList.add("player--vertical");
    var el;
    var yt = youtubeId(VIDEO_SRC);
    var vm = vimeoId(VIDEO_SRC);
    if (yt || vm) {
      el = document.createElement("iframe");
      el.src = yt
        ? "https://www.youtube-nocookie.com/embed/" + yt + "?autoplay=1&rel=0&playsinline=1"
        : "https://player.vimeo.com/video/" + vm + "?autoplay=1&playsinline=1";
      el.title = "Vídeo de apresentação do kit Agenda Cheia, Lucro Certo";
      el.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
      el.allowFullscreen = true;
    } else {
      el = document.createElement("video");
      el.src = VIDEO_SRC;
      el.controls = true;
      el.autoplay = true;
      el.playsInline = true;
      el.setAttribute("playsinline", "");
      el.setAttribute("webkit-playsinline", "");
      el.preload = "metadata";
      if (VIDEO_POSTER) el.poster = VIDEO_POSTER;
      el.setAttribute("aria-label", "Vídeo de apresentação do kit Agenda Cheia, Lucro Certo");
    }
    if (poster) poster.remove();
    player.appendChild(el);
  }

  if (playBtn) playBtn.addEventListener("click", loadVideo);

  // 3) Modais de Termos e Privacidade
  var lastFocus = null;
  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var close = modal.querySelector("[data-modal-close]");
    if (close) close.focus();
  }
  function closeModal(modal) {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-modal-open]").forEach(function (btn) {
    btn.addEventListener("click", function () { openModal(btn.getAttribute("data-modal-open")); });
  });
  document.querySelectorAll(".modal").forEach(function (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-modal-close]")) closeModal(modal);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal:not([hidden])").forEach(closeModal);
  });

  // 4) Ano do rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
