import test from 'node:test';
import assert from 'node:assert/strict';
import {code} from '../dist/js/small.js';

test('the warm-up reveals each personal note in order and awards points once',()=>{
  class El{
    constructor(attrs=''){
      this.hidden=/\bhidden\b/.test(attrs);
      this.disabled=/\bdisabled\b/.test(attrs);
      this.value=attrs.match(/\bvalue="([^"]*)"/)?.[1]||'';
      this.dataset={a:attrs.match(/data-a="([^"]*)"/)?.[1]};
      this.style={};this.textContent='';this.attrs={};
      this.classList={add(){},toggle(){}};
    }
    setAttribute(k,v){this.attrs[k]=v}
    focus(){}
    click(){if(!this.disabled&&!this.hidden)this.onclick?.()}
  }
  let ids={},buttons=[],html='';
  const app={set innerHTML(markup){
    html=markup;ids={};buttons=[];
    for(const m of markup.matchAll(/<[a-z]+\b([^<>]*)>/gi)){
      const attrs=m[1],id=attrs.match(/\bid="([^"]+)"/)?.[1];
      if(id)ids[id]=new El(attrs);
      if(/data-a="/.test(attrs))buttons.push(new El(attrs));
    }
  },get innerHTML(){return html},querySelectorAll(q){assert.equal(q,'[data-a]');return buttons}};
  const prior=globalThis.document;globalThis.document={querySelector(q){return ids[q.slice(1)]}};
  const wins=[];
  try{
    code(app,{win(...args){wins.push(args)}});
    assert.ok(ids.nextWarmup.hidden);
    buttons[2].click();assert.ok(ids.nextWarmup.hidden);
    buttons[0].click();assert.ok(!ids.nextWarmup.hidden);
    ids.nextWarmup.click();
    assert.equal(ids.opacityRange.value,'0');assert.ok(ids.nextWarmup.disabled);
    ids.opacityRange.value='50';ids.opacityRange.oninput();
    assert.equal(ids.hiddenNote.style.opacity,.5);assert.ok(ids.nextWarmup.disabled);
    ids.opacityRange.value='100';ids.opacityRange.oninput();
    assert.equal(ids.hiddenNote.style.opacity,1);assert.ok(!ids.nextWarmup.disabled);
    ids.nextWarmup.click();
    assert.ok(ids.inboxPreview.hidden);assert.ok(ids.nextWarmup.hidden);
    ids.runPreview.click();assert.ok(ids.inboxPreview.hidden);
    ids.handler.click();assert.match(ids.handler.textContent,/\(\) => setOpen/);
    ids.runPreview.click();assert.ok(!ids.inboxPreview.hidden);
    assert.ok(ids.nextWarmup.hidden);
    ids.openNotification.click();assert.ok(!ids.inboxNote.hidden);assert.ok(!ids.nextWarmup.hidden);
    assert.equal(wins.length,0);
    ids.nextWarmup.click();assert.equal(wins.length,1);
    assert.equal(wins[0][0],'code');assert.equal(wins[0][1],120);
  }finally{globalThis.document=prior}
});
