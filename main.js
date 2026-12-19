/* =========================================================
   CONTENIDO EDITABLE
   Todo el texto de proyectos, experiencia, habilidades y
   contacto vive aquí. Cambia estos datos y el sitio (y la
   terminal) se actualizan solos.
   ========================================================= */
const DATA = {
  name: "Jorge",
  role: "Desarrollador Full Stack",
  location: "Chile",
  studies: "Estudiante de Ingeniería en Informática, INACAP (8.º semestre)",
  typed: [
    "Construyo software confiable.",
    "Diseño interfaces claras.",
    "Convierto ideas en productos.",
  ],
  projects: [
    {
      year: "2026",
      title: "Rutinas",
      badge: "📱 mobile-first",
      desc: "App web de entrenamiento: arma un plan semanal según tu objetivo, nivel, días y equipo, te guía paso a paso con temporizador, registra tus trotes con GPS y guarda tu progreso.",
      impact: "Se instala en el celular como app (PWA)",
      tags: ["JavaScript", "PWA", "Service Worker", "Geolocalización"],
      demo: "https://eolynecode.github.io/rutinas/",
      code: "https://github.com/eolynecode/rutinas",
    },
    {
      year: "2026",
      title: "Sistema de gestión hospitalaria",
      desc: "Plataforma para administrar pacientes, citas y fichas clínicas de un hospital regional.",
      impact: "Reemplazó planillas manuales por un flujo digital",
      tags: ["Python", "Django", "PostgreSQL"],
      url: "#",
    },
    {
      year: "2026",
      title: "Haneul Web",
      desc: "Sitio de estudio de diseño web con identidad propia y catálogo de proyectos en Markdown.",
      impact: "Agregar un proyecto nuevo toma minutos",
      tags: ["Astro", "CSS", "Markdown"],
      url: "#",
    },
  ],
  timeline: [
    { when: "2025 — hoy", what: "Desarrollador Full Stack", where: "Freelance" },
    { when: "2023 — 2025", what: "Tu cargo anterior", where: "Empresa o institución" },
    { when: "En curso · 8.º semestre", what: "Ingeniería en Informática", where: "INACAP" },
  ],
  skills: [
    { group: "frontend", items: "HTML, CSS, JavaScript, TypeScript, React, Astro" },
    { group: "backend", items: "Python, Django, Node.js, APIs REST" },
    { group: "datos", items: "PostgreSQL, SQLite, modelado de datos" },
    { group: "cloud", items: "AWS: EC2, S3, IAM, VPC, RDS (nivel fundamentos)" },
    { group: "herramientas", items: "Git, GitHub, Figma, Vercel" },
  ],
  certs: [
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services · AWS Academy",
      year: "2026",
      hours: "20 horas",
      image: "assets/aws-cloud-foundations.png",
      verify: "https://www.credly.com/go/F3VLp1YW",
      pdf: "assets/aws-cloud-foundations.pdf",
    },
  ],
  contact: [
    { label: "Email", value: "jorge.dominguez.aravena@protonmail.com", href: "mailto:jorge.dominguez.aravena@protonmail.com" },
    { label: "GitHub", value: "github.com/eolynecode", href: "https://github.com/eolynecode" },
    { label: "LinkedIn", value: "Jorge Domínguez Aravena", href: "https://www.linkedin.com/in/jorge-dominguez-aravena-35aa0a357" },
  ],
};

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- render de secciones ---------- */
$("#projects-grid").innerHTML = DATA.projects
  .map(
    (p, i) => `
  <article class="project reveal" style="transition-delay:${i * 80}ms">
    <div class="project-top">
      <span>${String(i + 1).padStart(2, "0")} · ${esc(p.year)}</span>
      ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : `<span class="arrow" aria-hidden="true">↗</span>`}
    </div>
    <h3><a class="project-link" href="${esc(p.demo || p.url || "#")}" ${p.demo ? 'target="_blank" rel="noopener"' : ""}>${esc(p.title)}</a></h3>
    <p>${esc(p.desc)}</p>
    <div class="impact">${esc(p.impact)}</div>
    <ul class="tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    ${p.demo || p.code ? `<div class="project-actions">
      ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Ver app ↗</a>` : ""}
      ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">Código en GitHub ↗</a>` : ""}
    </div>` : ""}
  </article>`
  )
  .join("");

