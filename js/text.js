// Cuts a passage into a short title and the rest, using only its own words.
// "Common mistake: copying others. They rest more." gives ["Common mistake", "Copying others. They rest more."]
export function split(text) {
  const t = String(text ?? '').trim(), label = /^([A-Z][^.:!?]{2,28}): (\S.*)$/s.exec(t);
  if (label) return [label[1], label[2][0].toUpperCase() + label[2].slice(1)];
  const first = /^(.+?[.!?])\s+(?=[A-Z0-9])/s.exec(t);
  return first ? [first[1], t.slice(first[0].length)] : [t, ''];
}
