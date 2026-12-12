/* ============================================================
  ZONA DEL ADMINISTRADOR: aquí se cambia el contenido de la web
   ============================================================ */

// ===== FOTOS =====
// 1) Crea una carpeta "fotos" junto a index.html.
// 2) Dentro, una carpeta por cada celebración, con este nombre: AÑO-celebración
//    Ejemplo: fotos/2027-dia-del-trabajador/
// 3) Copia las fotos ahí y escribe sus nombres en la lista de abajo.
// Nombres de celebración: dia-del-trabajador, 28-de-julio, halloween,
//                         dia-del-minero, navidad, ano-nuevo
// La galería usa la carpeta fotos/galeria/

// Ejemplo: "2027-dia-del-trabajador": ["foto1.jpg", "foto2.jpg"],
const FOTOS = {
  "2027-dia-del-trabajador": ["foto1.jpg", "foto2.jpg", "foto3.jpg"],
  "2027-halloween": ["foto1.jpg"],
  galeria: ["planta1.jpg", "planta2.jpg"],
};

// ===== OFERTAS LABORALES =====
// Copia un bloque { ... }, cambia los datos y sepáralo con coma.
// Para mostrar el afiche: guarda la imagen en fotos/ofertas/ y escribe img: "fotos/ofertas/nombre.jpg"
const JOBS = [
  {
    t: "Auxiliar de liquidaciones",
    a: "Administración",
    k: "Tiempo completo",
    d: "",
    h: "Lunes a viernes, de 8 am a 6 pm",
    l: "Andahuaylas",
    b: [
      "Ingreso a planilla desde el primer día",
      "Beneficios de ley (CTS, gratificaciones, EsSalud, asignación familiar)",
      "Se brinda almuerzo",
    ],
    r: [
      "Técnico completo o en el último semestre de Contabilidad",
      "Mínimo 6 meses de experiencia en Facturación",
    ],
    f: [
      "Actualizar la base de datos del pesaje",
      "Revisar y archivar tickets de pesaje",
      "Verificar guías de remisión",
      "Atender clientes por WhatsApp y llamadas",
      "Elaborar liquidaciones",
      "Verificar y enviar los comprobantes",
      "Clasificar y archivar",
    ],
    c: "999888777",
    img: "",
  },
  {
    t: "Operador de planta concentradora",
    a: "Planta",
    k: "Tiempo completo",
    d: "30 de enero",
    h: "",
    l: "Andahuaylas",
    b: [],
    r: ["Experiencia en molienda o flotación", "Cumplir las normas de seguridad"],
    f: [],
    c: "rrhh@ejemplo.com",
    img: "",
  },
  // >>> Pega aquí tu oferta de FLOTADOR <<<
];

// ===== CELEBRACIONES =====
// [nombre, fecha, nombre de carpeta]
const YEARS = [2027, 2028, 2029];
const CEL = [
  ["Día del Trabajador", "1 de mayo", "dia-del-trabajador"],
  ["28 de julio", "Fiestas Patrias,", "28-de-julio"],
  ["Halloween", "31 de octubre", "halloween"],
  ["Día del Minero", "", "dia-del-minero"],
  ["Navidad", "25 de diciembre", "navidad"],
  ["Año Nuevo", "1 de enero", "ano-nuevo"],
];

/* ============================================================
   CÓDIGO DE LA PÁGINA (no hace falta tocarlo)
   ============================================================ */

// ===== Menú móvil =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.onclick = () => {
  const abierto = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", abierto);
};
menu.querySelectorAll("a").forEach((a) => {
  a.onclick = () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  };
});

// ===== Foto ampliada =====
const lb = document.getElementById("lb");
const lbi = lb.querySelector("img");
lb.onclick = () => lb.classList.remove("on");
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lb.classList.remove("on");
});
function ampliar(src) {
  lbi.src = src;
  lb.classList.add("on");
}

// ===== Celebraciones por año =====
const yt = document.getElementById("years");
const cb = document.getElementById("celeb");
YEARS.forEach((y, i) => {
  const t = document.createElement("button");
  t.className = "tab";
  t.role = "tab";
  t.textContent = y;
  t.setAttribute("aria-selected", i === 0);
  yt.appendChild(t);

  const p = document.createElement("div");
  p.className = "panel cgrid";
  p.id = "y" + y;
  p.hidden = i !== 0;
  p.innerHTML = CEL.map((c) => {
    const fecha = c[1] && c[1].endsWith(",") ? c[1] + " " + y : c[1] ? c[1] + " de " + y : y;
    return `<div class="cel"><h3>${c[0]}<small>${fecha}</small></h3><div class="photos" data-key="${y}-${c[2]}"></div></div>`;
  }).join("");
  cb.appendChild(p);

  t.onclick = () => {
    yt.querySelectorAll(".tab").forEach((x) => x.setAttribute("aria-selected", x === t));
    cb.querySelectorAll(".panel").forEach((x) => (x.hidden = x.id !== "y" + y));
  };
});

// ===== Cargar fotos desde las carpetas =====
document.querySelectorAll(".photos[data-key]").forEach((box) => {
  const key = box.dataset.key;
  (FOTOS[key] || []).forEach((nombre) => {
    const src = "fotos/" + key + "/" + nombre;
    const d = document.createElement("div");
    d.className = "ph";
    const im = document.createElement("img");
    im.src = src;
    im.alt = "Foto de " + key;
    im.loading = "lazy";
    im.onclick = () => ampliar(src);
    d.appendChild(im);
    box.appendChild(d);
  });
});

// ===== Ofertas laborales =====
const jobsBox = document.getElementById("jobs");

function jobLink(c) {
  c = c.trim();
  if (c.includes("@")) return "mailto:" + c + "?subject=Postulación";
  const n = c.replace(/\D/g, "");
  return "https://wa.me/" + (n.length === 9 ? "51" + n : n);
}

function addJob(j) {
  const d = document.createElement("article");
  d.className = "job";

  if (j.img) {
    const im = document.createElement("img");
    im.className = "flyer";
    im.src = j.img;
    im.alt = "Afiche de la convocatoria";
    im.onclick = () => ampliar(j.img);
    d.append(im);
  }

  const h = document.createElement("h3");
  h.textContent = j.t;
  const m = document.createElement("div");
  m.className = "meta";
  m.textContent = [j.a, j.k, j.d ? "Hasta el " + j.d : ""].filter(Boolean).join(", ");
  d.append(h, m);

  [["Horario", j.h], ["Lugar", j.l]].forEach(([k, v]) => {
    if (v) {
      const p = document.createElement("div");
      p.className = "info";
      const s = document.createElement("b");
      s.textContent = k + ": ";
      p.append(s, v);
      d.append(p);
    }
  });

  [["Beneficios", j.b], ["Requisitos", j.r], ["Funciones", j.f]].forEach(([k, arr]) => {
    if (!arr || !arr.length) return;
    const t = document.createElement("h4");
    t.textContent = k;
    const ul = document.createElement("ul");
    arr.forEach((x) => {
      const li = document.createElement("li");
      li.textContent = x;
      ul.append(li);
    });
    d.append(t, ul);
  });

  const b = document.createElement("a");
  b.className = "btn";
  b.href = jobLink(j.c);
  b.target = "_blank";
  b.rel = "noopener";
  b.textContent = (j.c.includes("@") ? "Enviar CV a " : "Enviar CV por WhatsApp al ") + j.c;
  d.append(b);

  jobsBox.appendChild(d);
}
JOBS.forEach(addJob);