/* Slaytlardaki canlı örnekler */
const $id = id => document.getElementById(id);

/* ---- Kapak haritası ---- */
(() => {
  const dalga = (renkler) => renkler.map(([r, w]) =>
    `<path d="${HARITA.kara}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linejoin="round"/>`).join('');
  $id('kapakHarita').innerHTML = dalga([['#f1f5fc', 170], ['#e6eef9', 110], ['#d5e2f4', 62], ['#bcd0ec', 26]]) +
    `<path d="${HARITA.kara}" fill="#33378f"/>`;
  $id('sonHarita').innerHTML = dalga([['#3a3f9a', 170], ['#4349a5', 110], ['#4d57b0', 62], ['#6b8fcb', 14]]) +
    `<path d="${HARITA.kara}" fill="#15173f"/>`;
  const [e, c] = [HARITA.eceabat, HARITA.canakkale];
  const rota = $id('kapakRota');
  rota.setAttribute('d', `M${e} Q${(e[0] + c[0]) / 2 + 26} ${(e[1] + c[1]) / 2 - 26} ${c}`);
  $id('kapakYerler').innerHTML =
    `<text x="${e[0] - 24}" y="${e[1] + 8}" text-anchor="end">Eceabat</text><text x="${c[0] + 24}" y="${c[1] + 12}">Çanakkale</text>` +
    [e, c].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="#ffb81c"/>`).join('');
  const boy = rota.getTotalLength(), vapur = $id('kapakVapur');
  const koy = t => { const p = rota.getPointAtLength(boy * t); vapur.setAttribute('transform', `translate(${p.x} ${p.y})`); };
  koy(.55);
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const kapak = document.querySelector('.kapak');
  let bas = null;
  const kare = z => {
    if (kapak.classList.contains('aktif')) {
      bas ??= z;
      const f = ((z - bas) / 14000 + .25) % 2, t = f < 1 ? f : 2 - f;
      koy(.2 + .6 * t * t * (3 - 2 * t)); // iskele noktalarının üstüne binmesin
    }
    requestAnimationFrame(kare);
  };
  requestAnimationFrame(kare);
})();

/* ---- Site oluşturucu ---- */
(() => {
  const S = {
    restoran: { ad: 'Restoran', r: '#1d5c7a', a: '#e6f1f5',
      tr: ['Boğaz\'ın lezzeti aynı sofrada', 'Masa ayırtın', 'Menü Hakkımızda İletişim', [['Günlük menü', 'Mevsiminde, taze ürünlerle'], ['Grup yemekleri', 'Aile, iş ve tur grupları için'], ['Konum', 'Yol tarifi ve otopark bilgisi']]],
      en: ['Flavours of the Strait at one table', 'Book a table', 'Menu About Contact', [['Daily menu', 'Fresh, seasonal produce'], ['Group dining', 'For families, business and tours'], ['Location', 'Directions and parking']]],
      i: '<ellipse cx="50" cy="52" rx="44" ry="30" fill="#fff"/><path d="M18 52q24-24 48 0q-24 24-48 0z" fill="var(--r)"/><path d="M62 52l20-14v28z" fill="var(--r)"/><circle cx="30" cy="49" r="3" fill="#fff"/>' },
    otel: { ad: 'Otel veya pansiyon', r: '#7a3b2e', a: '#f7edea',
      tr: ['Çanakkale\'yi yaşayarak keşfedin', 'Oda sorgulayın', 'Odalar Rotalar İletişim', [['Odalar', 'Her odanın fotoğrafı ve özellikleri'], ['Gezi rotaları', 'Troya, Şehitlikler ve adalar'], ['Doğrudan rezervasyon', 'Aracısız iletişim']]],
      en: ['Experience Çanakkale, don\'t just visit', 'Check rooms', 'Rooms Routes Contact', [['Rooms', 'Photos and details of every room'], ['Travel routes', 'Troy, Gallipoli and the islands'], ['Direct booking', 'Contact us without an agent']]],
      i: '<path d="M18 86V34L50 12l32 22v52z" fill="#fff"/><g fill="var(--r)"><path d="M43 86V64h14v22zM28 42h12v12H28zM60 42h12v12H60z"/></g>' },
    zeytin: { ad: 'Zeytinyağı ve yöresel ürün', r: '#4c5f23', a: '#f0f4e4',
      tr: ['Kazdağları\'nın eteğinden sofranıza', 'Sipariş verin', 'Ürünler Üretim İletişim', [['Ürünler', 'Zeytinyağı, zeytin ve reçel'], ['Üretim hikâyesi', 'Bahçeden şişeye her adım'], ['Toptan satış', 'Restoran ve marketler için']]],
      en: ['From the foothills of Mount Ida', 'Order now', 'Products Story Contact', [['Products', 'Olive oil, olives and preserves'], ['Our story', 'Every step from grove to bottle'], ['Wholesale', 'For restaurants and shops']]],
      i: '<path d="M40 10h20v18q12 6 12 20v40H28V48q0-14 12-20z" fill="#fff"/><path d="M35 52h30v26H35z" fill="var(--r)"/><ellipse cx="50" cy="65" rx="7" ry="9" fill="#fff"/>' },
    seramik: { ad: 'Seramik atölyesi', r: '#256a5d', a: '#e6f3f0',
      tr: ['Çanakkale seramiği elde şekilleniyor', 'Atölyeye katılın', 'Koleksiyon Atölye İletişim', [['Koleksiyon', 'El yapımı tabak, vazo ve testi'], ['Atölye günleri', 'Ziyaretçiler için uygulamalı ders'], ['Özel sipariş', 'Kurumlara hediyelik tasarım']]],
      en: ['Çanakkale ceramics, shaped by hand', 'Join a workshop', 'Collection Workshop Contact', [['Collection', 'Handmade plates, vases and jugs'], ['Workshop days', 'Hands-on lessons for visitors'], ['Custom orders', 'Gift designs for companies']]],
      i: '<path d="M38 10h24l-4 16q24 12 20 36-4 20-14 26H36q-10-6-14-26-4-24 20-36z" fill="#fff"/><path d="M24 50h52M23 62h54" stroke="var(--r)" stroke-width="5"/>' },
    mobilya: { ad: 'Mobilya atölyesi', r: '#5b3f8c', a: '#f0ebf8',
      tr: ['Evinize göre ölçülür, ustasınca yapılır', 'Ölçü randevusu alın', 'Projeler Üretim İletişim', [['Projeler', 'Tamamlanan işlerden fotoğraflar'], ['Ölçü ve tasarım', 'Yerinde keşif, çizimle onay'], ['Montaj', 'Teslim ve kurulum desteği']]],
      en: ['Measured for your home, made by masters', 'Book a visit', 'Projects Workshop Contact', [['Projects', 'Photos of completed work'], ['Design', 'On-site survey and drawings'], ['Assembly', 'Delivery and installation']]],
      i: '<path d="M26 12h48v44H26z" fill="#fff"/><path d="M20 56h60v12H20zM24 68h8v22h-8zM68 68h8v22h-8z" fill="#fff"/><path d="M36 22h28v24H36z" fill="var(--r)"/>' }
  };
  const sec = $id('sSektor');
  for (const k in S) sec.add(new Option(S[k].ad, k));
  let dil = 'tr';
  const el = (t, m, c) => { const e = document.createElement(t); if (m) e.textContent = m; if (c) e.className = c; return e; };
  function kur() {
    const ad = $id('sAd').value.trim() || 'İşletme Adı', s = S[sec.value], ilce = $id('sIlce').value;
    const [slogan, cagri, menu, hizmet] = s[dil];
    const harf = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
    const adres = ad.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, h => harf[h]).replace(/[^a-z0-9]/g, '') || 'isletme';
    $id('sAdres').textContent = `Önerilen alan adı: ${adres}.com.tr`;
    $id('sDil').textContent = dil === 'tr' ? 'English' : 'Türkçe';
    const site = $id('site');
    site.lang = dil;
    site.style.setProperty('--r', s.r); site.style.setProperty('--a', s.a);
    const ust = el('div', '', 'ust'); ust.append(el('b', ad), el('span', menu));
    const kh = el('div', '', 'kahraman'), yazi = el('div');
    const yer = ilce === 'Merkez' ? 'Çanakkale' : `${ilce}, Çanakkale`;
    yazi.append(el('strong', ad), el('p', `${slogan}. ${yer}`), el('em', cagri));
    const resim = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    resim.setAttribute('viewBox', '0 0 100 100'); resim.innerHTML = s.i;
    kh.append(yazi, resim);
    const hz = el('div', '', 'hizmet');
    hizmet.forEach(([b, p]) => { const d = el('div'); d.append(el('b', b), el('p', p)); hz.append(d); });
    site.replaceChildren(ust, kh, hz);
    site.classList.remove('kur'); void site.offsetWidth; site.classList.add('kur');
  }
  $id('siteForm').onsubmit = e => { e.preventDefault(); dil = 'tr'; kur(); document.activeElement.blur(); };
  $id('sDil').onclick = () => { dil = dil === 'tr' ? 'en' : 'tr'; kur(); };
  kur();
})();

/* ---- Pazaryeri vitrini ---- */
$id('vitrin').innerHTML = [
  ['Ezine peyniri', 'Ezine', '<path d="M20 62L118 26l62 36v52H20z" fill="#ffe9b0"/><path d="M20 62h160v52H20z" fill="#ffd36b"/><g fill="#fff3d1"><circle cx="58" cy="88" r="11"/><circle cx="104" cy="98" r="7"/><circle cx="142" cy="82" r="13"/></g>'],
  ['Bayramiç beyazı', 'Bayramiç', '<circle cx="82" cy="78" r="42" fill="#f8dfd0"/><circle cx="126" cy="84" r="36" fill="#f3c9b3"/><path d="M82 38q-10 40 0 80" fill="none" stroke="#dea58a" stroke-width="4"/><path d="M84 38q24-26 50-14-16 24-50 14z" fill="#6f9a4b"/>'],
  ['Zeytinyağı', 'Ayvacık', '<path d="M86 12h28v22q22 8 22 32v58H64V66q0-24 22-32z" fill="#8a9b3a"/><path d="M74 72h52v36H74z" fill="#fff"/><ellipse cx="100" cy="90" rx="10" ry="13" fill="#56672a"/><path d="M84 8h32v12H84z" fill="#33378f"/>'],
  ['Domates reçeli', 'Bozcaada', '<rect x="58" y="36" width="84" height="88" rx="14" fill="#c8402f"/><path d="M52 18h96v24H52z" fill="#6b8fcb"/><path d="M58 64h84v34H58z" fill="#fff"/><circle cx="100" cy="82" r="11" fill="#c8402f"/>'],
  ['Kiraz', 'Lapseki', '<path d="M74 84Q86 36 128 18Q124 50 130 88" fill="none" stroke="#5d7f3b" stroke-width="5"/><circle cx="72" cy="94" r="27" fill="#a51d3a"/><circle cx="131" cy="96" r="27" fill="#bf2847"/><path d="M128 18q-34-12-52 8 28 14 52-8z" fill="#6f9a4b"/>'],
  ['Çanakkale seramiği', 'Merkez', '<path d="M84 10h32l-6 20q40 14 34 52-6 30-24 42H80q-18-12-24-42-6-38 34-52z" fill="#33378f"/><path d="M58 66h84M58 84h85" stroke="#ffb81c" stroke-width="6"/><circle cx="100" cy="48" r="6" fill="#dfe8f6"/>']
].map(([a, i, s]) => `<div class="urun"><svg viewBox="0 0 200 136" aria-hidden="true">${s}</svg><b>${a}</b><span>${i}</span></div>`).join('');

/* ---- Staj eşleştirme ---- */
(() => {
  const beceri = ['Python', 'Web geliştirme', 'AutoCAD', 'SolidWorks', 'Excel', 'Laboratuvar', 'İngilizce', 'Grafik tasarım', 'Sosyal medya'];
  const secili = new Set(['Python', 'Web geliştirme', 'Excel']);
  const ilan = [
    ['Web geliştirme stajyeri', 'Yazılım firması, Merkez', ['Python', 'Web geliştirme']],
    ['Makine tasarım stajyeri', 'Makine imalatçısı, OSB', ['AutoCAD', 'SolidWorks']],
    ['Kalite laboratuvarı stajyeri', 'Gıda üreticisi, Ezine', ['Laboratuvar', 'Excel']],
    ['Dış ticaret stajyeri', 'İhracatçı firma, Lapseki', ['İngilizce', 'Excel']],
    ['Dijital tanıtım stajyeri', 'Otel, Bozcaada', ['Sosyal medya', 'Grafik tasarım', 'İngilizce']],
    ['Proje ofisi stajyeri', 'İnşaat firması, Merkez', ['AutoCAD', 'Excel']]
  ];
  const liste = $id('ilanlar');
  liste.innerHTML = ilan.map(([a, f, b]) => `<li><div><b>${a}</b><small>${f}. ${b.join(', ')}</small></div><div class="cizgi"><i></i></div><u></u></li>`).join('');
  const ciz = () => {
    const puan = ilan.map(([, , b], i) => ({ i, p: b.filter(x => secili.has(x)).length / b.length })).sort((x, y) => y.p - x.p || x.i - y.i);
    puan.forEach(({ i, p }, sira) => {
      const li = liste.children[i];
      li.style.transform = `translateY(${sira * 98}px)`;
      li.className = p === 1 ? 'tam' : p === 0 ? 'yok' : '';
      li.querySelector('i').style.transform = `scaleX(${p})`;
      li.querySelector('u').textContent = '%' + Math.round(p * 100);
    });
  };
  $id('beceriler').append(...beceri.map(b => {
    const d = document.createElement('button');
    d.type = 'button'; d.textContent = b; d.setAttribute('aria-pressed', secili.has(b));
    d.onclick = () => { secili.has(b) ? secili.delete(b) : secili.add(b); d.setAttribute('aria-pressed', secili.has(b)); ciz(); };
    return d;
  }));
  ciz();
})();

/* ---- Otopark simülasyonu ----
   Uygulamasız sürücü alışkanlığına göre otopark seçer, doluysa bir başkasını dener.
   Uygulamalı sürücü yalnızca boş yeri olan otoparklar arasından seçer. */
(() => {
  const YER = 60, otopark = [['İskele', .4], ['Çarşı', .3], ['Kordon', .18], ['Çevre yolu', .12]]
    .map(([ad, pay]) => ({ ad, pay, yer: new Array(YER).fill(0), parla: new Array(YER).fill(0) }));
  const c = $id('simTuval').getContext('2d'), oran = $id('simOran');
  const kayit = [], PENCERE = 400, KALIS = 230, VARIS = .99;
  const bos = o => o.yer.reduce((n, y) => n + (y ? 0 : 1), 0);
  const sec = (l, w) => { let r = Math.random() * l.reduce((t, o) => t + w(o), 0); for (const o of l) if ((r -= w(o)) <= 0) return o; return l[l.length - 1]; };

  function adim() {
    for (const o of otopark) for (let i = 0; i < YER; i++) { if (o.yer[i]) o.yer[i]--; if (o.parla[i]) o.parla[i]--; }
    if (Math.random() > VARIS) return;
    const uygulama = Math.random() * 100 < +oran.value;
    let aday = uygulama ? otopark.filter(bos) : [...otopark], deneme = 0;
    while (aday.length) {
      const o = sec(aday, o => o.pay); deneme++;
      if (bos(o)) {
        const b = o.yer.flatMap((y, i) => y ? [] : [i]), i = b[Math.floor(Math.random() * b.length)];
        o.yer[i] = Math.ceil(KALIS * (.4 + Math.random() * 1.2)); o.parla[i] = 14;
        kayit.push(deneme); if (kayit.length > PENCERE) kayit.shift();
        return;
      }
      aday = aday.filter(x => x !== o);
    }
  }
  function ciz() {
    c.clearRect(0, 0, 1120, 640);
    otopark.forEach((o, n) => {
      const x = (n % 2) * 580, y = Math.floor(n / 2) * 330, dolu = YER - bos(o);
      c.fillStyle = '#f1f5fc'; c.beginPath(); c.roundRect(x, y, 540, 300, 16); c.fill();
      c.font = '700 32px Archivo'; c.fillStyle = '#1c1f4a'; c.textAlign = 'left'; c.fillText(o.ad, x + 28, y + 50);
      c.textAlign = 'right'; c.font = '600 28px Archivo'; c.fillStyle = '#51567f';
      c.fillText(dolu === YER ? 'Dolu' : `${YER - dolu} boş yer`, x + 512, y + 50);
      o.yer.forEach((t, i) => {
        c.fillStyle = t ? (o.parla[i] ? '#ffb81c' : '#33378f') : '#cfdcf1';
        c.beginPath(); c.roundRect(x + 28 + (i % 12) * 41, y + 76 + Math.floor(i / 12) * 41, 33, 33, 6); c.fill();
      });
    });
    const ilk = kayit.filter(k => k === 1).length / kayit.length, ort = kayit.reduce((a, b) => a + b, 0) / kayit.length;
    $id('simIlk').textContent = '%' + Math.round(ilk * 100);
    $id('simOrt').textContent = ort.toFixed(1).replace('.', ',');
  }
  const etiket = () => { $id('simOranY').textContent = '%' + oran.value; };
  oran.oninput = etiket; etiket();
  for (let i = 0; i < 3000; i++) adim();
  ciz();
  window.__sim = { adim, ciz };
  document.fonts.load('700 32px Archivo').then(ciz);
  let acik = false, son = 0;
  document.addEventListener('slayt', e => { acik = e.detail.contains(c.canvas); if (acik) document.fonts.ready.then(ciz); });
  const kare = z => { if (acik && z - son > 50) { son = z; for (let i = 0; i < 3; i++) adim(); ciz(); } requestAnimationFrame(kare); };
  requestAnimationFrame(kare);
})();