$("#timeline").innerHTML = DATA.timeline
  .map((t) => `<li><div class="when">${esc(t.when)}</div><div class="what">${esc(t.what)}</div><div class="where">${esc(t.where)}</div></li>`)
  .join("");

$("#skills-grid").innerHTML = DATA.skills
  .map((s) => `<div class="skill-group"><h4>${esc(s.group)}</h4><p>${esc(s.items)}</p></div>`)
  .join("");

$("#certs-grid").innerHTML = DATA.certs
  .map(
    (c) => `<article class="cert">
      <img src="${esc(c.image)}" alt="Insignia ${esc(c.name)}" width="88" height="88" loading="lazy" />
      <div>
        <h4>${esc(c.name)}</h4>
        <p class="muted">${esc(c.issuer)}</p>
        <p class="cert-meta">${esc(c.year)} · ${esc(c.hours)}</p>
        <div class="cert-links">
          <a class="link" href="${esc(c.verify)}" target="_blank" rel="noopener">Verificar en Credly ↗</a>
          <a class="link" href="${esc(c.pdf)}" target="_blank" rel="noopener">Ver certificado (PDF)</a>
        </div>
      </div>
    </article>`
  )
  .join("");

$("#contact-links").innerHTML = DATA.contact
  .map(
    (c) => `<li><a href="${esc(c.href)}" ${c.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
      <span><small>${esc(c.label)}</small>${esc(c.value)}</span><span aria-hidden="true">↗</span></a></li>`
  )
  .join("");

$("#year").textContent = new Date().getFullYear();

/* ---------- efecto de escritura en el hero ---------- */
(function typer() {
  const el = $(".typed");
  if (reduceMotion) { el.textContent = DATA.typed[0]; return; }
  let w = 0, c = 0, deleting = false;
  function tick() {
    const word = DATA.typed[w];
    c += deleting ? -1 : 1;
    el.textContent = word.slice(0, c);
    let delay = deleting ? 35 : 70;
    if (!deleting && c === word.length) { deleting = true; delay = 2200; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % DATA.typed.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
})();

/* ---------- aparición al hacer scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- menú móvil ---------- */
const toggle = $(".nav-toggle"), nav = $("#nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { toggle.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); }
});

/* ---------- terminal interactiva ---------- */
const out = $("#term-output"), input = $("#term-input"), body = $("#term-body");
const history = [];
let hIndex = 0;

const COMMANDS = {
  help: () =>
    [
      "Comandos disponibles:",
      "  <b>whoami</b>     quién soy",
      "  <b>projects</b>   mis proyectos",
      "  <b>skills</b>     con qué trabajo",
      "  <b>experience</b> mi trayectoria",
      "  <b>certs</b>      mis certificaciones",
      "  <b>contact</b>    cómo hablar conmigo",
      "  <b>goto</b> &lt;sección&gt;  ir a proyectos | sobre-mi | contacto",
      "  <b>clear</b>      limpiar la pantalla",
    ].join("\n"),
  whoami: () => `<b>${esc(DATA.name)}</b> — ${esc(DATA.role)} · ${esc(DATA.location)}\n${esc(DATA.studies)}\n\nMe gusta entender el problema antes de escribir código\ny construir cosas simples que duren.`,
  projects: () =>
    DATA.projects.map((p, i) => `<b>[${i + 1}]</b> ${esc(p.title)}${p.badge ? ` <span>(${esc(p.badge)})</span>` : ""}\n    ${esc(p.desc)}\n    <span>${p.tags.map(esc).join(" · ")}</span>${p.demo ? `\n    <a href="${esc(p.demo)}" target="_blank" rel="noopener">abrir app</a>` : ""}${p.code ? ` · <a href="${esc(p.code)}" target="_blank" rel="noopener">código</a>` : ""}`).join("\n") +
    `\n\nEscribe <b>goto proyectos</b> para verlos en detalle.`,
  skills: () => DATA.skills.map((s) => `<b>${esc(s.group.padEnd(13))}</b>${esc(s.items)}`).join("\n"),
  experience: () => DATA.timeline.map((t) => `<b>${esc(t.when.padEnd(26))}</b>${esc(t.what)} @ ${esc(t.where)}`).join("\n"),
  contact: () => DATA.contact.map((c) => `<b>${esc(c.label.padEnd(10))}</b><a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(c.value)}</a>`).join("\n"),
  goto: (arg) => {
    const target = { proyectos: "#proyectos", projects: "#proyectos", "sobre-mi": "#sobre-mi", about: "#sobre-mi", contacto: "#contacto", contact: "#contacto" }[arg];
    if (!target) return { err: "uso: goto proyectos | sobre-mi | contacto" };
    setTimeout(() => $(target).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }), 250);
    return `Abriendo ${target.slice(1)}…`;
  },
  certs: () =>
    DATA.certs.map((c) => `<b>✔ ${esc(c.name)}</b>\n  ${esc(c.issuer)} · ${esc(c.year)} · ${esc(c.hours)}\n  <a href="${esc(c.verify)}" target="_blank" rel="noopener">verificar en Credly</a>`).join("\n"),
  ls: () => "proyectos/  certificaciones/  sobre-mi.md  contacto.txt  cv.pdf",
  sudo: () => ({ err: "Permiso denegado. Buen intento 😉" }),
  date: () => new Date().toLocaleString("es-CL"),
  echo: (arg, raw) => esc(raw),
  clear: () => { out.innerHTML = ""; return null; },
};
const ALIASES = { certificaciones: "certs", ayuda: "help", proyectos: "projects", habilidades: "skills", contacto: "contact", experiencia: "experience", cls: "clear" };

