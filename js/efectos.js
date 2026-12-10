/* =====================================================
   DROPGREASE · EFECTOS WOW
   Se carga después de main.js. No toca la lógica de la
   tienda: solo la "envuelve" con animaciones.
   ===================================================== */
(function () {
  const fino = matchMedia("(pointer:fine)").matches;          // ¿hay mouse?
  const quieto = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const $$ = s => document.querySelectorAll(s);
  const hero = $(".hero");

  /* ----- 1. Pantalla de carga ----- */
  const pre = $("#pre");
  function quitarPre() {
    if (pre) { pre.classList.add("fuera"); setTimeout(() => pre.remove(), 700); }
    document.body.classList.add("listo");
  }
  addEventListener("load", () => setTimeout(quitarPre, 1300));
  setTimeout(quitarPre, 3500); // seguro por si algo tarda

  /* ----- 2. Barra de progreso + posición de scroll ----- */
  function alScroll() {
    const max = document.documentElement.scrollHeight - innerHeight || 1;
    $("#prog").style.transform = `scaleX(${scrollY / max})`;
    hero.style.setProperty("--sy", scrollY);
  }
  addEventListener("scroll", alScroll, { passive: true });

  /* ----- 3. Cursor personalizado ----- */
  if (fino) {
    document.body.classList.add("cc");
    const a = document.createElement("div"), b = document.createElement("div");
    a.id = "cur"; b.id = "cur2"; document.body.append(a, b);
    let x = 0, y = 0, bx = 0, by = 0;
    addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; a.style.transform = `translate(${x}px,${y}px)`; });
    (function mover() { bx += (x - bx) * .15; by += (y - by) * .15; b.style.transform = `translate(${bx}px,${by}px)`; requestAnimationFrame(mover); })();
    document.addEventListener("mouseover", e => b.classList.toggle("grande", !!e.target.closest("a,button,input,select,.card .img")));
    document.addEventListener("mousedown", () => b.classList.add("click"));
    document.addEventListener("mouseup", () => b.classList.remove("click"));
  }

  /* ----- 4. Paralaje del hero con el mouse ----- */
  if (fino && !quieto) hero.addEventListener("mousemove", e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
    hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });

  /* ----- 5. Tarjetas 3D ----- */
  const grid = $("#grid");
  if (fino && !quieto) {
    grid.addEventListener("mousemove", e => {
      const c = e.target.closest(".card"); if (!c) return;
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty("--ry", ((px - .5) * 14).toFixed(1) + "deg");
      c.style.setProperty("--rx", ((.5 - py) * 14).toFixed(1) + "deg");
      c.style.setProperty("--mx", px * 100 + "%"); c.style.setProperty("--my", py * 100 + "%");
    });
    grid.addEventListener("mouseout", e => {
      const c = e.target.closest(".card");
      if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
    });
  }
  // Entrada escalonada: cada vez que se redibuja el catálogo numeramos las tarjetas
  const numerar = () => $$("#grid .card").forEach((c, i) => c.style.setProperty("--i", i));
  new MutationObserver(numerar).observe(grid, { childList: true });
  numerar();

  /* ----- 6. Botones magnéticos ----- */
  if (fino && !quieto) {
    document.addEventListener("mousemove", e => {
      const b = e.target.closest(".btn"); if (!b || b.disabled) return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    document.addEventListener("mouseout", e => { const b = e.target.closest(".btn"); if (b) b.style.transform = ""; });
  }

  /* ----- 7. La foto vuela al carrito ----- */
  let boton = null;
  document.addEventListener("click", e => { boton = e.target.closest("#addm"); }, true);
  function bump() { const c = $("#contador"); c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
  function volar(id) {
    const o = boton && boton.getBoundingClientRect();
    if (!o || quieto) return bump();
    const p = PRODUCTOS.find(x => x.id === id), d = $("#btnCarrito").getBoundingClientRect();
    const el = document.createElement("div");
    el.className = "vuela"; el.style.backgroundImage = `url("${p.imgs[0]}")`;
    el.style.left = o.left + o.width / 2 - 30 + "px"; el.style.top = o.top + "px";
    document.body.append(el);
    requestAnimationFrame(() => {
      el.style.transform = `translate(${d.left + d.width / 2 - o.left - o.width / 2}px,${d.top - o.top}px) scale(.2) rotate(360deg)`;
      el.style.opacity = ".3";
    });
    setTimeout(() => { el.remove(); bump(); }, 780);
  }
  const agregarOriginal = agregar;
  agregar = function (id, talla, color, cant) { agregarOriginal(id, talla, color, cant); volar(id); };

  /* ----- 8. El carrito se guarda aunque recargues ----- */
  const pintarOriginal = pintarCarrito;
  pintarCarrito = function () { pintarOriginal(); try { localStorage.setItem("dg_carrito", JSON.stringify(carrito)); } catch (e) {} };
  try {
    const g = JSON.parse(localStorage.getItem("dg_carrito") || "[]");
    if (Array.isArray(g)) carrito = g.filter(i => PRODUCTOS.some(p => p.id === i.id));
  } catch (e) {}
  pintarCarrito();

  /* ----- 9. Menú: resalta la sección visible ----- */
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$("nav a").forEach(a => a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id));
  }), { threshold: .5 });
  ["inicio", "catalogo", "nosotros", "contacto"].forEach(id => io2.observe(document.getElementById(id)));
})();
