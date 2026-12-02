const reels = [
  {
    "url": "https://www.instagram.com/reel/DUz1PW5DvqK/",
    "thumbnail": "thumb1.jpg",
    "titulo": "Estudio de ritmo visual"
  },
  {
    "url": "https://www.instagram.com/reel/DTJ_fewj2iW/",
    "thumbnail": "thumb2.jpg",
    "titulo": "Narrativa minimalista"
  }
];

const grid = document.getElementById("grid");
const modal = document.getElementById("modal");
const embed = document.getElementById("modal-embed");
const original = document.getElementById("original");
let instagramLoader;
function loadInstagram() {
  if (window.instgrm?.Embeds) return Promise.resolve();
  if (!instagramLoader) {
    instagramLoader = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = resolve;
      script.onerror = () => { script.remove(); instagramLoader = undefined; reject(new Error("Instagram no disponible")); };
      document.head.append(script);
    });
  }
  return instagramLoader;
}
document.getElementById("count").textContent = String(reels.length).padStart(2,"0") + " publicaciones";
reels.forEach((reel, index) => {
  const card = document.createElement("article");
  card.className = "card";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "thumbnail";
  button.setAttribute("aria-label", "Abrir " + reel.titulo);
  const placeholder = document.createElement("span");
  placeholder.className = "placeholder";
  placeholder.innerHTML = '<span class="play" aria-hidden="true">▷</span><span>Instagram Reel</span>';
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  img.hidden = true;
  img.addEventListener("load", () => { img.hidden = false; placeholder.hidden = true; });
  img.addEventListener("error", () => { img.remove(); });
  img.src = reel.thumbnail;
  button.append(placeholder,img);
  const meta = document.createElement("div");
  meta.className = "card-meta";
  const title = document.createElement("h3");
  title.textContent = reel.titulo;
  const number = document.createElement("span");
  number.textContent = String(index+1).padStart(2,"0");
  meta.append(title,number);
  card.append(button,meta);
  grid.append(card);
  button.addEventListener("click", async () => {
    document.getElementById("modal-title").textContent = reel.titulo;
    original.href = reel.url;
    const block = document.createElement("blockquote");
    block.className = "instagram-media";
    block.dataset.instgrmPermalink = reel.url;
    block.dataset.instgrmVersion = "14";
    const link = document.createElement("a");
    link.href = reel.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Abrir Reel en Instagram";
    block.append(link);
    embed.replaceChildren(block);
    modal.showModal();
    try { await loadInstagram(); if (modal.open && embed.contains(block)) window.instgrm?.Embeds?.process(); }
    catch { if (embed.contains(block)) embed.textContent = "No se pudo cargar Instagram. Utiliza el enlace original."; }
  });
});
document.getElementById("close").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if(e.target === modal) { const r = modal.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close(); } });
modal.addEventListener("close", () => embed.replaceChildren());
