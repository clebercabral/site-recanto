// ====== CONFIGURAÇÃO: preencha com os dados reais ======
const CONFIG = {
  whatsapp: "5561994367014",                      // DDI+DDD+número, só dígitos
  instagram: "https://www.instagram.com/recantodossonhosdf",
  tiktok: "https://www.tiktok.com/@recantodossonhosdf",
  endereco: "Engenho das Lages, Distrito Federal",
  mapa: "https://maps.app.goo.gl/a8GBYv2FL3joqX3U7"
};
// =======================================================

// WhatsApp links
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(a.dataset.msg || "Olá!")}`;
  a.target = "_blank"; a.rel = "noopener";
});
document.getElementById("ig").href = CONFIG.instagram;
document.getElementById("tt").href = CONFIG.tiktok;
document.getElementById("addr").textContent = CONFIG.endereco;
document.getElementById("map").href = CONFIG.mapa;
document.getElementById("year").textContent = new Date().getFullYear();

// Header + menu mobile
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 60);
onScroll(); addEventListener("scroll", onScroll);
const menu = document.getElementById("menu");
document.getElementById("burger").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// Slideshow
const slides = document.querySelectorAll(".slide");
let cur = 0;
setInterval(() => {
  slides[cur].classList.remove("active");
  cur = (cur + 1) % slides.length;
  slides[cur].classList.add("active");
}, 6000);

// Galeria
const base = "images/";
const photos = [
  ...["evento-05-casamento-ar-livre","evento-06-mesa-floral","evento-01-aniversario-infantil","evento-02-bolo-celebracao","evento-03-lounge-decorado","evento-04-mesa-piscina"].map(n => ["eventos", `eventos/${n}.jpg`]),
  ...["area-verde-04-vista-piscina-lago","piscina-01-aquecida","piscina-02-pergolado","area-verde-01-lago","area-verde-02-noturna","area-verde-03-extra","casa-rustica-01-interior","churrasqueira-01-area-externa","lounge-01-estrutura","cozinha-01-bancada","cozinha-02-mesa-madeira","alojamento-01-corredor","alojamento-02-quarto-casal","alojamento-03-quarto-beliche"].map(n => ["espacos", `espacos/${n}.jpg`])
];
const gallery = document.getElementById("gallery");
photos.forEach(([cat, src]) => {
  const img = document.createElement("img");
  img.src = base + src; img.loading = "lazy"; img.alt = "Foto do Recanto dos Sonhos"; img.dataset.cat = cat;
  img.onclick = () => { document.getElementById("lb-img").src = img.src; lb.classList.add("open"); };
  gallery.appendChild(img);
});
document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("active", x === b));
  gallery.querySelectorAll("img").forEach(i => i.style.display = (b.dataset.f === "all" || i.dataset.cat === b.dataset.f) ? "" : "none");
});

// Lightbox
const lb = document.getElementById("lightbox");
lb.onclick = e => { if (e.target !== document.getElementById("lb-img")) lb.classList.remove("open"); };
addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("open"));

// Revelar ao rolar
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
