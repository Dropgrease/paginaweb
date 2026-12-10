/* DROPGREASE · LÓGICA DE LA TIENDA (catálogo, modal, carrito, WhatsApp) */
/* ===== UTILIDADES ===== */
const $ = s => document.querySelector(s);
const cop = n => "$" + n.toLocaleString("es-CO");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Imagen provisional (se usa cuando el archivo local no existe)
function ph(t){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#111"/><path d="M0 500L400 0" stroke="#e10600" stroke-width="3"/><text x="200" y="240" fill="#fff" font-family="Impact,sans-serif" font-size="30" text-anchor="middle">${esc(t)}</text><text x="200" y="275" fill="#e10600" font-family="Arial" font-size="14" text-anchor="middle">REEMPLAZAR FOTO</text></svg>`;
 return "data:image/svg+xml;utf8,"+encodeURIComponent(svg);
}
function img(src,t,alt){return `<img src="${esc(src)}" alt="${esc(alt||t)}" loading="lazy" onerror="this.onerror=null;this.src=ph(this.dataset.t)" data-t="${esc(t)}">`}
function cargarImgsEstaticas(){document.querySelectorAll("img[data-src]").forEach(i=>{i.dataset.t=i.dataset.ph;i.onerror=()=>{i.onerror=null;i.src=ph(i.dataset.ph)};i.src=i.dataset.src})}
function aviso(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(aviso.t);aviso.t=setTimeout(()=>e.classList.remove("on"),2200)}

/* ===== CATÁLOGO ===== */
let catActiva="todos";
function pintarCats(){
 $("#cats").innerHTML=CATEGORIAS.map(([k,n])=>`<button class="cat ${k===catActiva?"on":""}" data-k="${k}">${n}</button>`).join("");
}
function pintarGrid(){
 const q=$("#buscar").value.trim().toLowerCase(), o=$("#orden").value;
 let l=PRODUCTOS.filter(p=>(catActiva==="todos"||p.cat===catActiva)&&p.nombre.toLowerCase().includes(q));
 if(o==="asc")l.sort((a,b)=>a.precio-b.precio); if(o==="desc")l.sort((a,b)=>b.precio-a.precio);
 $("#grid").innerHTML=l.length?l.map(p=>`
  <article class="card">
   <div class="img" data-ver="${p.id}">${img(p.imgs[0],p.nombre)}${p.tag?`<span class="tag ${p.tag}">${p.tag}</span>`:""}</div>
   <div class="info"><h3>${esc(p.nombre)}</h3><div class="precio">${cop(p.precio)}</div>
    <div class="bt"><button data-ver="${p.id}">Ver detalles</button><button class="add" data-rapido="${p.id}">Añadir</button></div></div>
  </article>`).join(""):`<p class="vacio">No encontramos buzos con esa búsqueda. Prueba otra palabra o categoría.</p>`;
}
$("#cats").addEventListener("click",e=>{const b=e.target.closest(".cat");if(!b)return;catActiva=b.dataset.k;pintarCats();pintarGrid()});
$("#buscar").addEventListener("input",pintarGrid);
$("#orden").addEventListener("change",pintarGrid);
$("#grid").addEventListener("click",e=>{
 const v=e.target.closest("[data-ver]"),r=e.target.closest("[data-rapido]");
 if(v)abrirModal(+v.dataset.ver);
 if(r)abrirModal(+r.dataset.rapido); // pide talla y color antes de añadir
});
$("#btnBuscar").addEventListener("click",()=>{$("#catalogo").scrollIntoView();setTimeout(()=>$("#buscar").focus(),500)});

/* ===== MODAL ===== */
let sel={};
function abrirModal(id){
 const p=PRODUCTOS.find(x=>x.id===id);
 sel={p,talla:null,color:p.colores[0].n,cant:1};
 $("#caja").innerHTML=`
  <button class="cerrar" aria-label="Cerrar" id="xm">×</button>
  <div class="gal"><div class="gr" id="gr">${img(p.imgs[0],p.nombre)}</div>
   <div class="mini">${p.imgs.map((s,i)=>`<button class="${i?"":"on"}" data-i="${i}" aria-label="Foto ${i+1}">${img(s,p.nombre)}</button>`).join("")}</div></div>
  <div class="det"><h2>${esc(p.nombre)}</h2><div class="precio" style="font-size:1.5rem">${cop(p.precio)}</div><p>${esc(p.desc)}</p>
   <div><div class="lb">Color</div><div class="opc" id="oc">${p.colores.map((c,i)=>`<button class="color ${i?"":"on"}" data-c="${esc(c.n)}"><i style="background:${c.h}"></i>${esc(c.n)}</button>`).join("")}</div></div>
   <div><div class="lb">Talla</div><div class="opc" id="ot">${TALLAS.map(t=>`<button class="talla" data-t="${t}">${t}</button>`).join("")}</div></div>
   <div><div class="lb">Cantidad</div><div class="cant"><button id="m-">−</button><span id="mc">1</span><button id="m+">+</button></div></div>
   <div class="aviso" id="av"></div>
   <button class="btn" id="addm">Añadir al carrito</button></div>`;
 $("#modal").classList.add("on");$("#fondo").classList.add("on");$("#modal").setAttribute("aria-hidden","false");
}
function cerrarModal(){$("#modal").classList.remove("on");if(!$("#carrito").classList.contains("on"))$("#fondo").classList.remove("on");$("#modal").setAttribute("aria-hidden","true")}
$("#modal").addEventListener("click",e=>{
 const t=e.target;
 if(t.id==="modal"||t.id==="xm")return cerrarModal();
 const mi=t.closest(".mini button");
 if(mi){document.querySelectorAll(".mini button").forEach(b=>b.classList.toggle("on",b===mi));$("#gr").innerHTML=img(sel.p.imgs[+mi.dataset.i],sel.p.nombre)}
 const c=t.closest(".color");if(c){sel.color=c.dataset.c;document.querySelectorAll(".color").forEach(b=>b.classList.toggle("on",b===c))}
 const ta=t.closest(".talla");if(ta){sel.talla=ta.dataset.t;document.querySelectorAll(".talla").forEach(b=>b.classList.toggle("on",b===ta));$("#av").textContent=""}
 if(t.id==="m-"&&sel.cant>1)$("#mc").textContent=--sel.cant;
 if(t.id==="m+"&&sel.cant<20)$("#mc").textContent=++sel.cant;
 if(t.id==="addm"){
  if(!sel.talla){$("#av").textContent="Elige una talla para continuar.";return}
  agregar(sel.p.id,sel.talla,sel.color,sel.cant);cerrarModal();abrirCarrito();
 }
});

