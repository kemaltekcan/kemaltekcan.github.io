// Tüy kalem: kartlardaki harfler sırayla görünür, kalem son harfin ucunda durur
const projeler = document.getElementById('projeler');
const kartlar = [...projeler.querySelectorAll('article')].map(el => {
  el.querySelectorAll('h2, p').forEach(n => {
    const metin = n.textContent;
    n.setAttribute('aria-label', metin); // ekran okuyucu metni bütün okur
    n.innerHTML = metin.split(' ').map(kelime => '<span style="display:inline-block">' + [...kelime].map(h => '<i>' + h + '</i>').join('') + '</span>').join(' ');
  });
  const kalem = resim('tuy-kalem.webp');
  kalem.className = 'kalem'; kalem.alt = '';
  el.appendChild(kalem);
  return { el, kalem, harfler: [...el.querySelectorAll('i')] };
});
let yazimBasladi = 0;

function yaz(t) {
  const q = Math.min(1, (t - yazimBasladi) / 1300);
  for (const k of kartlar) {
    const n = Math.floor(q * k.harfler.length);
    k.harfler.forEach((h, i) => h.style.opacity = i < n ? 1 : 0);
    const son = k.harfler[Math.max(0, n - 1)].getBoundingClientRect();
    const kart = k.el.getBoundingClientRect();
    k.kalem.style.display = q < 1 ? '' : 'none';
    k.kalem.style.left = (son.right - kart.left) + 'px';
    k.kalem.style.top = (son.bottom - kart.top - 110 + Math.sin(t / 35) * 2) + 'px';
  }
  if (q < 1) requestAnimationFrame(yaz);
}

// Bölüm ekrana girince bir kez yazılır
new IntersectionObserver((girdiler, gozcu) => {
  if (!girdiler[0].isIntersecting) return;
  yazimBasladi = performance.now() - (efektAcik ? 0 : 2000);
  requestAnimationFrame(yaz);
  gozcu.disconnect();
}, { threshold: 0.25 }).observe(projeler);
