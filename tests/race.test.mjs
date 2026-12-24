import test from 'node:test';import assert from 'node:assert/strict';import {makeSim} from '../dist/js/racesim.js';
export function run(skill,react=1,drs=true){const S=makeSim();S.go=true;let n=0,ev={};while(!S.done&&S.t<400){if(n++%react===0)S.auto(skill);if(drs)S.press();S.step(1/60);for(const e of S.ev.splice(0))ev[e.t]=(ev[e.t]||0)+1}return{t:+S.t.toFixed(1),pos:S.pos,gifts:S.me.gifts,best:S.best?.toFixed(1),ev}}
test('a clean drive wins or gets close, and takes about two minutes',()=>{const r=run(1);assert.ok(r.pos<=3,JSON.stringify(r));assert.ok(r.t>100&&r.t<170,JSON.stringify(r));assert.ok(+r.best>35,'best lap is a real lap')});
test('doing nothing finishes last but still finishes',()=>{const S=makeSim();S.go=true;while(!S.done&&S.t<600)S.step(1/60);assert.ok(S.done);assert.ok(S.pos>=7)});
test('everything stays on the circuit and numbers stay sane',()=>{const S=makeSim();S.go=true;for(let i=0;i<8000&&!S.done;i++){S.auto(.8);S.step(1/60);for(const c of S.all)assert.ok(Number.isFinite(c.p+c.d+c.v)&&Math.abs(c.d)<16&&c.v>=0&&c.v<115)}});
test('best lap survives the lap after the flag',()=>{const S=makeSim();S.go=true;while(!S.done){S.auto(1);S.step(1/60)}const b=S.best;for(let i=0;i<300;i++){S.auto(1);S.step(1/60)}assert.equal(S.best,b);assert.equal(S.laps.length,3)});

test('the faster rivals reward good driving and DRS without making first place impossible',()=>{const strong=run(.85,1,true),casual=run(.65,1,false);assert.equal(strong.pos,1,JSON.stringify(strong));assert.ok(casual.pos>=3,JSON.stringify(casual));assert.ok(strong.t>100&&strong.t<170)});
