/* ==========================================================
   HISTORIAS FELICES Y GUÍA RÁPIDA DE LA DUEÑA
   · Sección pública "Historias felices": los peluditos marcados
     como "Adoptado" en el panel y los hitos de adopción del albergue.
   · Pestaña del panel "📘 Guía rápida": los pasos para manejar la
     web sola y una calculadora de los indicadores del mes.
   ========================================================== */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const fotos = (carpeta, n) => Array.from({ length: n }, (_, i) => `fotos/eventos/${carpeta}/${i + 1}.jpg`);
  const HITOS = [
    { fecha: "29 oct", tipo: "aliado", etiqueta: "🧘 Evento con aliado", titulo: "Puppy Yoga + adopción", lugar: "San Isidro · evento conjunto en el que fuimos colaboradores",
      datos: ["5 perritos adoptados"], texto: "Llevamos perritos del albergue a una sesión de Puppy Yoga organizada por un aliado. Cinco encontraron familia ese mismo día.", fotos: [] },
    { fecha: "10 nov", tipo: "visita", etiqueta: "🙋 Visita de voluntarios", titulo: "Primera jornada de voluntariado", lugar: "Albergue · San Martín de Porres",
      datos: ["8 voluntarios", "Fotos para las fichas"], texto: "Limpiamos, bañamos y fotografiamos a los perritos y gatitos para que tengan su ficha en esta página.", fotos: fotos("10-11", 8) },
    { fecha: "18 nov", tipo: "visita", etiqueta: "🙋 Visita de voluntarios", titulo: "Visita de apoyo al albergue", lugar: "Albergue · San Martín de Porres",
      datos: ["11 voluntarios", "1 gatita adoptada", "Donaciones"], texto: "Once personas ayudaron con la limpieza y el cuidado, trajeron donaciones y una voluntaria adoptó a una gatita.", fotos: fotos("18-11", 8) },
    { fecha: "22 nov", tipo: "adopcion", etiqueta: "🏡 Evento de adopción", titulo: "Evento de adopción en San Borja", lugar: "Parque del Pentagonito · San Borja",
      datos: ["12 perritos", "22 voluntarios", "3 cachorros adoptados"], texto: "Desde las 7:30 preparamos a los perritos en el albergue y los llevamos al parque en dos grupos. Tres cachorros encontraron familia.", fotos: fotos("22-11", 8) },
  ];
  const galeria = (h) => h.fotos.length ? `<div class="hito-fotos" role="list">${h.fotos.map((f, i) =>
    `<button type="button" class="hito-foto" role="listitem" data-foto="${esc(f)}" data-alt="${esc(h.titulo + " · foto " + (i + 1))}"><img src="${esc(f)}" alt="${esc(h.titulo + " · foto " + (i + 1))}" loading="lazy"></button>`).join("")}</div>` : "";

  function renderPublico() {
    const root = $("#historiasRoot"); if (!root || !window.HT) return;
    const D = window.HT.datos();
    const adoptados = (D.perritos || []).filter((d) => d.estado === "adoptado");
    const evento = (h) => `<li><span class="hito-fecha">${esc(h.fecha)}</span><div>
        <span class="evento-tipo ${esc(h.tipo)}">${esc(h.etiqueta)}</span>
        <strong>${esc(h.titulo)}</strong><p class="evento-lugar">${esc(h.lugar)}</p>
        <ul class="evento-datos">${h.datos.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p>${esc(h.texto)}</p>${galeria(h)}</div></li>`;
    root.innerHTML = `
      <ol class="hitos">${HITOS.slice().reverse().map(evento).join("")}
        <li class="evento-proximo"><span class="hito-fecha">Próximo</span><div><span class="evento-tipo visita">🙋 Visita de voluntarios</span>
          <strong>Jornada mensual en el albergue</strong><p class="evento-lugar">Albergue · San Martín de Porres · fecha por confirmar</p>
          <p>¿Quieres ayudar? Inscríbete y te avisamos por WhatsApp cuando se confirme la fecha.</p>
          <a class="btn btn-soft btn-sm" href="#voluntariado">Inscribirme como voluntario</a></div></li></ol>
      ${adoptados.length ? `<h3 class="historias-sub">Ya están en casa</h3><div class="featured-row">${adoptados.map((d) => window.HT.tarjeta(d)).join("")}</div>` : ""}
      <p class="historias-cierre">¿Adoptaste en Happy Tails? Mándanos una foto de tu peludito en su nuevo hogar por WhatsApp y la sumamos a esta sección.</p>`;
  }

  function vista() {
    const D = window.HT ? window.HT.datos() : { perritos: [] };
    const total = D.perritos.length, adop = D.perritos.filter((d) => d.estado === "adoptado").length;
    const conFoto = D.perritos.filter((d) => d.estado !== "adoptado" && d.fotos && d.fotos.length).length;
    const enAlbergue = D.perritos.filter((d) => d.estado !== "adoptado").length;
    const pasos = [
      ["🐶", "Publicar un peludito nuevo", "Toma 2 o 3 fotos con buena luz, entra a “Nuevo peludito”, completa nombre, edad y vacunas, y pulsa Publicar.", "registrar"],
      ["💛", "Marcar una adopción", "En “Perritos”, busca al peludito y cambia su estado a “Adoptado”. Aparecerá solo en Historias felices.", "perritos"],
      ["📸", "Contar un evento o una visita", "En “Publicar”, sube una foto y una frase. Sale en el módulo Eventos y visitas (Novedades).", "publicar"],
      ["🙋", "Convocar una jornada", "En “Voluntariado”, agenda la fecha y comparte el enlace en el grupo de WhatsApp.", "voluntariado"],
    ];
    return `<div style="display:grid;gap:16px">
      <div class="panel guia"><h3>Guía rápida: manejar la página en 4 pasos</h3>
        <p style="color:var(--muted)">Cada paso toma menos de 5 minutos y se puede hacer desde el celular.</p>
        <ol class="guia-pasos">${pasos.map(([ic, t, d, tab]) => `<li><span class="guia-ic" aria-hidden="true">${ic}</span><div><strong>${esc(t)}</strong><p>${esc(d)}</p>
          <button class="btn btn-soft btn-sm" data-guia-tab="${tab}">Ir a “${esc(t)}”</button></div></li>`).join("")}</ol>
        <p class="hint">Recomendación: revisa las fichas cada 2 semanas y marca las adopciones el mismo día.</p></div>
      <div class="panel guia"><h3>Indicadores del mes</h3>
        <p style="color:var(--muted)">Los mismos indicadores que usó el proyecto. Completa los números del mes y la página calcula si se cumple la meta.</p>
        <div class="grid-3">
          <div class="field"><label>Adopciones del mes<input type="number" min="0" id="gAdop" value=""></label></div>
          <div class="field"><label>Animales en el albergue<input type="number" min="1" id="gTot" value="${enAlbergue || ""}"></label></div>
          <div class="field"><label>Voluntarios en la última jornada<input type="number" min="0" id="gVol" value=""></label></div>
        </div>
        <div class="guia-kpis" id="gKpis"></div>
        <p class="hint">En la página hoy: ${total} peluditos registrados, ${adop} marcados como adoptados y ${conFoto} de ${enAlbergue} en el albergue con foto en su ficha.</p></div></div>`;
  }

  function kpi(etq, val, meta, ok) {
    return `<div class="guia-kpi ${ok === null ? "" : ok ? "ok" : "bajo"}"><span>${esc(etq)}</span><strong>${esc(val)}</strong><small>${esc(meta)}</small></div>`;
  }
  function calcular() {
    const box = $("#gKpis"); if (!box) return;
    const a = parseFloat($("#gAdop").value), t = parseFloat($("#gTot").value), v = parseFloat($("#gVol").value);
    const rot = isFinite(a) && isFinite(t) && t > 0 ? (a / t) * 100 : null;
    box.innerHTML = kpi("Rotación de adopciones", rot === null ? "—" : rot.toFixed(1) + " %", "Meta: 10 % o más al mes", rot === null ? null : rot >= 10)
      + kpi("Voluntarios por jornada", isFinite(v) ? String(v) : "—", "Meta: 15 o más", isFinite(v) ? v >= 15 : null);
  }

  document.addEventListener("input", (e) => { if (e.target && /^g(Adop|Tot|Vol)$/.test(e.target.id)) calcular(); });
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-guia-tab]"); if (b && window.HT) window.HT.irATab(b.dataset.guiaTab); });
  const obs = new MutationObserver(() => { if ($("#gKpis") && !$("#gKpis").dataset.ok) { $("#gKpis").dataset.ok = "1"; calcular(); } });
  obs.observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".hito-foto"); if (!b) return;
    let dlg = $("#hitoVisor");
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.id = "hitoVisor"; dlg.className = "hito-visor";
      dlg.innerHTML = `<img alt=""><button type="button" class="btn btn-soft btn-sm" data-cerrar>Cerrar</button>`;
      dlg.addEventListener("click", (ev) => { if (ev.target === dlg || ev.target.closest("[data-cerrar]")) dlg.close(); });
      document.body.appendChild(dlg);
    }
    const img = dlg.querySelector("img"); img.src = b.dataset.foto; img.alt = b.dataset.alt;
    if (dlg.showModal) dlg.showModal(); else window.open(b.dataset.foto, "_blank");
  });
  document.addEventListener("ht:datos", renderPublico);
  window.HT_GUIA = { vista, renderPublico };
})();
