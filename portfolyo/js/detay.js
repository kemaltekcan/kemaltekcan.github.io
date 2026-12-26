// Karta ya da "Detaylar"a basınca açılan pencere
// [ad, özet, maddeler, not]
const DETAYLAR = [["AniVN", "Anime ve visual novel sevenler için liste, puanlama ve sosyal ağ uygulaması.", ["Visual novel ve anime kataloğunda arama, 10 üzerinden puanlama ve inceleme", "Takip, gönderi, yorum, bildirim ve mesaj isteği", "Yaş sınırı, engelleme ve moderatör yetkisi veritabanında (Row Level Security) uygulanır", "React, TypeScript, Vite, Supabase"], "Portfolyo projesi; küçük bir grupla kapalı denemede."], ["GearGrid", "Doğa sporları için gezi planlama uygulaması.", ["Spora, hava durumuna ve sağlık profiline göre ekipman listesi", "Gezi kaydetme, çantaya sürükle-bırak, Google Takvim'e aktarma", "Polen, hava kalitesi, UV ve bölgesel risk uyarıları", "Expo / React Native, Supabase, Open-Meteo"], ""], ["MiniRSA", "Ayrık matematik dersi için sıfırdan yazılmış RSA.", ["Genişletilmiş Öklid, hızlı modüler üs alma ve asallık testleri", "Anahtar üretimi, şifreleme, çözme ve imza", "Zayıf anahtarı çarpanlarına ayırarak kıran saldırı", "Python, pytest"], "Ders projesi (Team P3D)."]];
// GIF'ler doğrudan GitHub'dan gelir: aynı adla yenilenirse site de güncellenir
const ANIVN = 'https://raw.githubusercontent.com/kemaltekcan/anivn/main/docs/media/';
const GEARGRID = 'https://raw.githubusercontent.com/kemaltekcan/Geargrid/main/docs/gifler/';
const GIFLER = [
  [[ANIVN + 'liste.gif', 'Listem'], [ANIVN + 'profil.gif', 'Profil'], [ANIVN + 'giris-kvkk.gif', 'Giriş ekranı']],
  [[GEARGRID + 'ana-ekran.gif', 'Ana ekran'], [GEARGRID + 'gezi.gif', 'Gezi planı'], [GEARGRID + 'canta.gif', 'Çanta']],
  [],
];
const pencere = document.getElementById('detay');

function detayAc(i) {
  const [ad, ozet, maddeler, not] = DETAYLAR[i];
  pencere.innerHTML = `
    <button class="kapat" type="button" autofocus>✕ Kapat</button>
    <h2 id="detay-baslik">${ad}</h2>
    <p>${ozet}</p>
    <div class="gifs">${GIFLER[i].map(([adres, yazi]) => `<figure><img src="${adres}" alt="${yazi}"><figcaption>${yazi}</figcaption></figure>`).join('')}</div>
    <ul>${maddeler.map(m => `<li>${m}</li>`).join('')}</ul>
    <p>${not}</p>`;
  pencere.querySelector('.kapat').onclick = () => pencere.close();
  pencere.showModal();
}

document.querySelectorAll('article').forEach((el, i) => {
  el.querySelector('.bag').insertAdjacentHTML('beforeend', '<button type="button">Detaylar</button>');
  el.addEventListener('click', e => { if (!e.target.closest('a')) detayAc(i); });
});
pencere.addEventListener('click', e => { if (e.target === pencere) pencere.close(); }); // dışarı tıklayınca kapanır
