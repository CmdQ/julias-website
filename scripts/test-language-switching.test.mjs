import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const base = process.env.TEST_BASE ?? '';
const root = await readFile('dist/index.html', 'utf8');

function redirectFor(languages, language) {
	const scripts = [...root.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\b[^>]*>/gi)];
	const script = scripts.find((match) => match[1].includes('navigator.language'));
	assert.ok(script, 'root page must detect the browser language');

	let destination;
	runInNewContext(script[1], {
		navigator: { languages, language },
		window: { location: { replace: (url) => { destination = url; } } },
	});
	return destination;
}

test('root selects the first supported browser language', () => {
	assert.equal(redirectFor(['fr-FR', 'de-AT', 'en-US']), `${base}/de/`);
	assert.equal(redirectFor(['en-GB', 'de-DE']), `${base}/en/`);
	assert.equal(redirectFor(['DE-ch']), `${base}/de/`);
});

test('root falls back to English when no browser language is supported', () => {
	assert.equal(redirectFor(['fr-FR', 'es']), `${base}/en/`);
	assert.equal(redirectFor([]), `${base}/en/`);
	assert.equal(redirectFor(undefined, 'de-DE'), `${base}/de/`);
});

test('root provides both languages without JavaScript', () => {
	assert.doesNotMatch(root, /<meta\s+http-equiv=["']refresh/i);
	assert.match(root, new RegExp(`href=["']${base}/en/["']`));
	assert.match(root, new RegExp(`href=["']${base}/de/["']`));
});

test('explicit language pages do not detect or redirect languages', async () => {
	for (const locale of ['en', 'de']) {
		for (const page of ['index.html', 'about/index.html']) {
			const html = await readFile(`dist/${locale}/${page}`, 'utf8');
			assert.match(html, new RegExp(`<html\\b[^>]*\\blang=["']${locale}["']`, 'i'));
			assert.doesNotMatch(html, /navigator\.languages?\b|<meta\s+http-equiv=["']refresh/i);
		}
	}
});
