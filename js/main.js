// ====== CONFIGURAÇÃO: preencha com os dados reais ======
const CONFIG = {
  whatsapp: "5561994367014",                      // DDI+DDD+número, só dígitos
  instagram: "https://www.instagram.com/recantodossonhosdf",
  tiktok: "https://www.tiktok.com/@recantodossonhosdf",
  endereco: "Engenho das Lages, Distrito Federal",
  mapa: "https://maps.app.goo.gl/a8GBYv2FL3joqX3U7"
};
// =======================================================

const $ = id => document.getElementById(id);
const track = (event, params) => { if (typeof gtag === "function") gtag("event", event, params); };

// WhatsApp links
document.querySelectorAll(".wa-link").forEach(a => {
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(a.dataset.msg || "Olá!")}`;
  a.target = "_blank"; a.rel = "noopener";
  a.addEventListener("click", () => track("whatsapp_click", {
    button_text: (a.textContent || "Botão flutuante").trim(),
    message: a.dataset.msg || "Olá!",
    page_path: location.pathname
  }));
});
if ($("ig")) { $("ig").href = CONFIG.instagram; $("ig").addEventListener("click", () => track("social_click", { network: "instagram" })); }
if ($("tt")) { $("tt").href = CONFIG.tiktok; $("tt").addEventListener("click", () => track("social_click", { network: "tiktok" })); }
if ($("addr")) $("addr").textContent = CONFIG.endereco;
if ($("map")) { $("map").href = CONFIG.mapa; $("map").addEventListener("click", () => track("maps_click", { destination: "google_maps" })); }
if ($("year")) $("year").textContent = new Date().getFullYear();

// Header + menu mobile
const header = $("header");
const onScroll = () => header.classList.toggle("scrolled", scrollY > 60 || header.dataset.solid === "1");
onScroll(); addEventListener("scroll", onScroll);
const menu = $("menu");
$("burger").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

// Slideshow (só na home)
const slides = document.querySelectorAll(".slide");
if (slides.length > 1) {
  let cur = 0;
  setInterval(() => {
    slides[cur].classList.remove("active");
    cur = (cur + 1) % slides.length;
    slides[cur].classList.add("active");
  }, 6000);
}

// Lightbox: qualquer imagem dentro de .zoomable
const lb = $("lightbox");
document.querySelectorAll(".zoomable img").forEach(img => {
  img.onclick = () => { $("lb-img").src = img.src; $("lb-img").alt = img.alt; lb.classList.add("open"); };
});
lb.onclick = e => { if (e.target !== $("lb-img")) lb.classList.remove("open"); };
addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("open"));

// Vídeo do YouTube (carrega só ao clicar). Sem data-yt, a seção do vídeo fica escondida.
document.querySelectorAll(".video-box").forEach(box => {
  const id = (box.dataset.yt || "").trim();
  const section = box.closest("section");
  if (!id) { section.hidden = true; return; }
  if (box.dataset.vertical === "1") box.classList.add("vertical");
  box.style.backgroundImage = `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)`;
  box.innerHTML = '<button aria-label="Reproduzir vídeo">&#9654;</button>';
  box.onclick = () => {
    track("video_play", { video_id: id, page_path: location.pathname });
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Vídeo" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    box.onclick = null;
  };
});

// Revelar ao rolar
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
