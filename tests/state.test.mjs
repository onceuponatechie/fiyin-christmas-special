import test from 'node:test';import assert from 'node:assert/strict';
import * as S from '../dist/js/state.js';import {LEVELS,GIFTS,RADIO,DATES,KICK} from '../dist/js/content.js';
test('points add up to 1000',()=>{assert.equal(S.TOTAL,1000);assert.equal(S.racePoints(1,20),450);assert.equal(S.kickPoints(5),300);assert.equal(S.codePoints([0,0,0]),150)});
test('levels open strictly in order',()=>{const s=S.fresh();LEVELS.forEach((l,i)=>{assert.equal(S.current(s),i);if(LEVELS[i+1]){assert.equal(S.unlocked(s,i+1),false);assert.equal(S.finish(s,LEVELS[i+1].id),false)}assert.ok(S.finish(s,l.id))});assert.equal(S.current(s),-1)});
test('gifts depend on points, dates do not',()=>{assert.equal(S.giftFor(0).id,'surprise');assert.equal(S.giftFor(450).id,'mono');assert.equal(S.giftFor(799).id,'mono');assert.equal(S.giftFor(800).id,'watch');const s=S.fresh();s.date=2;assert.equal(S.total(s),0);assert.ok(GIFTS.every((g,i)=>!i||g.min>GIFTS[i-1].min))});
test('a rematch can only improve the score',()=>{const s=S.fresh();S.score(s,'race',300);S.score(s,'race',200);assert.equal(s.pts.race,300)});
test('one rematch each',()=>{const s=S.fresh();assert.ok(S.canRetry(s,'race'));s.tries.race=1;assert.ok(S.canRetry(s,'race'));s.tries.race=2;assert.ok(!S.canRetry(s,'race'))});
test('broken or skipped saves are handled',()=>{assert.deepEqual(S.restore('{oops'),S.fresh());const s=S.restore(JSON.stringify({done:{letter:true,code:true},pts:{race:9999}}));assert.deepEqual(s.done,{code:true});assert.equal(s.pts.race,450)});
test('no caption is written twice',()=>{const all=[...Object.values(RADIO).flat(),...KICK.goal,...KICK.save,...KICK.miss];assert.equal(new Set(all).size,all.length);assert.ok(DATES.some(d=>/Messi masterclass/.test(d.t)))});
