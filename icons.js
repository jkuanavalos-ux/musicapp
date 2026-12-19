/* Ilustraciones SVG de la app (instrumentos y secciones). */
const ICONS = (() => {
  const S = (inner, cls = "art") =>
    `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${inner}</svg>`;

  const keys = () => {
    const x0 = 12, kw = 76 / 7;
    let w = "", b = "";
    for (let i = 0; i < 7; i++)
      w += `<rect x="${(x0 + kw * i).toFixed(2)}" y="46" width="${kw.toFixed(2)}" height="24" fill="#f6ead0" stroke="#3b1d12" stroke-width=".8"/>`;
    [0, 1, 3, 4, 5].forEach(i =>
      b += `<rect x="${(x0 + kw * (i + 1) - 3.3).toFixed(2)}" y="46" width="6.6" height="14" rx="1" fill="#1b0e09"/>`);
    return w + b;
  };

  const art = {
    electric: S(`<defs><radialGradient id="gE" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#f2b955"/><stop offset=".55" stop-color="#b9471a"/><stop offset="1" stop-color="#3f1108"/></radialGradient></defs>
<g transform="rotate(32 50 50) translate(5 3) scale(.9)">
<rect x="46" y="14" width="8" height="40" fill="#e3b878"/><rect x="47.2" y="14" width="5.6" height="40" fill="#2b140c"/>
<path d="M47.2 20H52.8M47.2 26H52.8M47.2 32H52.8M47.2 38H52.8M47.2 44H52.8" stroke="#c9973f" stroke-width=".7"/>
<path d="M45 15L44 5Q50 -1 56 5L55 15Z" fill="#e3b878"/>
<g fill="#c9973f"><circle cx="42" cy="6" r="1.4"/><circle cx="42" cy="10" r="1.4"/><circle cx="58" cy="6" r="1.4"/><circle cx="58" cy="10" r="1.4"/></g>
<path d="M50 46L42 46C38 46 38 40 34 41C28 42 27 50 30 56C26 62 26 74 34 84C40 92 60 92 66 84C74 74 74 62 70 56C73 50 72 42 66 41C62 40 62 46 58 46Z" fill="url(#gE)" stroke="#2b140c" stroke-width="1.2"/>
<rect x="41" y="58" width="18" height="3.4" rx="1" fill="#1b0e09"/><rect x="41" y="66" width="18" height="3.4" rx="1" fill="#1b0e09"/>
<rect x="43" y="77" width="14" height="2.6" rx="1" fill="#c9973f"/><circle cx="62" cy="82" r="2.2" fill="#f3e3bd"/><circle cx="58" cy="86" r="2.2" fill="#f3e3bd"/>
<path d="M50 14V78" stroke="#d8d0c0" stroke-width=".5"/></g>`),

    classical: S(`<defs><linearGradient id="gC" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#efbd6a"/><stop offset="1" stop-color="#b8702a"/></linearGradient></defs>
<g transform="rotate(-32 50 50) translate(5 3) scale(.9)">
<rect x="46.2" y="14" width="7.6" height="42" fill="#e3b878"/><rect x="47.4" y="14" width="5.2" height="42" fill="#2b140c"/>
<path d="M47.4 20H52.6M47.4 26H52.6M47.4 32H52.6M47.4 38H52.6M47.4 44H52.6" stroke="#c9973f" stroke-width=".7"/>
<rect x="43.5" y="1" width="13" height="15" rx="2.5" fill="#8b4a29" stroke="#2b140c" stroke-width=".8"/>
<rect x="46" y="4" width="2" height="9" fill="#1b0e09"/><rect x="52" y="4" width="2" height="9" fill="#1b0e09"/>
<path d="M50 50C40 50 34 56 35 63C35 67 38 69 38 72C32 74 30 80 32 86C35 95 65 95 68 86C70 80 68 74 62 72C62 69 65 67 65 63C66 56 60 50 50 50Z" fill="url(#gC)" stroke="#2b140c" stroke-width="1.2"/>
<circle cx="50" cy="65" r="6.2" fill="#1b0e09"/><circle cx="50" cy="65" r="8" fill="none" stroke="#5b2c1b" stroke-width="1.4"/>
<rect x="41" y="83" width="18" height="4" rx="1.2" fill="#2b140c"/><path d="M50 14V84" stroke="#f1e6cc" stroke-width=".5"/></g>`),

    bass: S(`<defs><radialGradient id="gB" cx=".5" cy=".6" r=".65"><stop offset="0" stop-color="#d9894a"/><stop offset=".6" stop-color="#8d3418"/><stop offset="1" stop-color="#2d0d06"/></radialGradient></defs>
<g transform="rotate(32 50 50) translate(5 0) scale(.9)">
<rect x="46.4" y="9" width="7.2" height="48" fill="#e3b878"/><rect x="47.5" y="9" width="5" height="48" fill="#2b140c"/>
<path d="M47.5 17H52.5M47.5 25H52.5M47.5 33H52.5M47.5 41H52.5M47.5 49H52.5" stroke="#c9973f" stroke-width=".7"/>
<path d="M45.5 10L45 1Q50 -3 55 1L54.5 10Z" fill="#e3b878"/>
<g fill="#c9973f"><circle cx="43" cy="3" r="1.4"/><circle cx="43" cy="7" r="1.4"/><circle cx="57" cy="3" r="1.4"/><circle cx="57" cy="7" r="1.4"/></g>
<path d="M50 57L43 57C39 57 38 51 34 52C29 53 28 61 31 66C28 73 29 83 36 90C42 95 58 95 64 90C70 83 71 73 68 66C70 61 70 53 66 52C62 51 61 57 57 57Z" fill="url(#gB)" stroke="#2b140c" stroke-width="1.2"/>
<path d="M38 66C44 63 56 63 62 66L61 78C55 80 45 80 39 78Z" fill="#f3e3bd" opacity=".9"/>
<rect x="43" y="68" width="14" height="4" rx="1" fill="#1b0e09"/><rect x="43" y="84" width="14" height="2.6" rx="1" fill="#c9973f"/>
<path d="M49 9V85M51 9V85" stroke="#d8d0c0" stroke-width=".5"/></g>`),

    ukulele: S(`<defs><linearGradient id="gU" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1cb85"/><stop offset="1" stop-color="#cf8d3d"/></linearGradient></defs>
<g transform="rotate(-32 50 50) translate(-1 6) scale(1.05)">
<rect x="46.4" y="22" width="7.2" height="32" fill="#e3b878"/><rect x="47.5" y="22" width="5" height="32" fill="#2b140c"/>
<path d="M47.5 29H52.5M47.5 36H52.5M47.5 43H52.5" stroke="#c9973f" stroke-width=".7"/>
<rect x="44" y="10" width="12" height="13" rx="5" fill="#8b4a29" stroke="#2b140c" stroke-width=".8"/>
<path d="M50 52C42 52 38 56 39 61C39 64 41 65 41 67C37 69 36 74 38 79C41 86 59 86 62 79C64 74 63 69 59 67C59 65 61 64 61 61C62 56 58 52 50 52Z" fill="url(#gU)" stroke="#2b140c" stroke-width="1.2"/>
<circle cx="50" cy="64" r="4.6" fill="#1b0e09"/><rect x="43.5" y="78" width="13" height="3" rx="1" fill="#2b140c"/><path d="M50 22V79" stroke="#f1e6cc" stroke-width=".5"/></g>`),

    keyboard: S(`<rect x="8" y="30" width="84" height="46" rx="5" fill="#3b1d12" stroke="#c9973f" stroke-width="1.5"/><rect x="12" y="34" width="76" height="9" rx="2" fill="#5b2c1b"/><g fill="#c9973f"><circle cx="19" cy="38.5" r="2"/><circle cx="26" cy="38.5" r="2"/><circle cx="33" cy="38.5" r="2"/></g><rect x="62" y="36.5" width="22" height="4" rx="1" fill="#1b0e09"/>${keys()}`),

    voice: S(`<defs><radialGradient id="gM" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#d9d1c2"/><stop offset="1" stop-color="#6f675a"/></radialGradient></defs>
<g transform="rotate(20 50 50)"><circle cx="50" cy="30" r="17" fill="url(#gM)" stroke="#2b140c" stroke-width="1.2"/>
<path d="M35 23H65M33 30H67M35 37H65M50 14V46M42 15V45M58 15V45" stroke="#4f493f" stroke-width=".8" fill="none"/>
<rect x="39" y="45" width="22" height="6" rx="2" fill="#c9973f"/>
<path d="M42 51H58L54.5 90Q50 94 45.5 90Z" fill="#2b140c" stroke="#c9973f" stroke-width=".9"/></g>`),

    drums: S(`<ellipse cx="50" cy="56" rx="29" ry="9" fill="#f6ead0" stroke="#c9973f" stroke-width="2"/>
<path d="M21 56V78C21 85 79 85 79 78V56C79 63 21 63 21 56Z" fill="#8b4a29" stroke="#c9973f" stroke-width="2"/>
<g fill="#c9973f"><rect x="29" y="62" width="3" height="16" rx="1"/><rect x="40" y="64" width="3" height="17" rx="1"/><rect x="48.5" y="64" width="3" height="18" rx="1"/><rect x="57" y="64" width="3" height="17" rx="1"/><rect x="68" y="62" width="3" height="16" rx="1"/></g>
<path d="M24 14L58 50M76 14L42 50" stroke="#e3b878" stroke-width="3.4" stroke-linecap="round"/>`)
  };

  const L = (w = 3) => `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const sect = {
    theory: S(`<g ${L()}><path d="M12 32H88M12 41H88M12 50H88M12 59H88M12 68H88"/><path d="M52 55V24C58 28 64 28 66 36"/></g><ellipse cx="46" cy="58" rx="7" ry="5" transform="rotate(-20 46 58)" fill="currentColor"/>`, "sym"),
    scales: S(`<g ${L(2.4)}><rect x="12" y="24" width="76" height="52" rx="3"/><path d="M33 24V76M54 24V76M75 24V76"/><path d="M12 33H88M12 42H88M12 50H88M12 58H88M12 67H88" stroke-width="1.2"/></g><g fill="currentColor"><circle cx="22" cy="42" r="4"/><circle cx="43" cy="33" r="4"/><circle cx="43" cy="58" r="4"/><circle cx="64" cy="50" r="4"/><circle cx="64" cy="67" r="4"/><circle cx="82" cy="33" r="4"/></g>`, "sym"),
    penta: S(`<g ${L(2.4)}><rect x="20" y="22" width="60" height="56" rx="3"/><path d="M50 22V78" /><path d="M20 31H80M20 40H80M20 49H80M20 58H80M20 67H80" stroke-width="1.2"/></g><g fill="currentColor"><circle cx="35" cy="31" r="4"/><circle cx="65" cy="31" r="4"/><circle cx="35" cy="40" r="4"/><circle cx="65" cy="40" r="4"/><circle cx="35" cy="49" r="4"/><circle cx="65" cy="49" r="4"/><circle cx="35" cy="58" r="4"/><circle cx="65" cy="58" r="4"/><circle cx="35" cy="67" r="4"/><circle cx="65" cy="67" r="4"/></g>`, "sym"),
    chords: S(`<g ${L(2.2)}><path d="M26 28H74" stroke-width="5"/><path d="M26 28V80M38 28V80M50 28V80M62 28V80M74 28V80"/><path d="M26 44H74M26 60H74M26 76H74" stroke-width="1.2"/></g><g fill="currentColor"><circle cx="44" cy="52" r="4.5"/><circle cx="56" cy="68" r="4.5"/><circle cx="68" cy="52" r="4.5"/></g><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="26" cy="19" r="3.4"/><circle cx="74" cy="19" r="3.4"/></g>`, "sym"),
    rhythm: S(`<g ${L()}><path d="M36 82L43 22H57L64 82Z"/><path d="M50 72L64 34"/><path d="M28 82H72"/></g><circle cx="60" cy="43" r="5" fill="currentColor"/>`, "sym"),
    bend: S(`<g ${L()}><path d="M14 76C42 76 60 64 68 34"/><path d="M56 40L68 28L80 40"/><path d="M14 84H86" stroke-width="1.6"/></g>`, "sym"),
    back: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5L8 12L15 19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    next: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5L16 12L9 19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  return { ...art, ...sect };
})();
