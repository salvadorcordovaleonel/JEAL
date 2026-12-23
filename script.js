/* ============================================================
  ZONA DEL ADMINISTRADOR: aquí se cambia el contenido de la web
   ============================================================ */

// ===== CONEXIÓN CON SUPABASE (cuentas de trabajadores y reclamos) =====
// Project URL y Publishable key: Supabase > botón "Connect" o Project Settings > API Keys.
// NUNCA pegues aquí la "Secret key" ni la "Direct connection string".
const SUPABASE_URL = "https://kxpnqmvbggtbpsfjnijj.supabase.co";
const SUPABASE_KEY = "sb_publishable_KdQku-Q1-Uvg4rUkY44cYw_Q9RWnktB";

// ===== FOTOS =====
// 1) Crea la carpeta "fotos" junto a index.html.
// 2) Dentro, una carpeta por celebración: AÑO-celebración. Ejemplo: fotos/2027-halloween
// 3) Copia las fotos ahí y escribe sus nombres en la lista de abajo.
// Celebraciones: dia-del-trabajador, 28-de-julio, halloween, dia-del-minero, navidad, ano-nuevo
// La galería usa la carpeta fotos/galeria/
const FOTOS = {
  // Ejemplo: "2027-dia-del-trabajador": ["foto1.jpg", "foto2.jpg"],
  galeria: [],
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
    c: "912253490",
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
    r: [
      "Experiencia en molienda o flotación",
      "Cumplir las normas de seguridad",
    ],
    f: [],
    c: "leoneldiegosc12@gmail.com",
    img: "",
  },
  // >>> Pega aquí tu oferta de FLOTADOR <<<
];

// ===== CELEBRACIONES =====
// [nombre, fecha, nombre de carpeta]
const YEARS = [2027, 2028, 2029, 2030];
const CEL = [
  ["Año Nuevo", "1 de enero", "ano-nuevo"],
  ["Día del Trabajador", "1 de mayo", "dia-del-trabajador"],
  ["28 de julio", "Fiestas Patrias,", "28-de-julio"],
  ["Halloween", "31 de octubre", "halloween"],
  ["Día del Minero", "5 de diciembre", "dia-del-minero"],
  ["Navidad", "25 de diciembre", "navidad"],
];

// ===== LIBRO DE RECLAMACIONES =====
const RECLAMOS = {
  areas: [
    "Comedor",
    "Cocina",
    "Servicios higiénicos",
    "Dormitorios",
    "Transporte",
    "Seguridad",
    "Otro",
  ],
};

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

// ===== Celebraciones por año (se desliza para cambiar de año) =====
const anios = document.getElementById("celeb");
const anioTxt = document.getElementById("anioActual");
const anioPrev = document.getElementById("anioPrev");
const anioNext = document.getElementById("anioNext");

YEARS.forEach((y) => {
  const p = document.createElement("div");
  p.className = "anio cgrid";
  p.innerHTML = CEL.map(([nombre, fecha, carpeta]) => {
    const texto =
      fecha && fecha.endsWith(",")
        ? fecha + " " + y
        : fecha
          ? fecha + " de " + y
          : y;
    return `<div class="cel"><h3>${nombre}<small>${texto}</small></h3><div class="photos" data-key="${y}-${carpeta}"></div></div>`;
  }).join("");
  anios.appendChild(p);
});

