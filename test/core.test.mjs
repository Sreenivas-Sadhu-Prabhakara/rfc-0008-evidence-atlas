import test from 'node:test';
import assert from 'node:assert/strict';
import {PAGES, SOURCE_SHA256, filterPages, togglePage, exportWorksheet} from '../core.mjs';

test('archive covers every physical page and keeps both diagrams', () => {
  assert.deepEqual(PAGES.map(p => p.page), [1,2,3,4,5,6,7,8,9,10,11,12]);
  assert.deepEqual(filterPages('', 'diagrams').map(p => p.page), [11,12]);
  assert.match(PAGES[10].note, /terminal handler/); assert.match(PAGES[11].note, /16-bit/);
});
test('word searches are case-insensitive and require every word', () => {
  assert.deepEqual(filterPages('  FILE   consent ').map(p => p.page), []);
  assert.deepEqual(filterPages('parallel file').map(p => p.page), [8]);
  assert.ok(filterPages('CHECKSUM').length > 1);
  assert.equal(filterPages('nonexistentword').length, 0);
});
test('section and legibility filters intersect instead of replacing search', () => {
  assert.deepEqual(filterPages('control', 'connections', 'partial').map(p => p.page), [10]);
  assert.equal(filterPages('', 'front', 'partial').length, 0);
  assert.equal(filterPages('').length, 12);
});
test('unknown filters and nontext queries are rejected', () => {
  assert.throws(() => filterPages(3), TypeError);
  assert.throws(() => filterPages('', 'wrong'), RangeError);
  assert.throws(() => filterPages('', 'all', 'certain'), RangeError);
});
test('selection toggles without mutation or duplicate page entries', () => {
  const a = [2,12], b = togglePage(a, 1);
  assert.deepEqual(b, [1,2,12]); assert.deepEqual(a, [2,12]);
  assert.deepEqual(togglePage(b, 2), [1,12]);
  for (const page of [0,13,1.5,'1']) assert.throws(() => togglePage([], page), RangeError);
});
test('worksheet sorts pages and retains selections outside any active filter', () => {
  const selected = [12,1]; filterPages('', 'diagrams');
  const output = exportWorksheet(selected, 'Check the grid lines.');
  assert.ok(output.indexOf('## PDF page 1 —') < output.indexOf('## PDF page 12 —'));
  assert.match(output, /rfc8.pdf#page=12/); assert.match(output, /rfc8.pdf#page=1\)/);
  assert.match(output, new RegExp(SOURCE_SHA256)); assert.match(output, /Personal observations — not RFC evidence/);
  assert.match(output, /UNKNOWN/); assert.match(output, /not a recovered transcript/);
});
test('empty, duplicate, invalid selections and oversized notes are rejected', () => {
  for (const list of [[], [1,1], [0], [13], ['1'], null]) assert.throws(() => exportWorksheet(list), RangeError);
  assert.throws(() => exportWorksheet([1], 'x'.repeat(6001)), RangeError);
  assert.throws(() => exportWorksheet([1], {}), RangeError);
  assert.ok(exportWorksheet([1], 'x'.repeat(6000)).length > 6000);
});
test('personal markup cannot become an active HTML tag or Markdown link', () => {
  const output = exportWorksheet([12], '<script>alert(1)</script>\n[link](https://example.com)\n# Claimed specification');
  assert.ok(!output.includes('<script>')); assert.ok(!output.includes('\n# Claimed specification'));
  assert.ok(output.includes('&lt;script&gt;')); assert.ok(output.includes('\\[link\\]'));
  assert.ok(output.includes('\n> \\# Claimed specification'));
});
test('immutable source notes cannot be accidentally rewritten', () => {
  assert.throws(() => { PAGES[0].note = 'changed'; }, TypeError);
  assert.throws(() => PAGES.push({page: 13}), TypeError);
});
