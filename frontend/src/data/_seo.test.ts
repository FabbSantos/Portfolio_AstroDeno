import { describe, expect, it } from 'vitest';
import { clampDescription } from './seo';
import { templates } from './templates';

describe('clampDescription', () => {
	it('keeps a short text as written', () => {
		expect(clampDescription('Site, sistema e IA.')).toBe('Site, sistema e IA.');
	});
	it('keeps only the whole sentences that fit', () => {
		const text = `${'a'.repeat(80)}. ${'b'.repeat(60)}. ${'c'.repeat(60)}.`;
		expect(clampDescription(text)).toBe(`${'a'.repeat(80)}. ${'b'.repeat(60)}.`);
	});
	it('does not break a price at its dot', () => {
		const opener = `Sai por R$ 1.000 no template, ${'com tudo '.repeat(8)}incluso.`;
		expect(clampDescription(`${opener} ${'x'.repeat(200)}.`)).toBe(opener);
	});
	it('cuts one long sentence at a word', () => {
		const out = clampDescription(Array(60).fill('palavra').join(' '));
		expect(out.length).toBeLessThanOrEqual(160);
		expect(out.endsWith('palavra…')).toBe(true);
	});
	it('fits every template lead in every language', () => {
		for (const tpl of templates)
			for (const lead of Object.values(tpl.lead)) {
				const out = clampDescription(lead);
				expect(out.length).toBeGreaterThanOrEqual(80);
				expect(out.length).toBeLessThanOrEqual(160);
			}
	});
});
