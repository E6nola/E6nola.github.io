const languages = document.querySelectorAll("[data-lang]");
function localize(lang) {
  document.documentElement.lang = lang;
  for (const link of languages) {
    link.setAttribute("aria-pressed", String(lang === link.dataset.lang));
  }
  document.querySelectorAll("[data-en]").forEach(el => el.textContent = el.dataset[lang]);
}
languages.forEach(button => button.addEventListener("click", () => {
  const lang = button.dataset.lang;
  localize(lang);
  try { localStorage.setItem("lang", lang); } catch {}
}));
try { if (localStorage.getItem("lang") === "id") localize("id"); } catch {}

const ctx = document.querySelector("canvas").getContext("2d");
ctx.translate(500,500);
const foil = ctx.createLinearGradient(-350,-350,350,350);
["#f8d69d45","#e8bc73c4","#9c7a4d4d","#f5d999ba","#ebc68135"].forEach((color,i) => foil.addColorStop(i/4,color));
ctx.strokeStyle = foil;
ctx.lineWidth = 1.35;
for (let i=0; i<60; i++) {
  const t = i/59;
  ctx.beginPath();
  ctx.ellipse(0,0,463 - 83*t,267 + 18*Math.sin(t*Math.PI),-.99+2.82*t,0,2*Math.PI);
  ctx.stroke();
}

document.querySelectorAll(".edition").forEach(link => {
  link.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    const box = link.getBoundingClientRect();
    link.style.setProperty("--x", (e.clientX - box.left) / box.width * 2 - 1);
    link.style.setProperty("--y", (e.clientY - box.top) / box.height * 2 - 1);
  });
});
