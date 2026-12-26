// CV düğmesini geniş ekranda ayın altına yerleştirir.
// Arka plan "cover / 70% top" olduğu için ayın yeri ekran boyutuna göre aynı hesapla bulunur.
const AY = { x: 1384, y: 321, r: 121 };            // ayın gökyüzü görselindeki yeri (piksel)
const GORSEL = { en: 1920, boy: 2448 };

function cvYerlestir() {
  const dugme = document.getElementById('cv');
  const alan = document.querySelector('main');
  if (innerWidth <= 760) { dugme.style.cssText = ''; return; } // telefonda yazıların altında kalır
  const olcek = Math.max(alan.clientWidth / GORSEL.en, alan.clientHeight / GORSEL.boy);
  const solKayma = (alan.clientWidth - GORSEL.en * olcek) * 0.7;
  dugme.style.position = 'absolute';
  dugme.style.margin = '0';
  dugme.style.left = (solKayma + AY.x * olcek) + 'px';
  dugme.style.top = ((AY.y + AY.r) * olcek + 40) + 'px';
  dugme.style.transform = 'translateX(-50%)';
}
addEventListener('resize', cvYerlestir);
addEventListener('load', cvYerlestir);
cvYerlestir();
