import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calendar, timeline, render } from './activity.mjs';

test('join counts to days by ID including zero, singular and plural', () => {
  const html = `
    <td data-date="2026-07-10" id="b" data-level="1"></td>
    <td id="a" data-date="2026-07-03" data-level="4"></td>
    <td data-level="0" id="c" data-date="2026-07-04"></td>
    <tool-tip for="a">11 contributions on July 3rd.</tool-tip>
    <tool-tip for="c">No contributions on July 4th.</tool-tip>
    <tool-tip for="b">1 contribution on July 10th.</tool-tip>`;
  assert.deepEqual([...calendar(html)].map(([k,v])=>[k,v.count]).sort(), [
    ['2026-07-03', 11], ['2026-07-04', 0], ['2026-07-10', 1],
  ]);
  assert.throws(() => calendar(html.replace('for="c"', 'for="other"')), /inconsistent/);
  assert.throws(() => calendar('<html></html>'), /no calendar/);
});

function year() {
  return new Map(Array.from({length: 366}, (_, i) => [
    new Date(Date.UTC(2024, 0, i + 1)).toISOString().slice(0,10), {count: 0, level: 0}
  ]));
}

test('leap day, week boundaries, peak, streak and web swings', () => {
  const days=year();
  for(const date of ['2024-02-28','2024-02-29','2024-03-01']) {
    days.set(date,{count:1,level:1});
  }
  days.set('2024-12-31',{count:7,level:4});
  const {points,active,peak,longest}=timeline(days);
  assert.equal(active,4);
  assert.equal(longest,3);
  assert.equal(peak,7);
  assert.equal(points[0].weekday,1);
  assert.equal(points[6].week,1);
  const svg=render(days,10);
  assert.match(svg,/10 contributions/);
  assert.match(svg,/animateMotion/);
  assert.equal(svg.match(/class="day"/g).length,366);
  assert.equal(svg.match(/class="power"/g).length,4);
  assert.doesNotMatch(svg,/NaN|undefined/);
  days.delete('2024-02-29');
  assert.throws(()=>timeline(days),/gap/);
});
test('desktop and phone charts preserve every date, including the 53rd week', () => {
  const days=year();
  days.set('2024-12-31',{count:3, level:2});
  days.set('2024-01-01',{count:1, level:1});
  const desktop=render(days,4), phone=render(days,4,true);
  const dates=svg=>[...svg.matchAll(/<title>(\d{4}-\d\d-\d\d · \d+)<\/title>/g)].map(m=>m[1]);
  assert.deepEqual(dates(phone), dates(desktop));
  assert.equal(dates(phone).length, 366);
  assert.match(phone, /viewBox="0 0 720 799"/);
  assert.match(desktop, /viewBox="0 0 1200 549"/);
  assert.doesNotMatch(phone,/NaN|undefined/);
  for (const svg of [desktop, phone]) {
    const positions = [...svg.matchAll(/translate\(([\d.]+ [\d.]+)\)"><title>/g)].map(m=>m[1]);
    assert.equal(new Set(positions).size,366);
  }
});
test('no invented events on empty calendars, reject partial data', () => {
  const days=year();
  assert.doesNotMatch(render(days,0),/animateMotion|NaN|undefined/);
  assert.throws(()=>timeline(new Map()),/Incomplete/);
});

test('swings use real days, alternate rows on mobile and omit the date range', () => {
  const days = year();
  days.set('2024-01-18',{count:2,level:2});
  days.set('2024-10-01',{count:1,level:1});
  for(const mobile of [false,true]) {
    const svg=render(days,3,mobile);
    assert.match(svg, /<title id="title">Multiverse of Contribution · 3 contributions/);
    assert.equal(svg.match(/class="caught"/g).length,2);
    assert.equal(svg.match(/class="swing"/g).length,mobile ? 2 : 1);
    assert.doesNotMatch(svg, /class="trail"|class="traveller"|, 2024|NaN|undefined/);
    for (const [,v,t] of svg.matchAll(/<animate [^>]*values="([^"]+)" keyTimes="([^"]+)"/g)) {
      const frames=t.split(';').map(Number);
      assert.equal(frames.length,v.split(';').length);
      assert.equal(frames[0],0);
      assert.equal(frames.at(-1),1);
      assert.ok(frames.slice(1).every((n,i)=>n>frames[i]));
    }
  }
});
