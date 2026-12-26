// Her dosyanın kullandığı ortak şeyler: çizim alanı, ekran boyutu, imleç, ana döngü
const tuval = document.getElementById('sahne');
const x = tuval.getContext('2d');
const R = Math.random;
let W, H;
let efektAcik = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function resim(ad) { const g = new Image(); g.src = 'img/' + ad; return g; }

function boyutla() {
  const d = devicePixelRatio || 1;
  W = innerWidth; H = innerHeight;
  tuval.width = W * d; tuval.height = H * d;
  x.setTransform(d, 0, 0, d, 0, 0);
}
boyutla();
addEventListener('resize', boyutla);

const imlec = { x: W * 0.6, y: H * 0.6 };
function imleciIzle(e) { imlec.x = e.clientX; imlec.y = e.clientY; }
addEventListener('pointermove', imleciIzle);
addEventListener('pointerdown', imleciIzle);