let anioIdx = 0;
function mostrarAnio(i) {
  anioIdx = Math.max(0, Math.min(YEARS.length - 1, i));
  anioTxt.textContent = YEARS[anioIdx];
  anioPrev.disabled = anioIdx === 0;
  anioNext.disabled = anioIdx === YEARS.length - 1;
}
function irAnio(i) {
  anios.scrollTo({ left: i * anios.clientWidth, behavior: "smooth" });
}
anioPrev.onclick = () => irAnio(anioIdx - 1);
anioNext.onclick = () => irAnio(anioIdx + 1);
anios.addEventListener("scroll", () =>
  mostrarAnio(Math.round(anios.scrollLeft / anios.clientWidth)),
);
mostrarAnio(0);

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
    im.onerror = () => d.remove();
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
  m.textContent = [j.a, j.k, j.d ? "Hasta el " + j.d : ""]
    .filter(Boolean)
    .join(", ");
  d.append(h, m);

  [
    ["Horario", j.h],
    ["Lugar", j.l],
  ].forEach(([k, v]) => {
    if (v) {
      const p = document.createElement("div");
      p.className = "info";
      const s = document.createElement("b");
      s.textContent = k + ": ";
      p.append(s, v);
      d.append(p);
    }
  });

  [
    ["Beneficios", j.b],
    ["Requisitos", j.r],
    ["Funciones", j.f],
  ].forEach(([k, arr]) => {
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
  b.textContent =
    (j.c.includes("@") ? "Enviar CV a " : "Enviar CV por WhatsApp al ") + j.c;
  d.append(b);

  jobsBox.appendChild(d);
}
JOBS.forEach(addJob);

// ===== Libro de reclamaciones (solo trabajadores con cuenta) =====
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const rcBloq = document.getElementById("rcBloqueado");
const rcOk = document.getElementById("rcFormulario");
const loginForm = document.getElementById("loginForm");
const loginMsg = document.getElementById("loginMsg");
const rcForm = document.getElementById("reclamoForm");
const rcEstado = document.getElementById("rcEstado");
const rcEnviar = document.getElementById("rcEnviar");

RECLAMOS.areas.forEach((a) => {
  const o = document.createElement("option");
  o.value = o.textContent = a;
  rcForm.elements.area.appendChild(o);
});

// Muestra el formulario solo si hay una sesión válida
function mostrar(sesion) {
  rcBloq.hidden = !!sesion;
  rcOk.hidden = !sesion;
  if (sesion)
    document.getElementById("rcUsuario").textContent = sesion.user.email;
}

async function revisarSesion() {
  const { data } = await db.auth.getSession();
  let sesion = data.session;
  if (sesion) {
    // Comprueba en el servidor que la cuenta todavía existe y está activa
    const { error } = await db.auth.getUser();
    if (error) {
      await db.auth.signOut();
      sesion = null;
    }
  }
  mostrar(sesion);
}
db.auth.onAuthStateChange((_evento, sesion) => mostrar(sesion));
revisarSesion();

// Iniciar sesión
loginForm.onsubmit = async (e) => {
  e.preventDefault();
  loginMsg.className = "aviso full";
  loginMsg.textContent = "Verificando...";
  const f = loginForm.elements;
  const { error } = await db.auth.signInWithPassword({
    email: f.email.value.trim(),
    password: f.password.value,
  });
  if (error) {
    loginMsg.className = "aviso full error";
    loginMsg.textContent =
      "Acceso no permitido. Esta sección es solo para trabajadores de JE-AL con una cuenta activa.";
  } else {
    loginForm.reset();
    loginMsg.textContent = "";
  }
};

// Cerrar sesión
document.getElementById("rcSalir").onclick = () => db.auth.signOut();

// Enviar el reclamo
rcForm.onsubmit = async (e) => {
  e.preventDefault();
  const f = rcForm.elements;
  rcEnviar.disabled = true;
  rcEstado.className = "aviso full";
  rcEstado.textContent = "Enviando...";

  const { data } = await db.auth.getSession();
  const sesion = data.session;
  if (!sesion) {
    rcEstado.className = "aviso full error";
    rcEstado.textContent = "Tu sesión terminó. Inicia sesión otra vez.";
    rcEnviar.disabled = false;
    return;
  }

  let ruta = null;
  const archivo = f.archivo.files[0];
  if (archivo) {
    if (archivo.size > 50 * 1024 * 1024) {
      rcEstado.className = "aviso full error";
      rcEstado.textContent =
        "El archivo pesa más de 50 MB. Usa uno más corto o más liviano.";
      rcEnviar.disabled = false;
      return;
    }
    const limpio = archivo.name.replace(/[^\w.\-]/g, "_");
    const { data: perfil } = await db
      .from("trabajadores")
      .select("codigo")
      .maybeSingle();
    if (!perfil) {
      rcEstado.className = "aviso full error";
      rcEstado.textContent =
        "Tu cuenta aún no tiene código de trabajador. Habla con el administrador.";
      rcEnviar.disabled = false;
      return;
    }
    const fecha = new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", "_")
      .replace(/:/g, "");
    ruta = perfil.codigo + "/" + fecha + "-" + limpio;
    const { error } = await db.storage.from("evidencias").upload(ruta, archivo);
    if (error) {
      rcEstado.className = "aviso full error";
      rcEstado.textContent =
        "No se pudo subir la foto o el video. Intenta de nuevo.";
      rcEnviar.disabled = false;
      return;
    }
  }

  const { error } = await db.from("reclamos").insert({
    nombre: f.nombre.value.trim() || null,
    area: f.area.value,
    motivo: f.motivo.value.trim(),
    archivo: ruta,
  });

  if (error) {
    rcEstado.className = "aviso full error";
    rcEstado.textContent =
      "No se pudo enviar el reclamo. Intenta de nuevo o habla con el administrador.";
  } else {
    rcForm.reset();
    rcEstado.className = "aviso full ok";
    rcEstado.textContent = "Reclamo enviado. Gracias por avisarnos.";
  }
  rcEnviar.disabled = false;
};
