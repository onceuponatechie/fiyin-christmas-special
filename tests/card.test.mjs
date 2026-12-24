import test from 'node:test';
import assert from 'node:assert/strict';
import {drawCard} from '../dist/js/card.js';
import {DATES} from '../dist/js/content.js';

test('date selection is stamped on the actual generated card, not on previews', async()=>{
  const draws=[];
  const priorDoc=globalThis.document,priorImage=globalThis.Image;
  globalThis.Image=class{set src(value){queueMicrotask(()=>this.onload())}};
  globalThis.document={
    fonts:{load:async()=>[]},
    createElement(tag){
      assert.equal(tag,'canvas');
      const words=[],ctx=new Proxy({
        fillText(text){words.push(text)},measureText(text){return {width:text.length*21}}
      },{get(t,k){return k in t?t[k]:()=>{}},set(t,k,v){t[k]=v;return true}});
      return {getContext:()=>ctx,toBlob(fn){draws.push(words);fn(new Blob([JSON.stringify(words)],{type:'image/png'}))}}
    }
  };
  try{
    const base={...DATES[0],foot:'valid whenever we’re both free'};
    const preview=await drawCard({...base,head:'date idea'});
    const chosen=await drawCard({...base,head:'it’s a date',stamp:'CHOSEN ✓'});
    assert.ok(!draws[0].includes('CHOSEN ✓'));
    assert.ok(draws[1].includes('CHOSEN ✓'));
    assert.notEqual(preview.url,chosen.url);
    assert.equal(await drawCard({...base,head:'it’s a date',stamp:'CHOSEN ✓'}),chosen);
    assert.ok(chosen.blob.type==='image/png');
    URL.revokeObjectURL(preview.url);URL.revokeObjectURL(chosen.url);
    const wish=await drawCard({t:'one Christmas wish',b:'Ask Essy for a gift she can afford.',bg:'#22b45d',dk:'#16894a',art:'wish',head:'unlocked!',foot:'show Essy to claim it'});
    assert.ok(wish.blob.type==='image/png');URL.revokeObjectURL(wish.url);
  }finally{globalThis.document=priorDoc;globalThis.Image=priorImage}
});
