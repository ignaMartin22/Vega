import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync, existsSync} from 'node:fs';
import {hashRecord} from '@vega/shared';
import {monthlySeries, frameForMeasurement, type EvolutionResult} from './evolution';
const directory = new URL('../../public/demo/', import.meta.url);
const data: EvolutionResult = JSON.parse(readFileSync(new URL('result.json',directory),'utf8'));
test('prepared real analysis keeps all records and exactly one missing analysis window', () => {
  const slots=monthlySeries(data.measurements,data.period);
  assert.equal(slots.length,36);
  assert.equal(slots.filter(slot=>slot.measurement).length,35);
  assert.equal(slots.filter(slot=>!slot.measurement).length,1);
  assert.equal(new Set(slots.flatMap(slot=>slot.measurement ? [slot.measurement.dataHash] : [])).size,35);
  for(const {dataHash,...record} of data.measurements) assert.equal(hashRecord(record),dataHash);
});
test('every prepared measurement has matching area image and quality; salar only matches its own acquisition', () => {
  for(const row of data.measurements){
    assert.ok(frameForMeasurement(data.frames,row.dataHash));
    const quality=data.provenance.find(entry=>entry.dataHash===row.dataHash)!;
    assert.ok(quality);
    assert.equal(quality.validFraction,row.validPixels/quality.totalPixels);
  }
  assert.equal(data.measurements.filter(row => frameForMeasurement(data.salarFrames ?? [],row.dataHash)).length,31);
  for(const frame of [...data.frames,...data.salarFrames ?? []]) {
    assert.match(frame.imageUrl,/^demo\/assets\/\d+-\d+\.png$/);
    assert.ok(existsSync(new URL(frame.imageUrl.replace(/^demo\//,''),directory)));
    assert.ok(frame.bbox[2]>frame.bbox[0] && frame.bbox[3]>frame.bbox[1]);
  }
});
test('calendar series preserves an absent month without inventing a zero',()=>{
  const rows=[{timestamp:Date.parse('2024-01-15')/1000},{timestamp:Date.parse('2024-03-15')/1000}];
  const slots=monthlySeries(rows);
  assert.equal(slots.length,3);assert.equal(slots[1].measurement,null);
});
test('custom periods follow backend end-anchored windows and clamp leap month boundaries',()=>{
  const rows=[{timestamp:Date.parse('2024-02-28T12:00:00Z')/1000},{timestamp:Date.parse('2024-02-29T12:00:00Z')/1000}];
  const slots=monthlySeries(rows,{from:'2024-01-15T00:00:00Z',to:'2024-03-31T00:00:00Z'});
  assert.deepEqual(slots.map(slot=>slot.month),['2024-01-15','2024-01-31','2024-02-29']);
  assert.equal(slots[0].measurement,null);
  assert.equal(slots[1].measurement,rows[0]);
  assert.equal(slots[2].measurement,rows[1]);
});
