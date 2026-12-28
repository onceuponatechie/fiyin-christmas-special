import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../dist/js/state.js';
import {LEVELS} from '../dist/js/content.js';
import {pick} from '../dist/js/fx.js';

test('finished levels always stay open, without changing the scoring rules',()=>{
  const s=S.fresh();
  assert.ok(S.unlocked(s,0));assert.ok(!S.unlocked(s,1));
  assert.ok(S.canRecordScore(s,'code'));
  S.score(s,'code',150);S.finish(s,'code');
  assert.ok(S.unlocked(s,0));assert.ok(!S.canRecordScore(s,'code'));
  S.score(s,'race',300);S.finish(s,'race');s.tries.race=1;
  assert.ok(S.canRecordScore(s,'race'));
  s.tries.race=2;assert.ok(S.unlocked(s,1));assert.ok(!S.canRecordScore(s,'race'));
  S.score(s,'shoot',300);S.finish(s,'shoot');
  assert.ok(S.unlocked(s,2));assert.ok(!S.canRecordScore(s,'shoot'));
  for(const l of LEVELS.slice(3))assert.ok(S.finish(s,l.id));
  for(let i=0;i<LEVELS.length;i++)assert.ok(S.unlocked(s,i));
  assert.ok(!S.canRecordScore(s,'race'));
});

test('a replay can hear all its commentary again, once per run',()=>{
  const s=S.fresh();s.said=['Hi Batman'];let saves=0;
  const ctx={S:s,save:()=>saves++,radioSaid:[]};
  assert.equal(pick(ctx,['Hi Batman']),'Hi Batman');
  assert.equal(pick(ctx,['Hi Batman']),null);
  assert.equal(saves,0);assert.deepEqual(s.said,['Hi Batman']);
  assert.equal(pick({...ctx,radioSaid:[]},['Hi Batman']),'Hi Batman');
});

function makeDOM(storage){
  class El{
    constructor(attrs=''){
      this.hidden=/\bhidden\b/.test(attrs);this.disabled=/\bdisabled\b/.test(attrs);
      this.value=attrs.match(/\bvalue="([^"]*)"/)?.[1]||'';
      this.dataset={a:attrs.match(/data-a="([^"]*)"/)?.[1],i:attrs.match(/data-i="([^"]*)"/)?.[1]};
      this.style={};this.textContent='';this.attrs={};this.isConnected=true;
      const c=new Set();this.classList={add:(...k)=>k.forEach(x=>c.add(x)),remove:(...k)=>k.forEach(x=>c.delete(x)),contains:k=>c.has(k),toggle:(k,v)=>v?c.add(k):c.delete(k)};
    }
    setAttribute(k,v){this.attrs[k]=v}
    removeAttribute(k){delete this.attrs[k]}
    focus(){this.focused=true} scrollIntoView(){} append(){}
    showModal(){this.open=true} close(){this.open=false}
    click(){if(!this.disabled&&!this.hidden)this.onclick?.()}
  }
  const fixed=Object.fromEntries(['app','bar','christmasSnow','ptstar','marks','fill','meter','pts','quit'].map(i=>[i,new El()]));
  let ids={},buttons=[],nodes=[],html='';
  const app=fixed.app;
  Object.defineProperty(app,'innerHTML',{get(){return html},set(markup){
    html=markup;ids={};buttons=[];nodes=[];
    for(const m of markup.matchAll(/<[a-z]+\b([^<>]*)>/gi)){
      const attrs=m[1],id=attrs.match(/\bid="([^"]+)"/)?.[1],element=new El(attrs);
      if(id)ids[id]=element;
      if(/data-a="/.test(attrs))buttons.push(element);
      if(/class="node"/.test(attrs)){element.attrs.locked=attrs.includes('aria-disabled="true"');nodes.push(element)}
    }
  }});
  app.querySelectorAll=q=>q==='[data-a]'?buttons:[];
  app.querySelector=q=>q==='.res>p'?new El():q==='.path'&&html.includes('class="path"')?new El():null;
  const get=i=>ids[i]||fixed[i]||null;
  const document={body:new El(),getElementById:get,querySelector:q=>get(q.slice(1)),querySelectorAll:()=>[],createElement:()=>new El()};
  return {app,get,nodes:()=>nodes,buttons:()=>buttons,globals:{document,window:{scrollTo(){}},location:{hash:''},localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v},matchMedia:()=>({matches:true}),scrollTo(){},innerWidth:400,addEventListener(){}}};
}

