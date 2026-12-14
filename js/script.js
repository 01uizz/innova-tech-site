(function(){
  "use strict";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobileMenu");
  function closeMenu(){
    mobileMenu.classList.remove("open");
    burger.setAttribute("aria-expanded","false");
    burger.setAttribute("aria-label","Abrir menu de navegação");
  }
  burger.addEventListener("click", function(){
    var open = mobileMenu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });
  mobileMenu.addEventListener("click", function(e){
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && mobileMenu.classList.contains("open")){ closeMenu(); burger.focus(); }
  });

  /* ---------- Animação ao rolar (fade/slide) ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var revealObs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function(el){ revealObs.observe(el); });
  }

  /* ---------- Parallax leve no hero ---------- */
  var heroVisual = document.getElementById("heroVisual");
  if (heroVisual && !reducedMotion) {
    var ticking = false;
    window.addEventListener("scroll", function(){
      if (ticking) return; ticking = true;
      requestAnimationFrame(function(){
        var y = window.scrollY || 0;
        if (y < 900) heroVisual.style.transform = "translateY(" + (y * 0.08) + "px)";
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Link ativo na navegação ---------- */
  /* Traz a aba ativa para o centro da faixa rolável (celular), sem rolar a página */
  function centerInStrip(link){
    var strip = link.parentElement;
    if (!strip || strip.scrollWidth <= strip.clientWidth) return;
    var stripRect = strip.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    var left = strip.scrollLeft + (linkRect.left - stripRect.left)
      - (strip.clientWidth - linkRect.width) / 2;
    strip.scrollTo({ left: Math.max(0, left), behavior: reducedMotion ? "auto" : "smooth" });
  }
  function trackActive(selector, ids){
    var links = Array.prototype.slice.call(document.querySelectorAll(selector));
    var map = {};
    links.forEach(function(a){ map[a.getAttribute("href").slice(1)] = a; });
    if (!("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function(a){ a.classList.remove("active"); a.removeAttribute("aria-current"); });
          map[en.target.id].classList.add("active");
          map[en.target.id].setAttribute("aria-current","true");
          centerInStrip(map[en.target.id]);
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    ids.forEach(function(id){ var el = document.getElementById(id); if (el) obs.observe(el); });
  }
  /* Abas do header: cada seção da página acende a aba correspondente */
  (function(){
    var tabs = {};
    document.querySelectorAll("nav.main a[href^='#']").forEach(function(a){
      tabs[a.getAttribute("href").slice(1)] = a;
    });
    var sectionToTab = {
      inicio:"inicio", produtos:"produtos", servicos:"servicos", suporte:"servicos",
      central:"central", contato:"contato",
      transparencia:"transparencia", identidade:"transparencia", crise:"transparencia",
      nota:"transparencia", pronunciamento:"pronunciamento",
recuperacao:"transparencia", coletiva:"transparencia", canal:"transparencia"
    };
    Object.keys(tabs).forEach(function(k){
      tabs[k].addEventListener("click", function(){ centerInStrip(tabs[k]); });
    });
    /* Link direto para uma seção: já abre com a aba correspondente acesa e visível */
    var initialTab = tabs[sectionToTab[(location.hash || "").slice(1)]];
    if (initialTab) {
      Object.keys(tabs).forEach(function(k){
        tabs[k].classList.remove("active"); tabs[k].removeAttribute("aria-current");
      });
      initialTab.classList.add("active"); initialTab.setAttribute("aria-current","true");
      centerInStrip(initialTab);
    }
    if (!("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        var tab = en.isIntersecting && tabs[sectionToTab[en.target.id]];
        if (tab) {
          Object.keys(tabs).forEach(function(k){
            tabs[k].classList.remove("active"); tabs[k].removeAttribute("aria-current");
          });
          tab.classList.add("active"); tab.setAttribute("aria-current","true");
          centerInStrip(tab);
        }
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    Object.keys(sectionToTab).forEach(function(id){
      var el = document.getElementById(id); if (el) obs.observe(el);
    });
  })();

  /* ---------- Foto que não carregar vira fundo elegante, nunca espaço quebrado ---------- */
  document.querySelectorAll(".photo img").forEach(function(img){
    function markMissing(){ var f = img.closest(".photo"); if (f) f.classList.add("img-missing"); }
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });
  trackActive(".subnav a[href^='#']", ["identidade","crise","nota","pronunciamento","recuperacao","coletiva","canal"]);

  /* ---------- Abrir política legal a partir de links ---------- */
  document.querySelectorAll("[data-open-legal]").forEach(function(a){
    a.addEventListener("click", function(){
      var id = a.getAttribute("href").slice(1);
      var det = document.getElementById(id);
      if (det && det.tagName === "DETAILS") {
        det.open = true;
        setTimeout(function(){
          det.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
          var sum = det.querySelector("summary");
          if (sum) sum.focus({ preventScroll: true });
        }, 30);
      }
    });
  });
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === "DETAILS") target.open = true;
  }

  /* ---------- Banner de cookies (escolha guardada no navegador) ---------- */
  var banner = document.getElementById("cookieBanner");
  var CONSENT_KEY = "innova-cookie-consent";
  function readConsent(){
    try { return window.localStorage.getItem(CONSENT_KEY); } catch(e){ return null; }
  }
  function saveConsent(value){
    try { window.localStorage.setItem(CONSENT_KEY, value); } catch(e){}
    banner.classList.remove("show");
  }
  if (!readConsent()) banner.classList.add("show");
  document.getElementById("cookieAccept").addEventListener("click", function(){ saveConsent("accepted"); });
  document.getElementById("cookieRefuse").addEventListener("click", function(){ saveConsent("refused"); });
  document.getElementById("manageCookies").addEventListener("click", function(){
    banner.classList.add("show");
    document.getElementById("cookieAccept").focus();
  });

  /* ---------- Formulário de contato (sem coleta: abre o e-mail do visitante) ---------- */
  var form = document.getElementById("contactForm");
  var formMsg = document.getElementById("formMsg");
  form.addEventListener("submit", function(e){
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var nome = document.getElementById("f-nome").value.trim();
    var email = document.getElementById("f-email").value.trim();
    var assunto = document.getElementById("f-assunto").value;
    var mensagem = document.getElementById("f-mensagem").value.trim();
    var body = "Nome: " + nome + "\nE-mail: " + email + "\n\n" + mensagem;
    var mailLink = document.createElement("a");
    mailLink.href = "mailto:atendimento@innova-tech.exemplo"
      + "?subject=" + encodeURIComponent("[Site Innova Tech] " + assunto)
      + "&body=" + encodeURIComponent(body);
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);
    formMsg.textContent = "Seu aplicativo de e-mail foi aberto com a mensagem pronta. É só revisar e enviar.";
  });

  /* ---------- Copiar nota oficial ---------- */
  var copyBtn = document.getElementById("copyNota");
  var copyMsg = document.getElementById("copyMsg");
  copyBtn.addEventListener("click", function(){
    var text = document.getElementById("notaTexto").innerText.trim();
    function done(ok){
      copyMsg.textContent = ok
        ? "Nota copiada. É só colar onde precisar."
        : "Não foi possível copiar automaticamente — selecione o texto da nota e copie manualmente.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { done(document.execCommand("copy")); } catch(err){ done(false); }
      document.body.removeChild(ta);
    }
  });

  /* ---------- Teleprompter calibrado para ~3 minutos ---------- */
  var screen = document.getElementById("screen");
  var speech = document.getElementById("speech");
  var playBtn = document.getElementById("playBtn");
  var resetBtn = document.getElementById("resetBtn");
  var speed = document.getElementById("speed");
  var clock = document.getElementById("clock");
  var prog = document.getElementById("progBar");
  var TARGET_SECONDS = 172; /* rolagem completa em ~2min52s, acompanhando a fala de 3 min */
  var playing = false, startAt = 0, elapsedBefore = 0, raf = null, lastTs = null, pos = 0;

  function fmt(s){ var m = Math.floor(s/60), r = Math.floor(s%60); return m + ":" + (r < 10 ? "0" : "") + r; }
  function maxScroll(){ return Math.max(0, screen.scrollHeight - screen.clientHeight); }
  function pxPerSecond(){
    return (maxScroll() / TARGET_SECONDS) * (Number(speed.value) / 100);
  }
  function render(){
    var elapsed = elapsedBefore + (playing ? (performance.now() - startAt)/1000 : 0);
    clock.textContent = fmt(Math.min(elapsed, 599));
    clock.style.color = elapsed > 180 ? "#f0a35e" : "";
    var m = maxScroll();
    prog.style.width = (m ? Math.min(100, screen.scrollTop / m * 100) : 0) + "%";
  }
  function tick(ts){
    if (!playing) return;
    if (lastTs === null) lastTs = ts;
    var dt = (ts - lastTs) / 1000; lastTs = ts;
    pos += pxPerSecond() * dt;
    if (pos >= maxScroll()) { pos = maxScroll(); screen.scrollTop = pos; pause(); render(); return; }
    screen.scrollTop = pos;
    render();
    raf = requestAnimationFrame(tick);
  }
  function play(){
    if (pos >= maxScroll() - 1) { pos = 0; screen.scrollTop = 0; elapsedBefore = 0; }
    playing = true; startAt = performance.now(); lastTs = null;
    playBtn.textContent = "❚❚ Pausar leitura";
    raf = requestAnimationFrame(tick);
  }
  function pause(){
    if (playing) elapsedBefore += (performance.now() - startAt)/1000;
    playing = false;
    if (raf) cancelAnimationFrame(raf);
    playBtn.textContent = "▶ Continuar leitura";
    render();
  }
  playBtn.addEventListener("click", function(){ playing ? pause() : play(); });
  resetBtn.addEventListener("click", function(){
    pause(); pos = 0; screen.scrollTop = 0; elapsedBefore = 0;
    playBtn.textContent = "▶ Iniciar leitura"; render();
  });
  screen.addEventListener("scroll", function(){ if (!playing) { pos = screen.scrollTop; render(); } });
  var fontSize = 1.45;
  function setFont(d){
    fontSize = Math.min(2.1, Math.max(1.05, fontSize + d));
    speech.querySelectorAll("p:not(.cue)").forEach(function(p){ p.style.fontSize = fontSize + "rem"; });
    render();
  }
  document.getElementById("fontUp").addEventListener("click", function(){ setFont(0.12); });
  document.getElementById("fontDown").addEventListener("click", function(){ setFont(-0.12); });
  render();
})();