function print(cls, html) {
  const div = document.createElement("div");
  div.className = cls;
  div.innerHTML = html;
  out.appendChild(div);
}

function run(raw) {
  const line = raw.trim();
  print("cmd", `<span>$</span> ${esc(line)}`);
  if (!line) return;
  history.push(line); hIndex = history.length;
  const [name, ...rest] = line.split(/\s+/);
  const key = ALIASES[name.toLowerCase()] || name.toLowerCase();
  const fn = COMMANDS[key];
  if (!fn) { print("err", `comando no encontrado: ${esc(name)}. Escribe <b>help</b>.`); }
  else {
    const res = fn(rest[0]?.toLowerCase(), rest.join(" "));
    if (res && res.err) print("err", esc(res.err));
    else if (res) print("out", res);
  }
  body.scrollTop = body.scrollHeight;
}

$("#term-form").addEventListener("submit", (e) => { e.preventDefault(); run(input.value); input.value = ""; });
input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && hIndex > 0) { e.preventDefault(); input.value = history[--hIndex]; }
  else if (e.key === "ArrowDown") { e.preventDefault(); hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; }
  else if (e.key === "Tab") {
    e.preventDefault();
    const match = Object.keys(COMMANDS).find((k) => k.startsWith(input.value.toLowerCase()));
    if (match && input.value) input.value = match;
  }
});
body.addEventListener("click", () => { if (!window.getSelection().toString()) input.focus({ preventScroll: true }); });
document.querySelectorAll(".term-chips button").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));

print("out", `Bienvenido. Escribe <b>help</b> para empezar.`);

/* ---------- formulario de contacto (abre el correo) ---------- */
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const mail = DATA.contact.find((c) => c.href.startsWith("mailto:"));
  const subject = encodeURIComponent(`Contacto desde el portafolio — ${f.get("nombre")}`);
  const bodyTxt = encodeURIComponent(`${f.get("mensaje")}\n\n— ${f.get("nombre")} (${f.get("email")})`);
  window.location.href = `${mail.href}?subject=${subject}&body=${bodyTxt}`;
  $("#form-note").textContent = "Abriendo tu aplicación de correo…";
});
