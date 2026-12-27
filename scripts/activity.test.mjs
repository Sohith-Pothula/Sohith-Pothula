import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { calendar, recentMonths, render } from './activity.mjs';

test('join counts to days by ID including zero, singular and plural', () => {
  const html = `
    <td data-date="2026-07-10" id="b" data-level="1"></td>
    <td id="a" data-date="2026-07-03" data-level="4"></td>
    <td data-level="0" id="c" data-date="2026-07-04"></td>
    <tool-tip for="a">11 contributions on July 3rd.</tool-tip>
    <tool-tip for="c">No contributions on July 4th.</tool-tip>
    <tool-tip for="b">1 contribution on July 10th.</tool-tip>`;
  assert.deepEqual([...calendar(html).entries()].sort(), [
    ['2026-07-03', 11], ['2026-07-04', 0], ['2026-07-10', 1],
  ]);
  assert.throws(() => calendar(html.replace('for="c"', 'for="other"')), /inconsistent/);
  assert.throws(() => calendar('<html></html>'), /no calendar/);
});

test('six months cross years, include leap day and stop at the last available day', async () => {
  const days = new Map();
  for (let t = Date.UTC(2023, 8, 1); t <= Date.UTC(2024, 2, 5); t += 86_400_000) {
    days.set(new Date(t).toISOString().slice(0, 10), 1);
  }
  const months = recentMonths(days);
  assert.deepEqual(months.map(m => m.total), [31, 30, 31, 31, 29, 5]);
  const template = await readFile(new URL('./panels.svg', import.meta.url), 'utf8');
  const chart = render(months, template);
  assert.match(chart, /OCT 2023 – MAR 2024/);
  assert.match(chart, /157 CONTRIBUTIONS/);
  assert.doesNotMatch(chart, /NaN|undefined|\{\{|<!-- bars -->/);
  const empty = render(months.map(m => ({ ...m, total: 0 })), template);
  assert.match(empty, /0 CONTRIBUTIONS/);
  assert.doesNotMatch(empty, /NaN|fill="url\(#power\)"/);
  days.delete('2024-02-29');
  assert.throws(() => recentMonths(days), /gap/);
});
