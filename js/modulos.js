/* ==========================================================
   NAVEGACIÓN POR MÓDULOS
   · Menú lateral (☰ a la izquierda) con los módulos de la página.
   · Solo se muestra un módulo a la vez; los enlaces internos (#perritos,
     #formulario, #apadrina…) abren el módulo que contiene su destino.
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const NOMBRES = { inicio: "Inicio", adopta: "Adopta", cita: "Cita a ciegas", eventos: "Eventos y visitas", voluntariado: "Voluntariado", ayuda: "Apadrina y dona", nosotros: "Nosotros" };
  let actual = null;

  function modDe(el) { const s = el && el.closest("main [data-mod]"); return s ? s.dataset.mod : null; }
  function mostrar(mod) {
    if (!NOMBRES[mod]) mod = "inicio";
    if (mod === actual) return;
    actual = mod;
    $$("main section[data-mod]").forEach((s) => s.classList.toggle("mod-off", s.dataset.mod !== mod));
    $$("#nav a[data-mod]").forEach((a) => { const on = a.dataset.mod === mod; a.classList.toggle("mod-on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const t = $("#modActual"); if (t) t.textContent = mod === "inicio" ? "" : NOMBRES[mod];
  }
  function abrir(o) {
    const nav = $("#nav"), btn = $("#menuToggle"), fondo = $("#drawerFondo");
    nav.classList.toggle("open", o); btn.setAttribute("aria-expanded", String(o)); fondo.hidden = !o;
    document.body.classList.toggle("drawer-abierto", o);
    if (o) { const a = $("#nav a.mod-on") || $("#nav a"); a && a.focus({ preventScroll: true }); }
  }
  // Antes de desplazarse a un elemento de un módulo oculto, se abre ese módulo.
  const orig = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () { const m = modDe(this); if (m && m !== actual) mostrar(m); return orig.apply(this, arguments); };

  function irA(id, suave) {
    const el = id && document.getElementById(id);
    const m = modDe(el);
    if (!m) return false;
    mostrar(m);
    const sec = el.closest("main section[data-mod]");
    const primera = sec && $$(`main section[data-mod="${m}"]:not([hidden])`)[0] === sec && el === sec;
    if (primera) window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" });
    else orig.call(el, { behavior: suave ? "smooth" : "auto", block: "start" });
    return true;
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id) || !modDe(document.getElementById(id))) return;
    e.preventDefault();
    abrir(false);
    irA(id, true);
    history.replaceState(null, "", "#" + id);
  }, true);

  function init() {
    const btn = $("#menuToggle"); if (!btn) return;
    // Reemplaza el comportamiento anterior del botón (menú desplegable) por el panel lateral.
    btn.addEventListener("click", (e) => { e.stopImmediatePropagation(); abrir(!$("#nav").classList.contains("open")); }, true);
    $("#drawerCerrar").addEventListener("click", () => abrir(false));
    $("#drawerFondo").addEventListener("click", () => abrir(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#nav").classList.contains("open")) { abrir(false); btn.focus(); } });
    const h = location.hash.slice(1);
    if (!irA(h, false)) mostrar("inicio");
    window.addEventListener("hashchange", () => irA(location.hash.slice(1), true));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.HT_MODULOS = { mostrar, irA };
})();
