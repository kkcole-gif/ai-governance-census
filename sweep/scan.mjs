// Full-text term search and quotation check for the January 2027 sweep. Run on <origin>/robots.txt.
const B = new URL('.', import.meta.url).href;
const T = /\b(gender\w*|sex|sexes|sexual\w*|sexis\w*|women|woman|lgbt\w*|transgender|non-?binary|harass\w*|title ix|intimate (?:image\w*|imagery)|non-?consensual\w*|nudity|nude\w*|deep ?-?fakes?|impersonat\w*|likeness\w*|companions?(?:hip)?)\b/gi;
const V = /(environmental(?:ly)?[ -](?:impact|cost|footprint|concern|effect|harm|consequence|sustainab|implication|toll|issue|responsib|friendl|ethic|damage|degrad|burden|justice)\w*|impacts? (?:on|to) the environment|carbon\b|greenhouse|emissions?\b|energy[ -](?:consum|use|usage|intensive|demand|cost|efficien)\w*|(?:consum|us)(?:e|es|ing|ption) (?:\w+ ){0,4}(?:energy|electricity|water)\b|water (?:consum|use|usage)\w*|electricity|climate change)/gi;
const A = /\b(AI|A\.I\.|GenAI|[Aa]rtificial [Ii]ntelligence|[Cc]hat ?GPT|Copilot|Gemini|[Cc]hatbots?|[Ll]arge [Ll]anguage|LLMs?|[Gg]enerative|[Dd]eep ?-?[Ff]akes?|[Mm]achine [Ll]earning)\b/;
const sq = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const to = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), ms))]);
async function text(u) {
  const g = u.match(/docs\.google\.com\/document\/d\/([^/]+)/); if (g) u = `https://docs.google.com/document/d/${g[1]}/export?format=txt`;
  const r = await to(fetch(u, {credentials: 'omit'}), 20000); const ct = r.headers.get('content-type') || '';
  if (!r.ok) return {s: r.status};
  if (/pdf/.test(ct) || /\.pdf($|\?)/i.test(u) && !/html/.test(ct)) {
    const P = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');
    P.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
    const d = await to(P.getDocument({data: await r.arrayBuffer(), isEvalSupported: false}).promise, 25000); let t = '';
    for (let i = 1; i <= d.numPages; i++) t += (await (await d.getPage(i)).getTextContent()).items.map(x => x.str + (x.hasEOL ? ' ' : '')).join('') + ' ';
    return {s: 'pdf', t, f: t};
  }
  if (/officedocument|msword|octet|zip/.test(ct)) {
    const Z = await import('https://cdn.jsdelivr.net/npm/fflate@0.8.2/esm/browser.js');
    const x = Z.unzipSync(new Uint8Array(await r.arrayBuffer()), {filter: f => f.name === 'word/document.xml'})['word/document.xml'];
    const t = x ? new TextDecoder().decode(x).replace(/<\/w:p>/g, ' ').replace(/<[^>]+>/g, '') : ''; return {s: 'docx', t, f: t};
  }
  const h = await r.text(); if (!/html/.test(ct)) return {s: 'txt', t: h, f: h};
  const D = new DOMParser().parseFromString(h, 'text/html'); D.querySelectorAll('script,style,noscript,svg,template').forEach(e => e.remove());
  D.querySelectorAll('br,p,li,div,td,h1,h2,h3,h4,h5').forEach(e => e.append(' '));
  const f = D.body ? D.body.textContent : '';
  D.querySelectorAll('nav,footer,header,aside,[role=navigation],[role=contentinfo],[role=banner]').forEach(e => e.remove());
  D.querySelectorAll('div,section,ul').forEach(e => { if (/(^|[ _-])(nav|navbar|menu|footer|breadcrumbs?|sidebar)([ _-]|$)/i.test(e.className) && e.textContent.length < 6000) e.remove(); });
  let t = (D.querySelector('main') || D.body || {textContent: ''}).textContent; if (t.length < 400 && D.body) t = D.body.textContent; if (t.trim().length < 400) t = f;
  return {s: r.redirected ? 'ok>' + r.url.slice(0, 90) : 'ok', t, f};
}
function hits(t, rx, far) {
  const o = []; let last = -999;
  for (const m of t.matchAll(rx)) {
    const near = m.index - last < 200; last = m.index; if (near) continue;
    const c = t.slice(Math.max(0, m.index - 260), m.index + m[0].length + 260);
    if (!A.test(c)) { far.add(m[0].toLowerCase()); continue; }
    if (/^compan/i.test(m[0]) && /AI[- ]Companion|Zoom|Companion (site|guide|document|resource|website|page|report|to)/i.test(c)) continue;
    o.push('[' + m[0] + '] ' + t.slice(Math.max(0, m.index - 130), m.index + m[0].length + 130));
  }
  return o;
}
export default async function () {
  const here = location.host.toLowerCase(), alt = here.startsWith('www.') ? here.slice(4) : 'www.' + here; let J = [], host = here; const out = [];
  for (const h of [here, alt]) { let k = 0; for (const c of h) k = (k * 31 + c.charCodeAt(0)) % 64; J = (await (await fetch(`${B}t/${k}.json`)).json())[h] || []; if (J.length) { host = h; break; } }
  if (host !== here) J = J.map(([r, u, q, n]) => [r, u.replace('://' + host, '://' + here), q, n]);
  const one = async ([row, u, q, need]) => {
    try {
      const x = await text(u.replace(/^https?:/, location.protocol)); if (!x.t && !x.f) return out.push(`${row}|${x.s}|0`);
      const t = x.t.replace(/\s+/g, ' ').trim(), f = sq(x.f); const parts = q.split(/\u2026|\.\.\.|\[[^\]]*\]/).map(sq).filter(s => s.length > 12);
      const Q = !parts.length ? '-' : parts.every(p => f.includes(p)) ? 'Y' : 'N'; if (!need) return out.push(`${row}|${x.s}|${t.length}|q${Q}`);
      const a = new Set(), b = new Set(); const g = hits(t, T, a), e = hits(t, V, b); const ai = A.test(t) ? '' : '|noAI';
      out.push(`${row}|${x.s}|${t.length}|q${Q}${ai}` + (g.length ? '|G ' + g.slice(0, 5).join(' // ') : '') + (e.length ? '|E ' + e.slice(0, 3).join(' // ') : '') + (a.size ? '|far ' + [...a].slice(0, 8) : ''));
    } catch (e) { out.push(`${row}|ERR ${String(e.message).slice(0, 40)}`); }
  };
  for (let i = 0; i < J.length; i += 4) await Promise.all(J.slice(i, i + 4).map(one));
  return `${host} ${J.length}\n` + out.join('\n');
}
