{
  const $ = (id) => document.getElementById(id);
  // Umlaute angleichen: „bruch“ findet „Brüche“, „flaeche“ findet „Fläche“
  const glatt = (s) => s.toLowerCase().replace(/ä|ae/g, 'a').replace(/ö|oe/g, 'o').replace(/ü|ue/g, 'u').replace(/ß/g, 'ss');
  const arten = [...document.querySelectorAll('.art')].map((el) => ({
    el, id: el.id,
    karten: [...el.querySelectorAll('.material')].map((k) => ({
      el: k, stufen: k.dataset.s.split(' '), online: k.dataset.o === '1',
      text: glatt(k.textContent + ' ' + el.querySelector('h2').textContent),
    })),
  }));
  const knoepfe = [...document.querySelectorAll('.klassen button')];
  let klasse = '';
  const zeigen = () => {
    const worte = glatt($('q').value).split(/\s+/).filter(Boolean);
    const art = $('art').value, nur = $('nur').checked;
    let n = 0;
    for (const a of arten) {
      let m = 0;
      for (const k of a.karten) {
        const ok = (!art || a.id === art) && (!nur || k.online) && (!klasse || k.stufen.includes(klasse)) && worte.every((w) => k.text.includes(w));
        k.el.hidden = !ok;
        if (ok) m++;
      }
      a.el.hidden = !m;
      n += m;
    }
    $('zahl').textContent = n === 1 ? '1 Material' : n + ' Materialien';
    $('leer').hidden = n > 0;
  };
  for (const b of knoepfe) b.addEventListener('click', () => {
    klasse = b.dataset.k;
    for (const x of knoepfe) x.setAttribute('aria-pressed', String(x === b));
    zeigen();
  });
  $('suche').addEventListener('input', zeigen);
  $('suche').addEventListener('submit', (ev) => ev.preventDefault());
  zeigen();
}
