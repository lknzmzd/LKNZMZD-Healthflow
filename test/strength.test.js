import test from 'node:test';import assert from 'node:assert/strict';import {validate,strengthStats} from '../public/model.js';
const entry={date:'2026-01-01',exercise:'Squat',sets:3,reps:8,kg:50};
test('validates strength and rejects fractional reps',()=>{assert.equal(validate('Strength',entry).kg,50);assert.throws(()=>validate('Strength',{...entry,reps:1.5}));assert.throws(()=>validate('Strength',{...entry,kg:-1}))});
test('aggregates case-insensitive exercise history and excludes future',()=>{const rows=[{...entry,module:'Strength'},{...entry,module:'Strength',exercise:'squat',kg:60},{...entry,module:'Strength',date:'2027-01-01',kg:100}];assert.deepEqual(strengthStats(rows,'2026-12-24'),[{exercise:'Squat',sets:6,reps:48,volume:2640,maxKg:60,entries:2}])});
test('routine validation',()=>assert.equal(validate('Routine',{date:'2026-01-01',title:'Push',exercises:'Bench press 3x8'}).title,'Push'));
