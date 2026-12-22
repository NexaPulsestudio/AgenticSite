import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPathHref, parsePathRoute } from './router';

test('parsePathRoute maps the site root to home', () => {
  assert.deepEqual(parsePathRoute('/'), { page: 'home' });
  assert.deepEqual(parsePathRoute('/AgenticSite/', '/AgenticSite/'), { page: 'home' });
});

test('parsePathRoute resolves public pages and documentation articles', () => {
  assert.deepEqual(parsePathRoute('/features/'), { page: 'features' });
  assert.deepEqual(parsePathRoute('/how-it-works/'), { page: 'how-it-works' });
  assert.deepEqual(parsePathRoute('/download/'), { page: 'download' });
  assert.deepEqual(parsePathRoute('/releases/'), { page: 'releases' });
  assert.deepEqual(parsePathRoute('/faq/'), { page: 'faq' });
  assert.deepEqual(parsePathRoute('/docs/video-understanding/'), {
    page: 'docs',
    docSlug: 'video-understanding',
  });
});

test('parsePathRoute resolves known error routes and unknown paths', () => {
  assert.deepEqual(parsePathRoute('/errors/503/'), { page: 'error', errorCode: 503 });
  assert.deepEqual(parsePathRoute('/not-a-real-page/'), { page: 'error', errorCode: 404 });
});

test('buildPathHref returns crawlable GitHub Pages paths', () => {
  assert.equal(buildPathHref('home'), '/');
  assert.equal(buildPathHref('download'), '/download/');
  assert.equal(buildPathHref('docs', 'first-launch'), '/docs/first-launch/');
  assert.equal(buildPathHref('error', '503'), '/errors/503/');
});
