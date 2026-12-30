/**
 * Meta description length. Search results cut a description at about 160 characters,
 * so a longer one is trimmed here to the whole sentences that fit (or, when those say
 * too little, at a word). The text on the
 * page stays as written; only the <meta> tags get the short version.
 */
export const META_DESCRIPTION_MAX = 160;

export function clampDescription(text: string, max = META_DESCRIPTION_MAX): string {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (clean.length <= max) return clean;
	// Sentences end at . ! ? followed by a space (so "R$ 1.000" and "3.5" stay whole).
	const sentences = clean.split(/(?<=[.!?])\s+/);
	let out = '';
	for (const s of sentences) {
		const next = out ? `${out} ${s}` : s;
		if (next.length > max) break;
		out = next;
	}
	// Enough said in whole sentences: keep them.
	if (out.length >= 80) return out;
	// Otherwise (a short opener, or one long sentence): cut at the last word that fits.
	const cut = clean.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:]$/, '')}…`;
}
