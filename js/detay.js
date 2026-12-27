// "Detaylar" düğmesine basınca açılan pencere
// [ad, özet, maddeler, not]
const DETAYLAR = [
  [
    "AniVN",
    "Anime ve visual novel kataloğu ve sosyal ağı.",
    [
      "PostgreSQL şeması, indeksler, trigger ve fonksiyonlar; SQL migration dosyalarıyla sürümleme",
      "Yaş sınırı, engelleme ve moderatör yetkisi Row Level Security ile veritabanı katmanında",
      "Nick ile giriş için e-postayı tarayıcıya döndürmeyen Supabase Edge Function (Deno)",
      "React, TypeScript, Vite; Vercel'de yayında"
    ],
    "Portfolyo projesi; küçük bir grupla kapalı denemede."
  ],
  [
    "GearGrid",
    "Hava durumuna göre ekipman öneren gezi uygulaması.",
    [
      "Benim işim: Google Cloud API ve OAuth yapılandırması, Supabase Auth ile Google girişi",
      "Benim işim: profil ve gezi verileri için Supabase (PostgreSQL) tabloları ve bağlantı",
      "Benim işim: uygulamayı APK haline getirme",
      "Uygulamada: hava ve sağlık profiline göre ekipman listesi, Google Takvim'e aktarma",
      "Expo / React Native, Supabase, Open-Meteo"
    ],
    "Okul projesi, 4 kişilik ekip."
  ],
  [
    "MiniRSA",
    "Ayrık matematik dersi için sıfırdan yazılmış RSA.",
    [
      "Genişletilmiş Öklid, hızlı modüler üs alma ve asallık testleri",
      "Anahtar üretimi, şifreleme, çözme ve imza",
      "Zayıf anahtarı deneme bölmesiyle çarpanlarına ayırıp kırma",
      "Python, pytest"
    ],
    "Ders projesi; tek başıma yaptım."
  ]
];
// Ekran kayıtları: GIF yerine çok daha küçük MP4 dosyaları (video klasörü)
const VIDEOLAR = [
  [['liste', 'Listem'], ['profil', 'Profil'], ['giris-kvkk', 'Giriş ekranı']],
  [['ana-ekran', 'Ana ekran'], ['gezi', 'Gezi planı'], ['canta', 'Çanta']],
  [],
];
const pencere = document.getElementById('detay');

function detayAc(i) {
  const [ad, ozet, maddeler, not] = DETAYLAR[i];
  pencere.innerHTML = `
    <button class="kapat" type="button" autofocus>✕ Kapat</button>
    <h2 id="detay-baslik">${ad}</h2>
    <p>${ozet}</p>
    <div class="gifs">${VIDEOLAR[i].map(([ad, yazi]) => `<figure><video src="video/${ad}.mp4" autoplay loop muted playsinline aria-label="${yazi}"></video><figcaption>${yazi}</figcaption></figure>`).join('')}</div>
    <ul>${maddeler.map(m => `<li>${m}</li>`).join('')}</ul>
    <p>${not}</p>`;
  pencere.querySelector('.kapat').onclick = () => pencere.close();
  pencere.showModal();
}

document.querySelectorAll('article').forEach((el, i) => {
  el.insertAdjacentHTML('beforeend', '<button class="detay-dugmesi" type="button">Detaylar</button>');
  el.querySelector('.detay-dugmesi').onclick = () => detayAc(i);
});
pencere.addEventListener('click', e => { if (e.target === pencere) pencere.close(); }); // dışarı tıklayınca kapanır
