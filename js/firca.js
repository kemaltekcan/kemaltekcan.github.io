// Açılış: krem zemin üstünde 5 fırça şeridi (toplam 1,2 saniye)
// Her yol bir fonksiyon: u 0'dan 1'e gider, [x, y] ekran oranı olarak döner
const YOLLAR = [
  u => [u, 0.92 - 0.8 * u * u * (3 - 2 * u)],
  u => [1 - u, 0.2 + 0.12 * Math.sin(u * Math.PI * 2)],
  u => [1 - u, 0.98 - 0.5 * Math.sin(u * Math.PI)],
  u => [0.22 + 0.1 * Math.sin(u * Math.PI * 2), 1 - u],
  u => [0.78 + 0.1 * Math.sin(u * Math.PI * 2), u],
];
const RENKLER = ['#0c2883', '#1650b9', '#3f84e4', '#1650b9', '#8ec2fa'];
const FIRCALAR = [1, 2, 3, 4].map(n => resim('firca-' + n + '.webp'));
const HANGI = [0, 1, 2, 1, 3]; // hangi şerit hangi fırçayı kullanır
let damlalar = [];
let fircaBasladi = efektAcik ? performance.now() : null;

function fircaCiz(t, dt) {
  const gecen = (t - fircaBasladi) / 1000;
  const genis = Math.max(H * 0.36, W * 0.25);
  const uclar = [];
  x.globalAlpha = gecen < 1 ? 1 : Math.max(0, 1 - (gecen - 1) / 0.2); // son 0,2 sn'de solar
  x.fillStyle = '#f3ead4';
  x.fillRect(0, 0, W, H);
  x.lineCap = x.lineJoin = 'round';

  YOLLAR.forEach((yol, i) => {
    const q = Math.max(0, Math.min(1, (gecen - i * 0.12) / 0.52));
    const p = q * q * (3 - 2 * q); // yumuşak hızlanma ve yavaşlama
    if (!p) return;
    const nokta = u => { const [a, b] = yol(u * 1.3 - 0.15); return [a * W, b * H]; };

    // Yol üzerindeki noktalar ve her noktada yola dik yön (normal)
    const hat = [];
    for (let k = 0; k <= 60; k++) {
      const u = p * k / 60, a = nokta(u), b = nokta(u + 0.01);
      const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
      hat.push([a[0], a[1], -dy / n, dx / n]);
    }
    // Yan yana 12 ince çizgi = bir fırça izi
    x.strokeStyle = RENKLER[i];
    x.lineWidth = genis / 9;
    for (let j = 0; j < 12; j++) {
      const kay = (j / 11 - 0.5) * genis;
      const son = 60 - Math.round(3 * Math.abs(Math.sin(j * 7 + i)));
      x.beginPath();
      for (let k = 0; k <= son; k++) x.lineTo(hat[k][0] + hat[k][2] * kay, hat[k][1] + hat[k][3] * kay);
      x.stroke();
    }
    if (q < 1) {
      uclar.push([i, hat[60]]);
      if (R() < dt * 40) damlalar.push({ x: hat[60][0] + R() * 60 - 30, y: hat[60][1] + genis * 0.3, v: 20 + R() * 60, r: 3 + R() * 6, a: 1, renk: RENKLER[i] });
    }
  });

  // Fırça görselleri şeritlerin ucunda, sap hareket yönünde
  for (const [i, h] of uclar) {
    const g = FIRCALAR[HANGI[i]];
    if (!g.width) continue;
    const en = genis * 0.75, boy = en * g.height / g.width;
    x.save();
    x.translate(h[0], h[1]);
    x.rotate(Math.atan2(-h[2], h[3]) + Math.PI / 2);
    x.drawImage(g, -en / 2, boy * 0.12 - boy, en, boy);
    x.restore();
  }
  x.globalAlpha = 1;
  if (gecen > 1.2) fircaBasladi = null;
}
