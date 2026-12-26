// Damlalar, düşen tüyler, kelebekler ve ana döngü
const TUY = resim('tuy.webp');
// [görsel, üstten mi görünüyor, yandan görünüşte başın yönü]
const KELEBEK_TURLERI = [[1, true, 0], [2, true, 0], [3, true, 0], [4, false, 1], [5, false, -1], [6, false, 1]]
  .map(([n, ustten, yon]) => ({ g: resim('kelebek-' + n + '.webp'), ustten, yon }));
const kelebekler = KELEBEK_TURLERI.map((tur, i) => ({ tur, i, x: R() * W, y: R() * H, faz: R() * 6, egim: 0, bakis: 1 }));
let tuyler = [], sonrakiTuy = 0, sonKare = 0;

function damlaCiz(dt) {
  for (const d of damlalar) {
    d.v += 320 * dt; d.y += d.v * dt; d.a -= dt * 0.7; // düşerken saydamlaşır
    if (d.a <= 0) continue;
    x.globalAlpha = d.a; x.fillStyle = d.renk;
    x.beginPath(); x.arc(d.x, d.y, d.r, 0, Math.PI); x.lineTo(d.x, d.y - d.r * 2.2); x.fill();
  }
  x.globalAlpha = 1;
  damlalar = damlalar.filter(d => d.a > 0);
}

function tuyCiz(t, dt) {
  if (t > sonrakiTuy && tuyler.length < 9) {
    sonrakiTuy = t + 600 + R() * 900;
    tuyler.push({ x: R() * W, y: 60, faz: R() * 6, v: 28 + R() * 28, olcek: 0.6 + R() * 0.6 });
  }
  x.save();
  // Kartların alanını kırp: tüyler kartların arkasından geçiyor gibi görünür
  x.beginPath(); x.rect(0, 0, W, H);
  document.querySelectorAll('article').forEach(el => { const r = el.getBoundingClientRect(); x.rect(r.left, r.top, r.width, r.height); });
  x.clip('evenodd');
  for (const f of tuyler) {
    f.faz += dt * 1.6; f.y += f.v * dt; f.x += Math.cos(f.faz) * 40 * dt;
    if (!TUY.width) continue;
    const boy = 54 * f.olcek, en = boy * TUY.width / TUY.height;
    x.save(); x.translate(f.x, f.y); x.rotate(Math.sin(f.faz) * 0.7 + 0.5);
    x.globalAlpha = 0.92; x.drawImage(TUY, -en / 2, -boy / 2, en, boy); x.restore();
  }
  x.restore();
  tuyler = tuyler.filter(f => f.y < H + 30);
}

function kelebekCiz(b, t, dt) {
  const hedefX = imlec.x + Math.cos(t / 700 + b.i * 1.6) * (35 + b.i * 12);
  const hedefY = imlec.y + Math.sin(t / 550 + b.i * 2) * (30 + b.i * 8);
  const yumusak = 1 - Math.exp(-dt * (1.6 + b.i * 0.3)); // gecikmeli takip
  const dx = (hedefX - b.x) * yumusak;
  b.x += dx; b.y += (hedefY - b.y) * yumusak;
  b.egim += (Math.max(-0.5, Math.min(0.5, dx * 0.15)) - b.egim) * 0.1;
  const { g, ustten, yon } = b.tur;
  if (!g.width) return;
  if (Math.abs(dx) > 0.3) b.bakis = dx > 0 ? 1 : -1;
  const cirpis = Math.abs(Math.sin(t / 90 + b.faz));
  const oran = 62 / Math.max(g.width, g.height), en = g.width * oran, boy = g.height * oran;
  x.save(); x.translate(b.x, b.y); x.rotate(b.egim);
  if (ustten) x.scale(0.35 + 0.65 * cirpis, 1);
  else x.scale(b.bakis * yon, 0.68 + 0.32 * cirpis);
  x.drawImage(g, -en / 2, -boy / 2, en, boy);
  x.restore();
}

function dongu(t) {
  const dt = Math.min(0.05, (t - sonKare) / 1000 || 0);
  sonKare = t;
  x.clearRect(0, 0, W, H);
  const acilis = fircaBasladi !== null;
  tuval.style.zIndex = acilis ? 3 : 0; // açılışta her şeyin üstünde
  if (acilis) fircaCiz(t, dt);
  damlaCiz(dt);
  if (efektAcik && !acilis) {
    tuyCiz(t, dt);
    for (const b of kelebekler) kelebekCiz(b, t, dt);
  }
  requestAnimationFrame(dongu);
}
requestAnimationFrame(dongu);

document.getElementById('efekt-dugmesi').onclick = () => { efektAcik = !efektAcik; tuyler = []; };
