import { strict as assert } from 'node:assert';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

test('the bio URL opens the German links page', () => {
	const path = 'dist/links/index.html';
	assert.ok(existsSync(path), 'the /links/ page must be built');
	assert.match(readFileSync(path, 'utf8'), /http-equiv="refresh"[^>]+url=\/de\/links\//);
});

for (const [locale, otherLocale] of [['de', 'en'], ['en', 'de']]) {
	test(`the ${locale} links page has the requested links and language switch`, () => {
		const path = `dist/${locale}/links/index.html`;
		assert.ok(existsSync(path), `the /${locale}/links/ page must be built`);
		const html = readFileSync(path, 'utf8');
		assert.match(html, new RegExp(`<html[^>]+lang="${locale}"`));
		const links = [
			'https://greenwire.greenpeace.de/wirnachten',
			'https://learn4change.greenpeace.de/catalog/view/course/id/1267/title/Fr%C3%BChlingsakademie%202027%20%E2%80%93%20Hoffnung%20ins%20Gespr%C3%A4ch%20bringen%20(online)',
			'https://www.linkedin.com/in/julia-salomon-1b923726b/',
		];
		let previous = -1;
		for (const link of links) {
			const index = html.indexOf(`href="${link}"`);
			assert.ok(index > previous, `${link} must appear in the requested order`);
			previous = index;
		}
		assert.doesNotMatch(html, /href="https:\/\/learn4change\.greenpeace\.de\/catalog\/view\/course\/id\/1100"/);
		if (locale === 'en') {
			assert.ok(html.includes('Wirnachten – a winter short story (in German)'));
			assert.ok(html.includes('Spring Academy 2027 – Bringing hope into conversation (online, in German)'));
		}
		assert.match(html, new RegExp(`href="/${otherLocale}/links/"`));
		assert.doesNotMatch(html, /<nav\b/);
		assert.doesNotMatch(html, /<script\b/);
	});

	test(`the ${locale} menu does not include the bio page`, () => {
		const html = readFileSync(`dist/${locale}/index.html`, 'utf8');
		const nav = html.match(/<nav\b[\s\S]*?<\/nav>/);
		assert.ok(nav, 'the main navigation must exist');
		assert.doesNotMatch(nav[0], new RegExp(`href="/${locale}/links/`));
	});
}
