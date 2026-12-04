import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('landing page renders core sections', () => {
  const html = readFileSync('index.html', 'utf8');
  for (const section of ['hero', 'features', 'pricing', 'footer']) {
    assert.ok(html.includes(`id="${section}"`), `missing ${section}`);
  }
});
