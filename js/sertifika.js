// Sertifikalar penceresi. Yeni sertifika eklemek için listeye bir satır ekle.
// logo ve resim: img klasöründeki dosya yolu, baglanti: doğrulama adresi. Boş olan gösterilmez.
const SERTIFIKALAR = [
  { ad: 'CS50x: Introduction to Computer Science', kurum: 'Harvard University',
    logo: 'img/sertifika/logo-harvard.webp', resim: 'img/sertifika/cs50x.webp',
    baglanti: 'https://certificates.cs50.io/0c068617-616f-4a5e-847d-348ab30b1bed.pdf?size=letter' },
  { ad: 'C# .NET 101 (30 saat)', kurum: 'Pupilica',
    logo: 'img/sertifika/logo-pupilica.webp', resim: 'img/sertifika/csharp.webp',
    baglanti: '' },
  { ad: 'Cybersecurity Fundamentals', kurum: 'IBM SkillsBuild',
    logo: 'img/sertifika/logo-ibm.webp', resim: 'img/sertifika/ibm.webp',
    baglanti: 'https://www.credly.com/badges/1e56a832-d45f-4201-9c5e-56b33129058c' },
  { ad: 'Claude 101', kurum: 'Anthropic · Claude Academy',
    logo: 'img/sertifika/logo-anthropic.webp', resim: 'img/sertifika/claude.webp',
    baglanti: 'https://academy.claude.com/verify/d2d1e6e3e8f5dc3879f5cb81fa386003' },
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
