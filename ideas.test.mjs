import assert from 'node:assert/strict';
import test from 'node:test';
import { FORMATS, IDEA_TOOLS, IDEAS, NICHES, findIdeas } from './ideas.mjs';

const titles = (found) => found.ideas.map((idea) => idea.title);

test('no arguments lists every idea', () => {
  assert.equal(findIdeas({}).ideas.length, IDEAS.length);
  assert.equal(findIdeas().ideas.length, IDEAS.length);
});

test('a niche and a format narrow the list, in any letter case', () => {
  assert.deepEqual(titles(findIdeas({ niche: 'travel' })), [
    'A small town weekend for under one day of leave',
    'Packing for a hill trip in one tote bag',
  ]);
  assert.deepEqual(titles(findIdeas({ niche: 'Fashion', format: ' carousel ' })), [
    'Styling a plain white shirt for a whole week',
  ]);
});

test('a word outside the library is an error the model can read and correct', () => {
  const found = findIdeas({ niche: 'gaming' });
  assert.match(found.error, /^niche must be one of /);
  assert.match(findIdeas({ format: 42 }).error, /^format must be one of /);
});

test('the tool offers exactly the niches and formats of the library', () => {
  const { properties } = IDEA_TOOLS[0].inputSchema;
  assert.deepEqual(properties.niche.enum, NICHES);
  assert.deepEqual(properties.format.enum, FORMATS);
  for (const niche of NICHES) {
    assert.ok(findIdeas({ niche }).ideas.length > 0, niche);
  }
});
