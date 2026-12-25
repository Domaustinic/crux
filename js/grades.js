export const BOULDER = Array.from({ length: 18 }, (_, i) => `V${i}`);
export const SPORT = ['5.5', '5.6', '5.7', '5.8', '5.9',
  ...[10, 11, 12, 13, 14].flatMap(n => ['a', 'b', 'c', 'd'].map(l => `5.${n}${l}`))];

export const gradesFor = type => (type === 'sport' ? SPORT : BOULDER);
export const gradeIndex = (type, grade) => gradesFor(type).indexOf(grade);
export const gradeAt = (type, i) => {
  const g = gradesFor(type);
  return g[Math.max(0, Math.min(g.length - 1, Math.round(i)))];
};

// Approximate bouldering level of a sport climber, by sport grade index.
const SPORT_TO_V = [0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 7, 8, 8, 9, 10, 11];
export const boulderLevel = (type, i) => (type === 'sport' ? SPORT_TO_V[i] ?? 0 : i);

// One hue per grade, cool to hot: lime, green, teal, cyan, then violet, pink, red, orange.
// It skips the blue and amber used for Redpoint and Flash, so the two color codes never clash.
export function gradeHue(grade) {
  const list = String(grade).startsWith('V') ? BOULDER : SPORT, i = list.indexOf(grade), f = i / (list.length - 1);
  if (i < 0) return null;
  return Math.round(f < .4 ? 118 + (f / .4) * 97 : 290 + ((f - .4) / .6) * 112) % 360;
}
export const hue = grade => { const h = gradeHue(grade); return h === null ? '' : ` style="--h:${h}"`; };

export const STATUS = {
  flash: { label: 'Flash', send: true },
  redpoint: { label: 'Redpoint', send: true },
  project: { label: 'Project', send: false },
};
// A climb still waiting for review (an unsure import) counts toward nothing.
export const counted = c => !c.review;
export const isSend = c => counted(c) && !!STATUS[c.status]?.send;
