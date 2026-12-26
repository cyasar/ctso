/* Gezinme, ölçekleme, konuşmacı ekranı */
(() => {
  const $ = s => document.querySelector(s);
  const slaytlar = [...document.querySelectorAll('.slayt')];
  const sahne = $('#sahne'), alt = $('#alt'), genel = $('#genel');
  let no = 0, konusmaci = null, basla = null;

  function olcekle() {
    // innerWidth telefonda taşan içerikle büyür; ortam sorgusu ve clientWidth güvenilirdir.
    const kok = document.documentElement, G = kok.clientWidth, Y = kok.clientHeight;
    const telefon = matchMedia('(max-width:599px)').matches;
    document.documentElement.classList.toggle('telefon', telefon);
    $('.kapak .harita').setAttribute('viewBox', telefon ? '1120 180 800 780' : '0 0 1920 1080');
    if (telefon) {
      sahne.style.transform = '';
      return;
    }
    const k = Math.min(G / 1920, Y / 1080);
    const x = (G - 1920 * k) / 2, y = (Y - 1080 * k) / 2;
    sahne.style.transform = `translate(${x}px,${y}px) scale(${k})`;
    alt.style.transform = `translate(${x}px,${y + 996 * k}px) scale(${k})`;
  }

  const telefonMu = () => document.documentElement.classList.contains('telefon');

  function git(n, yaz = true, kaydir = true) {
    no = Math.max(0, Math.min(slaytlar.length - 1, n));
    slaytlar.forEach((s, i) => s.classList.toggle('aktif', i === no));
    alt.classList.toggle('koyu', slaytlar[no].classList.contains('koyu'));
    alt.classList.toggle('kapakta', no === 0);
    $('#altVapur').style.left = no / (slaytlar.length - 1) * 100 + '%';
    $('#sayfa').textContent = $('#mobil output').textContent = `${no + 1} / ${slaytlar.length}`;
    if (kaydir && telefonMu()) slaytlar[no].scrollIntoView();
    if (yaz) history.replaceState(null, '', '#' + (no + 1));
    if (no > 0 && !basla) basla = Date.now();
    document.dispatchEvent(new CustomEvent('slayt', { detail: slaytlar[no] }));
    konusmaciYaz();
  }

  function genelBakis(ac = genel.hidden) {
    genel.hidden = !ac;
    if (!ac) return;
    genel.replaceChildren(...slaytlar.map((s, i) => {
      const b = document.createElement('button');
      b.textContent = `${i + 1}. ${s.dataset.baslik}`;
      if (i === no) b.setAttribute('aria-current', 'true');
      b.onclick = () => { genel.hidden = true; git(i); };
      return b;
    }));
    genel.children[no].focus();
  }

  function konusmaciAc() {
    konusmaci = window.open('', 'konusmaci', 'width=900,height=640');
    if (!konusmaci) return;
    konusmaci.document.write(`<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><title>Konuşmacı ekranı</title>
      <style>body{font:26px/1.5 "Segoe UI",sans-serif;margin:0;padding:32px 40px;background:#15173f;color:#fff}
      #u{display:flex;justify-content:space-between;color:#b9c9ea}#b{font-size:38px;font-weight:700;margin:18px 0}#s{color:#ffb81c;margin-top:30px}</style>
      <div id="u"><span id="n"></span><span id="t"></span></div><div id="b"></div><div id="m"></div><div id="s"></div>`);
    konusmaci.document.close();
    konusmaci.addEventListener('keydown', tus);
    konusmaciYaz();
  }
  function konusmaciYaz() {
    if (!konusmaci || konusmaci.closed) return;
    const d = konusmaci.document, y = (id, t) => { d.getElementById(id).textContent = t; };
    const sn = basla ? Math.floor((Date.now() - basla) / 1000) : 0;
    y('n', `${no + 1} / ${slaytlar.length}`);
    y('t', `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`);
    y('b', slaytlar[no].dataset.baslik);
    y('m', slaytlar[no].querySelector('.not')?.textContent || '');
    y('s', slaytlar[no + 1] ? 'Sırada: ' + slaytlar[no + 1].dataset.baslik : '');
  }
  setInterval(konusmaciYaz, 1000);

  function tus(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const h = e.target, etiket = h.tagName;
    const alan = etiket === 'INPUT' || etiket === 'SELECT';
    // Kumanda tuşları her yerde çalışır; oklar ve harfler form alanındayken alana aittir.
    if (e.key === 'PageDown') { e.preventDefault(); return git(no + 1); }
    if (e.key === 'PageUp') { e.preventDefault(); return git(no - 1); }
    if (e.key === 'Escape') { genel.hidden = true; h.blur?.(); return; }
    if (alan || !genel.hidden) return;
    if (e.key === ' ' && (etiket === 'BUTTON' || etiket === 'A')) return;
    const k = e.key.toLocaleLowerCase('tr');
    if (['ArrowRight', 'ArrowDown', ' '].includes(e.key)) { e.preventDefault(); git(no + 1); }
    else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); git(no - 1); }
    else if (e.key === 'Home') git(0);
    else if (e.key === 'End') git(slaytlar.length - 1);
    else if (k === 'f') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    else if (k === 'g') genelBakis();
    else if (k === 'k') konusmaciAc();
  }

  addEventListener('keydown', tus);
  addEventListener('resize', olcekle);
  addEventListener('hashchange', () => git((parseInt(location.hash.slice(1)) || 1) - 1, false));
  $('#ileri').onclick = () => git(no + 1);
  $('#geri').onclick = () => git(no - 1);
  const [mGeri, mIleri] = document.querySelectorAll('#mobil button');
  mGeri.onclick = () => git(no - 1);
  mIleri.onclick = () => git(no + 1);
  // Telefonda kaydırdıkça hangi slaytta olunduğunu izle
  const izleyici = new IntersectionObserver(l => {
    const g = l.find(e => e.isIntersecting);
    if (g && telefonMu() && g.target !== slaytlar[no]) git(slaytlar.indexOf(g.target), true, false);
  }, { rootMargin: '-50% 0px -50% 0px' });
  slaytlar.forEach(s => izleyici.observe(s));
  let dokun = null;
  addEventListener('touchstart', e => { dokun = e.target.closest('input,select,canvas') ? null : e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (dokun === null || telefonMu()) return;
    const f = e.changedTouches[0].clientX - dokun;
    if (Math.abs(f) > 40) git(no + (f < 0 ? 1 : -1));
  });

  olcekle();
  git((parseInt(location.hash.slice(1)) || 1) - 1, false);
})();