test('a completed save reopens from the envelope and allows a full warm-up replay',async()=>{
  const s=S.fresh();for(const l of LEVELS){if(l.max)S.score(s,l.id,l.max);S.finish(s,l.id)}
  s.introSeen=true;s.tries={race:2,shoot:2};s.orn=[0,1,2,3,4];s.opened=true;s.date=3;
  const storage={[S.KEY]:JSON.stringify(s)},before=S.total(s);
  const globalKeys=Object.keys(makeDOM(storage).globals),original=Object.fromEntries(globalKeys.map(k=>[k,globalThis[k]]));
  try{
    const d=makeDOM(storage);Object.assign(globalThis,d.globals);
    await import('../dist/js/app.js?replay-first-load');
    assert.ok(d.get('unseal'));assert.ok(!d.get('st'));assert.ok(!d.get('revisit'));
    d.get('openInvite').click();await new Promise(r=>setTimeout(r,15));
    assert.match(d.app.innerHTML,/Well, hello, Fiyin/);
    d.get('st').click();assert.ok(d.app.innerHTML.includes('class="path"'));
    assert.equal(d.nodes().length,LEVELS.length);assert.ok(d.nodes().every(n=>!n.attrs.locked));
    d.app.onclick({target:{closest:()=>d.nodes()[0]}});
    assert.match(d.app.innerHTML,/warm-up lap/);
    d.buttons()[1].click();d.buttons()[0].click();d.get('nextWarmup').click();
    d.get('opacityRange').value='100';d.get('opacityRange').oninput();d.get('nextWarmup').click();
    d.get('handler').click();d.get('runPreview').click();d.get('openNotification').click();d.get('nextWarmup').click();
    assert.match(d.app.innerHTML,/saved score is still 150/);assert.match(d.app.innerHTML,/Play again/);
    assert.equal(S.total(S.restore(storage[S.KEY])),before);assert.equal(S.restore(storage[S.KEY]).date,3);
    d.get('ag').click();assert.match(d.app.innerHTML,/warm-up lap/);
    const reloaded=makeDOM(storage);Object.assign(globalThis,reloaded.globals);
    await import('../dist/js/app.js?replay-second-load');
    assert.ok(reloaded.get('unseal'));assert.ok(!reloaded.get('st'));
    assert.equal(S.total(S.restore(storage[S.KEY])),before);
    // Old saves with a partially completed journey must see the envelope as well.
    const partial=S.fresh();partial.introSeen=true;S.score(partial,'code',150);S.finish(partial,'code');
    storage[S.KEY]=JSON.stringify(partial);
    const partialDOM=makeDOM(storage);Object.assign(globalThis,partialDOM.globals);
    await import('../dist/js/app.js?replay-partial-load');
    assert.ok(partialDOM.get('unseal'));
    partialDOM.get('openInvite').click();await new Promise(r=>setTimeout(r,15));partialDOM.get('st').click();
    assert.equal(partialDOM.nodes()[0].attrs.locked,false);
    assert.equal(partialDOM.nodes()[1].attrs.locked,false);
    assert.equal(partialDOM.nodes()[2].attrs.locked,true);
  }finally{Object.assign(globalThis,original)}
});


test('reset requires confirmation, clears the saved journey, and returns to the invitation',async()=>{
  const s=S.fresh();for(const l of LEVELS){if(l.max)S.score(s,l.id,l.max);S.finish(s,l.id)}
  s.introSeen=true;s.tries={race:2,shoot:2};s.orn=[0,1,2,3,4];s.opened=true;s.date=3;s.best=120;s.said=['Hello'];s.sound=false;
  const storage={[S.KEY]:JSON.stringify(s),unrelated:'keep me'};
  const d=makeDOM(storage),original=Object.fromEntries(Object.keys(d.globals).map(k=>[k,globalThis[k]]));
  try{
    Object.assign(globalThis,d.globals);await import('../dist/js/app.js?reset-completed');
    d.get('openInvite').click();await new Promise(r=>setTimeout(r,15));d.get('st').click();
    const originalSave=storage[S.KEY];
    assert.ok(d.get('resetJourney'));assert.match(d.app.innerHTML,/Back to the beginning, Batman/);
    d.get('resetJourney').click();assert.equal(d.get('resetDialog').open,true);assert.equal(d.get('keepProgress').focused,true);
    assert.equal(storage[S.KEY],originalSave);
    d.get('keepProgress').click();assert.equal(d.get('resetDialog').open,false);assert.equal(storage[S.KEY],originalSave);
    d.get('confirmReset').click();assert.equal(storage[S.KEY],originalSave);
    d.get('resetJourney').click();d.get('resetDialog').close();assert.equal(storage[S.KEY],originalSave);
    d.get('resetJourney').click();d.get('confirmReset').click();
    assert.deepEqual(S.restore(storage[S.KEY]),{...S.fresh(),sound:false});
    assert.equal(storage.unrelated,'keep me');assert.equal(d.get('pts').textContent,0);
    assert.ok(d.get('unseal'));assert.ok(!d.get('resetDialog'));
    d.get('openInvite').click();await new Promise(r=>setTimeout(r,15));
    assert.match(d.app.innerHTML,/Let’s begin/);d.get('st').click();
    assert.equal(d.nodes()[0].attrs.locked,false);assert.ok(d.nodes().slice(1).every(n=>n.attrs.locked));
    const reloaded=makeDOM(storage);Object.assign(globalThis,reloaded.globals);
    await import('../dist/js/app.js?reset-reload');
    assert.ok(reloaded.get('unseal'));assert.equal(S.total(S.restore(storage[S.KEY])),0);
  }finally{Object.assign(globalThis,original)}
});

test('the envelope has time to lift the paper before unfolding the welcome note',async()=>{
  const storage={},d=makeDOM(storage),original=Object.fromEntries(Object.keys(d.globals).map(k=>[k,globalThis[k]]));
  const savedTimer=globalThis.setTimeout,timers=[];
  try{
    Object.assign(globalThis,d.globals);globalThis.matchMedia=()=>({matches:false});
    await import('../dist/js/app.js?envelope-unfold');
    globalThis.setTimeout=(fn,ms)=>{timers.push({fn,ms});return timers.length};
    assert.match(d.app.innerHTML,/invite-preview-title">Well, hello, Fiyin/);
    d.get('openInvite').click();assert.ok(d.get('unseal').classList.contains('opening'));
    assert.ok(d.get('invitationDoor').classList.contains('invitation-opening'));assert.ok(d.get('openInvite').disabled);
    assert.equal(timers.length,1);assert.ok(timers[0].ms>=1300);assert.ok(!d.get('st'));
    timers.shift().fn();assert.match(d.app.innerHTML,/welcome-paper unfolded/);assert.ok(d.get('st'));
  }finally{globalThis.setTimeout=savedTimer;Object.assign(globalThis,original)}
});
