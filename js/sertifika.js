// Sertifikalar penceresi. Yeni sertifika eklemek için listeye bir satır ekle.
// logo ve resim: img klasöründeki dosya yolu, baglanti: doğrulama adresi. Boş olan gösterilmez.
const SERTIFIKALAR = [
  { ad: 'CS50x', kurum: 'Harvard University (CS50)', logo: '', baglanti: '', resim: '' },
];

function sertifikalariAc() {
  pencere.innerHTML = `
    <button class="kapat" type="button" autofocus>✕ Kapat</button>
    <h2 id="detay-baslik">Sertifikalar</h2>
    ${SERTIFIKALAR.map(s => `
      <div class="sertifika">
        ${s.logo ? `<img class="logo" src="${s.logo}" alt="${s.kurum} logosu">` : ''}
        <div>
          <h3>${s.ad}</h3>
          <p>${s.kurum}</p>
          ${s.baglanti ? `<a href="${s.baglanti}" target="_blank" rel="noopener">Sertifikayı doğrula</a>` : ''}
        </div>
        ${s.resim ? `<button class="kucuk" type="button" aria-label="${s.ad} sertifikasını büyüt"><img src="${s.resim}" alt="${s.ad} sertifikası"></button>` : ''}
      </div>`).join('')}`;
  pencere.querySelector('.kapat').onclick = () => pencere.close();
  pencere.querySelectorAll('.kucuk').forEach(b => b.onclick = () => b.classList.toggle('buyuk'));
  pencere.showModal();
}

document.getElementById('sertifika-dugmesi').onclick = sertifikalariAc;