/* ===== CARRITO ===== */
let carrito=[]; // {id,talla,color,cant}
function agregar(id,talla,color,cant){
 const e=carrito.find(i=>i.id===id&&i.talla===talla&&i.color===color);
 e?e.cant+=cant:carrito.push({id,talla,color,cant});
 pintarCarrito();aviso("Añadido al carrito");
}
function pintarCarrito(){
 let tot=0,n=0;
 $("#items").innerHTML=carrito.length?carrito.map((i,k)=>{
  const p=PRODUCTOS.find(x=>x.id===i.id),sub=p.precio*i.cant;tot+=sub;n+=i.cant;
  return `<div class="it">${img(p.imgs[0],p.nombre)}
   <div><h4>${esc(p.nombre)}</h4><small>Talla ${i.talla} · ${esc(i.color)}</small><small>${cop(p.precio)} c/u</small>
    <div class="cant"><button data-k="${k}" data-d="-1" aria-label="Menos">−</button><span>${i.cant}</span><button data-k="${k}" data-d="1" aria-label="Más">+</button></div></div>
   <div class="der"><strong>${cop(sub)}</strong><button class="quitar" data-k="${k}" data-d="x">Eliminar</button></div></div>`}).join("")
  :`<p class="vacio">Tu carrito está vacío. Elige un buzo del catálogo.</p>`;
 $("#total").textContent=cop(tot);$("#contador").textContent=n;$("#pedir").disabled=!carrito.length;
}
$("#items").addEventListener("click",e=>{
 const b=e.target.closest("[data-k]");if(!b)return;const k=+b.dataset.k,d=b.dataset.d;
 if(d==="x")carrito.splice(k,1);else{carrito[k].cant+=+d;if(carrito[k].cant<1)carrito.splice(k,1)}
 pintarCarrito();
});
function abrirCarrito(){$("#carrito").classList.add("on");$("#fondo").classList.add("on")}
function cerrarCarrito(){$("#carrito").classList.remove("on");$("#fondo").classList.remove("on")}
$("#btnCarrito").addEventListener("click",abrirCarrito);
$("#cerrarCarrito").addEventListener("click",cerrarCarrito);
$("#fondo").addEventListener("click",()=>{cerrarCarrito();cerrarModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){cerrarCarrito();cerrarModal()}});

/* ===== PEDIDO POR WHATSAPP ===== */
$("#pedir").addEventListener("click",()=>{
 let t=0,m="Hola DROPGREASE, quiero hacer este pedido:\n\n";
 carrito.forEach((i,k)=>{const p=PRODUCTOS.find(x=>x.id===i.id);t+=p.precio*i.cant;
  m+=`${k+1}. ${p.nombre}\n   Talla: ${i.talla} | Color: ${i.color} | Cantidad: ${i.cant}\n   Precio unidad: ${cop(p.precio)}\n`});
 m+=`\nTOTAL: ${cop(t)}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`,"_blank");
});

/* ===== MENÚ MÓVIL ===== */
$("#burger").addEventListener("click",()=>$("#nav").classList.toggle("abierto"));
$("#nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#nav").classList.remove("abierto")});

/* ===== ANIMACIONES AL DESPLAZAR ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rev").forEach(el=>io.observe(el));

/* ===== INICIO ===== */
$("#marq").innerHTML=("LA PASIÓN NO SE NEGOCIA ✦ DROPGREASE ✦ CIUDAD BONITA ✦ STREETWEAR ✦ ").repeat(8);
$("#linkIG").href=INSTAGRAM;$("#linkWA").href="https://wa.me/"+WHATSAPP;$("#linkMail").href="mailto:"+EMAIL;
$("#anio").textContent=new Date().getFullYear();
document.querySelectorAll(".logoimg").forEach(i=>i.src=LOGO);
cargarImgsEstaticas();pintarCats();pintarGrid();pintarCarrito();
