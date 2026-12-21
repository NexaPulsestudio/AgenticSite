import test from 'node:test';
import assert from 'node:assert/strict';
import {
  findDocBySlug,
  getAdjacentArticles,
  searchDocumentation,
  type DocArticle,
} from './docsSearch';

const SAMPLE_DOCS: DocArticle[] = [
  {
    slug: 'introduction-to-agentic',
    title: 'Introduction to Agentic',
    categoryId: 'getting-started',
    categoryTitle: 'Getting Started',
    summary: 'Overview of the Agentic Systems desktop environment.',
    sections: [
      {
        heading: 'Core Purpose',
        paragraphs: [
          'Agentic Systems coordinates autonomous agents inside a local project workspace.',
        ],
      },
    ],
  },
  {
    slug: 'video-understanding',
    title: 'Video understanding',
    categoryId: 'multimodal',
    categoryTitle: 'Multimodal Capabilities',
    summary: 'Analyze video frame sequences and timestamps.',
    sections: [
      {
        heading: 'Frame Sequences',
        paragraphs: [
          'Video understanding extracts ordered frame sequences paired with precise timestamps.',
        ],
      },
    ],
  },
  {
    slug: 'security-and-permissions',
    title: 'Security and permissions',
    categoryId: 'tools-permissions',
    categoryTitle: 'Tools and Permissions',
    summary: 'Control file writes and command execution approvals.',
    sections: [
      {
        heading: 'Approval Rules',
        paragraphs: [
          'Users decide which commands and file scopes agents may run.',
        ],
      },
    ],
  },
];

test('searchDocumentation prioritizes title matches and supports multi-word queries', () => {
  const results = searchDocumentation(SAMPLE_DOCS, 'video timestamps');
  assert.equal(results.length, 1);
  assert.equal(results[0].article.slug, 'video-understanding');
});

test('searchDocumentation returns empty array for blank query', () => {
  assert.deepEqual(searchDocumentation(SAMPLE_DOCS, '   '), []);
});

test('getAdjacentArticles returns previous and next articles accurately', () => {
  const middle = getAdjacentArticles(SAMPLE_DOCS, 'video-understanding');
  assert.equal(middle.previous?.slug, 'introduction-to-agentic');
  assert.equal(middle.next?.slug, 'security-and-permissions');

  const first = getAdjacentArticles(SAMPLE_DOCS, 'introduction-to-agentic');
  assert.equal(first.previous, null);
  assert.equal(first.next?.slug, 'video-understanding');
});

test('findDocBySlug falls back to first article on unknown slug', () => {
  const doc = findDocBySlug(SAMPLE_DOCS, 'non-existent');
  assert.equal(doc.slug, 'introduction-to-agentic');
});
