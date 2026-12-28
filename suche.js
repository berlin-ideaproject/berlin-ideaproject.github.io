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
  const haken = [...document.querySelectorAll('input[name=art]')];
  const klassen = new Set(), wahl = $('art');
  const zeigen = () => {
    const worte = glatt($('q').value).split(/\s+/).filter(Boolean);
    const gewaehlt = haken.filter((h) => h.checked);
    // beide Häkchen leer = keine Einschränkung, wie bei Klasse und Art
    const da = $('da').checked, bald = $('bald').checked, egal = da === bald;
    const art = new Set(gewaehlt.map((h) => h.value));
    let n = 0;
    for (const a of arten) {
      let m = 0;
      for (const k of a.karten) {
        // innerhalb von Klasse und Art gilt „oder“, dazwischen „und“
        const ok = (!art.size || art.has(a.id)) && (egal || k.online === da)
          && (!klassen.size || k.stufen.some((s) => klassen.has(s))) && worte.every((w) => k.text.includes(w));
        k.el.hidden = !ok;
        if (ok) m++;
      }
      a.el.hidden = !m;
      n += m;
    }
    for (const b of knoepfe) b.setAttribute('aria-pressed', String(b.dataset.k ? klassen.has(b.dataset.k) : !klassen.size));
    $('arttext').textContent = !art.size ? 'Alle Arten' : art.size === 1 ? gewaehlt[0].parentElement.textContent.trim() : art.size + ' Arten gewählt';
    $('zahl').textContent = n === 1 ? '1 Material' : n + ' Materialien';
    $('zurueck').hidden = !(worte.length || klassen.size || art.size || !da || bald);
    $('leer').hidden = n > 0;
  };
  for (const b of knoepfe) b.addEventListener('click', () => {
    const k = b.dataset.k;
    if (!k) klassen.clear(); else if (!klassen.delete(k)) klassen.add(k);
    zeigen();
  });
  $('zurueck').addEventListener('click', () => {
    klassen.clear();
    $('q').value = '';
    for (const h of haken) h.checked = false;
    $('da').checked = true;
    $('bald').checked = false;
    zeigen();
    $('q').focus();
  });
  document.addEventListener('click', (ev) => { if (!wahl.contains(ev.target)) wahl.open = false; });
  wahl.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { wahl.open = false; wahl.querySelector('summary').focus(); } });
  // Sprung auf eine Art, die gerade ausgeblendet ist (z. B. noch nichts erhältlich)
  if (location.hash && $(location.hash.slice(1))?.querySelector('.material[data-o="1"]') === null) $('bald').checked = true;
  $('suche').addEventListener('input', zeigen);
  $('suche').addEventListener('submit', (ev) => ev.preventDefault());
  zeigen();
}
