// Cuts a passage into a short title and the rest, using only its own words.
// "Common mistake: copying others. They rest more." gives ["Common mistake", "Copying others. They rest more."]
export function split(text) {
  const t = String(text ?? '').trim(), label = /^([A-Z][^.:!?]{2,28}): (\S.*)$/s.exec(t);
  if (label) return [label[1], label[2][0].toUpperCase() + label[2].slice(1)];
  const first = /^(.+?[.!?])\s+(?=[A-Z0-9])/s.exec(t);
  return first ? [first[1], t.slice(first[0].length)] : [t, ''];
}

// Library search: every word must be somewhere in the topic. Titles that hold the words come first, then keywords, then the text.
export function findTopics(topics, q) {
  const words = q.toLowerCase().split(/\s+/).filter(w => w.length > 1), has = (t, w) => t.toLowerCase().includes(w);
  if (!words.length) return [];
  const rank = t => (words.every(w => has(t.t, w)) ? 0 : words.some(w => has(t.t, w)) ? 1 : words.some(w => has(t.k, w)) ? 2 : 3);
  return topics.filter(t => words.every(w => has(`${t.t} ${t.k} ${t.cat} ${t.b.join(' ')}`, w))).sort((a, b) => rank(a) - rank(b));
}
