// Matching for the blog search box. It looks only at each article's title,
// summary, topic and tags. Every meaningful word typed must be found.
const FILLER = new Set('a an and are at be can do does for from how i in is it my of on or the to what when why will with you your about get have long many me much need should some that there this'.split(' '));
// Nearly every article is about these, so they only count when typed alone.
const BROAD = new Set(['tooth', 'teeth', 'dental', 'dentist', 'temple', 'tx']);

function stem(word: string): string {
  if (word === 'teeth') return 'tooth';
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

const words = (text: string) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').split(/[^a-z0-9]+/).filter(Boolean);

/** What gets stored on each article for searching. */
export const indexFor = (...parts: string[]) => [...new Set(parts.flatMap(words).map(stem))].join(' ');

export function matches(index: string, query: string): boolean {
  const typed = words(query);
  const useful = typed.filter((w) => !FILLER.has(w));
  const specific = useful.filter((w) => !BROAD.has(w));
  const terms = (specific.length ? specific : useful.length ? useful : typed).map(stem);
  const stored = index.split(' ');
  return terms.every((term) => stored.some((word) => word.startsWith(term)));
}
