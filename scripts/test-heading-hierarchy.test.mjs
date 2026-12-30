import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('home and future project pages have a logical heading hierarchy', async () => {
	for (const locale of ['en', 'de']) {
		for (const page of ['index.html', 'zukunft/index.html']) {
			const path = `dist/${locale}/${page}`;
			const html = await readFile(path, 'utf8');
			const headings = [...html.matchAll(/<h([1-6])(?:\s[^>]*)?>/gi)].map((match) => Number(match[1]));
			assert.equal(headings[0], 1, `${path} must start with an H1`);
			assert.ok(headings.includes(2), `${path} must have H2 sections`);
			for (let i = 1; i < headings.length; i++) {
				assert.ok(headings[i] <= headings[i - 1] + 1, `${path} skips a heading level`);
			}
		}
	}
});
