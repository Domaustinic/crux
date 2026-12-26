import { gradesFor, gradeIndex, isSend, counted, hue } from './grades.js';
import { fmt } from './dates.js';

const all = (sessions, type) => sessions.filter(s => s.type === type).flatMap(s => s.climbs.filter(counted).map(c => ({ ...c, date: s.date, location: s.location, sid: s.id })));

export function pyramid(sessions, type, goal, tape) {
  const list = gradesFor(type), sends = all(sessions, type).filter(isSend);
  if (!sends.length) return '';
  const count = {};
  for (const c of sends) { const r = (count[c.grade] ??= { onsight: 0, flash: 0, redpoint: 0 }); r[c.status]++; }
  const top = Math.max(...sends.map(c => gradeIndex(type, c.grade))), low = Math.min(...sends.map(c => gradeIndex(type, c.grade)));
  const from = Math.max(low, top - 8), max = Math.max(...Object.values(count).map(r => r.onsight + r.flash + r.redpoint));
  const rows = [];
  if (goal && gradeIndex(type, goal) > top) rows.push(`<div class="py-row goal"><span class="py-g open"${hue(goal)}>${goal}</span><span class="py-track"><i class="py-goal"></i></span><span class="py-n">Goal</span></div>`);
  for (let i = top; i >= from; i--) {
    const g = list[i], r = count[g] || { onsight: 0, flash: 0, redpoint: 0 }, n = r.onsight + r.flash + r.redpoint;
    const seg = k => (r[k] ? `<i class="${k}" style="flex:${r[k]}"></i>` : '');
    rows.push(`<button class="py-row" data-act="grade" data-g="${g}" data-type="${type}" aria-label="${g}: ${r.onsight ? `${r.onsight} onsighted, ` : ''}${r.flash} flashed, ${r.redpoint} redpointed"><span class="py-g"${hue(g)}>${g}</span><span class="py-track"><span class="py-bar" style="width:${n ? Math.max(4, (n / max) * 100) : 0}%">${seg('onsight')}${seg('flash')}${seg('redpoint')}</span></span><span class="py-n">${n}</span></button>`);
  }
  const rest = sends.filter(c => gradeIndex(type, c.grade) < from).length;
  return `<div class="pyramid">${rows.join('')}</div>${rest ? `<p class="fine">Plus ${rest} below ${list[from]}</p>` : ''}
  <div class="legend">${sends.some(c => c.status === 'onsight') ? '<span><i class="onsight"></i>Onsight</span>' : ''}<span><i class="flash"></i>Flash</span><span><i class="redpoint"></i>Redpoint</span></div>`;
}

export function trend(sessions, type) {
  const by = {};
  for (const c of all(sessions, type).filter(isSend)) {
    const m = c.date.slice(0, 7), i = gradeIndex(type, c.grade);
    by[m] = Math.max(by[m] ?? -1, i);
  }
  const months = Object.keys(by).sort().slice(-8);
  if (months.length < 2) return '';
  const vals = months.map(m => by[m]), lo = Math.min(...vals) - 1, hi = Math.max(...vals) + 1;
  const W = 340, H = 132, x = i => 24 + (i * (W - 48)) / (months.length - 1), y = v => 24 + ((hi - v) / (hi - lo)) * (H - 56);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const label = vals.map((v, i) => i === 0 || i === vals.length - 1 || v !== vals[i - 1]);
  return `<svg class="trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hardest send by month: ${months.map((m, i) => `${fmt(`${m}-01`, { month: 'long' })} ${gradesFor(type)[vals[i]]}`).join(', ')}">
    <line x1="12" x2="${W - 12}" y1="${H - 24}" y2="${H - 24}" class="axis"/>
    <polyline points="${pts.map(p => p.join()).join(' ')}" class="line"/>
    ${pts.map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="4.5" class="dot"${hue(gradesFor(type)[vals[i]])}/>${label[i] ? `<text x="${a}" y="${b - 11}" class="val">${gradesFor(type)[vals[i]]}</text>` : ''}<text x="${a}" y="${H - 7}">${fmt(`${months[i]}-01`, { month: 'short' })}</text>`).join('')}
  </svg>`;
}

// Breaks ties between equal grades: onsight, then flash, then redpoint.
const RANK = ['redpoint', 'flash', 'onsight'];
export function hardest(sessions, type) {
  return all(sessions, type).filter(isSend).sort((a, b) => gradeIndex(type, b.grade) - gradeIndex(type, a.grade) || RANK.indexOf(b.status) - RANK.indexOf(a.status) || b.date.localeCompare(a.date))[0];
}
export const climbsOf = all;
