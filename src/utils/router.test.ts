import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHashHref, parseHashRoute } from './router';

test('parseHashRoute maps empty and root hashes to home', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/'), { page: 'home' });
});

test('parseHashRoute resolves top-level and documentation article slugs', () => {
  assert.deepEqual(parseHashRoute('#/features'), { page: 'features' });
  assert.deepEqual(parseHashRoute('#/how-it-works'), { page: 'how-it-works' });
  assert.deepEqual(parseHashRoute('#/download'), { page: 'download' });
  assert.deepEqual(parseHashRoute('#/releases'), { page: 'releases' });
  assert.deepEqual(parseHashRoute('#/faq'), { page: 'faq' });
  assert.deepEqual(parseHashRoute('#/community'), { page: 'community' });
  assert.deepEqual(parseHashRoute('#/docs/video-understanding'), {
    page: 'docs',
    docSlug: 'video-understanding',
  });
});

test('buildHashHref formats GitHub Pages-compatible hash links', () => {
  assert.equal(buildHashHref('home'), '#/');
  assert.equal(buildHashHref('download'), '#/download');
  assert.equal(
    buildHashHref('docs', 'first-launch'),
    '#/docs/first-launch',
  );
});
