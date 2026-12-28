export const BOULDER = Array.from({ length: 18 }, (_, i) => `V${i}`);
export const SPORT = ['5.5', '5.6', '5.7', '5.8', '5.9',
  ...[10, 11, 12, 13, 14].flatMap(n => ['a', 'b', 'c', 'd'].map(l => `5.${n}${l}`))];

export const TYPES = { boulder: 'Bouldering', sport: 'Sport', trad: 'Trad' };
// Sport and trad are both roped and share one grade list.
export const isRope = type => type === 'sport' || type === 'trad';
export const gradesFor = type => (isRope(type) ? SPORT : BOULDER);
export const gradeIndex = (type, grade) => gradesFor(type).indexOf(grade);
export const gradeAt = (type, i) => {
  const g = gradesFor(type);
  return g[Math.max(0, Math.min(g.length - 1, Math.round(i)))];
};

// Approximate bouldering level of a sport climber, by sport grade index.
const SPORT_TO_V = [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 8, 9, 10, 11];
export const boulderLevel = (type, i) => (isRope(type) ? SPORT_TO_V[i] ?? 0 : i);

// One hue per grade, cool to hot: lime, green, teal, cyan, then violet, pink, red, orange. Steps are about even.
// It skips the blue and amber used for Redpoint and Flash, so the two color codes never clash.
export function gradeHue(grade) {
  const list = String(grade).startsWith('V') ? BOULDER : SPORT, i = list.indexOf(grade), f = i / (list.length - 1);
  if (i < 0) return null;
  return Math.round(f < .42 ? 108 + (f / .42) * 124 : 282 + ((f - .42) / .58) * 128) % 360;
}
export const hue = grade => { const h = gradeHue(grade); return h === null ? '' : ` style="--h:${h}"`; };

export const STATUS = {
  // Onsight: sent first try with no prior information. A flash is first try with some.
  onsight: { label: 'Onsight', tip: 'First try, no tips', send: true },
  flash: { label: 'Flash', tip: 'First try, with tips', send: true },
  redpoint: { label: 'Redpoint', tip: 'Sent after more tries', send: true },
  project: { label: 'Project', tip: 'Not sent yet', send: false },
};
// A climb still waiting for review (an unsure import) counts toward nothing.
export const counted = c => !c.review;
export const isSend = c => counted(c) && !!STATUS[c.status]?.send;
export const firstTry = c => c.status === 'onsight' || c.status === 'flash';
// A first-try send is one attempt and a redpoint at least two.
export const triesFor = (status, n) => (status === 'onsight' || status === 'flash' ? 1 : status === 'redpoint' ? Math.max(2, n) : n);
