import test from 'node:test';
import assert from 'node:assert/strict';
import {revealJourney} from '../dist/js/journey-transition.js';

test('opening waits behind the veil then reveals the journey, with input restored',()=>{
  const original={document:globalThis.document,matchMedia:globalThis.matchMedia,setTimeout:globalThis.setTimeout};
  const classList=()=>{const classes=new Set();return {add:c=>classes.add(c),remove:c=>classes.delete(c),contains:c=>classes.has(c)}};
  const body={classList:classList(),append(el){this.child=el}},timers=[];
  const veil={classList:classList(),setAttribute(){},remove(){body.child=null}};
  const app={inert:false,setAttribute(k,v){this[k]=v},removeAttribute(k){delete this[k]}},bar={inert:false};
  let count=0;
  try{
    globalThis.document={body,createElement:()=>veil};
    globalThis.matchMedia=()=>({matches:false});
    globalThis.setTimeout=(fn,ms)=>timers.push({fn,ms});
    revealJourney(app,bar,()=>count++);
    assert.equal(count,0);assert.ok(veil.classList.contains('visible'));assert.ok(app.inert&&bar.inert);
    assert.equal(timers[0].ms,740);timers.shift().fn();
    assert.equal(count,1);assert.ok(veil.classList.contains('leaving'));assert.ok(app.inert&&bar.inert);
    assert.equal(timers[0].ms,1150);timers.shift().fn();
    assert.equal(body.child,null);assert.equal(app.inert,false);assert.equal(bar.inert,false);
    assert.equal(body.classList.contains('journey-entering'),false);assert.equal(app['aria-busy'],undefined);
    globalThis.matchMedia=()=>({matches:true});
    revealJourney(app,bar,()=>count++);
    assert.equal(count,2);assert.equal(timers.length,0);assert.equal(app.inert,false);
  }finally{Object.assign(globalThis,original)}
});
