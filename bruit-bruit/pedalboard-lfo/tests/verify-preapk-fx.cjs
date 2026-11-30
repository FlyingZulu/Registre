const fs = require('node:fs');
const assert = require('node:assert/strict');
const {performance} = require('node:perf_hooks');
const path = require('node:path');
const dist = process.argv[2] ?? 'dist';
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
assert.equal(html, fs.readFileSync(path.join(dist, 'banc-audio-32.html'), 'utf8'));
const inline = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const source = inline.slice(inline.indexOf('const drive'), inline.indexOf('const boards'));
const {effects,lot,renderPedal} = new Function(source + ';return {effects,lot,renderPedal};')();
const fixtureSource = source.replace(/^ const x=t<2\.85\?.*$/m, ' const x = input(i, sr, seed);');
assert.notEqual(fixtureSource, source);
const renderFixture = new Function('input', fixtureSource + ';return renderPedal;');
const wetTypes = Object.keys(lot);
const fixtures = {
 silence: () => 0,
 impulsion: (i,sr) => i === Math.round(.02*sr) ? .95 : 0,
 sinus: (i,sr) => .72 * Math.sin(2*Math.PI*997*i/sr),
 bruit: (i,sr,seed) => .85*(seed/2147483648-1),
 offset: (i,sr) => i<sr*1.5 ? .45 : 0,
};
const variants = [
 [0,0,0,100], [100,100,100,100], [100,0,100,100],
 [0,100,0,100], [20,85,40,50], [50,50,50,0],
];
function knobs(type, variant) {
 return effects[type].knobs.length===3 ? [variant[0],variant[1],variant[3]] : variant.slice();
}
function difference(a,b) { let square=0; for(let i=0;i<a.length;i++){ square+=(a[i]-b[i])**2; } return Math.sqrt(square/a.length); }
let cases=0, maximum=0, mixCases=0;
const tails=[];
const sensitivity={};
const started=performance.now();
for (const sr of [44100,48000,96000]) {
 const out = new Float32Array(sr*3);
 const dry = new Float32Array(out.length);
 for (const [fixture,input] of Object.entries(fixtures)) {
  const renderer = renderFixture(input);
  renderer({type:'crush',mode:0,values:[50,50,0]},sr,dry);
  for (const type of wetTypes) {
   for (let mode=0;mode<lot[type][2].split('|').length;mode++) {
    for (const variant of variants) {
     const values=knobs(type,variant);
     renderer({type,mode,values,drive:variant[0],shape:variant[2],head:2,fbHead:0},sr,out);
     let peak=0, tail=0;
     for (let i=0;i<out.length;i++){
      const n=out[i];
      if(!Number.isFinite(n)) throw Error([fixture,type,sr,mode,variant,i].join(' '));
      peak=Math.max(peak,Math.abs(n));
      if(i>=out.length-sr/10) tail=Math.max(tail,Math.abs(n));
     }
     maximum=Math.max(maximum,peak);
     assert(peak<.861);
     if(fixture==='silence') assert.equal(peak,0,[type,mode,variant]);
     if(variant[3]===0){assert.equal(difference(out,dry),0,[fixture,type,mode]); mixCases++;}
     if(fixture==='impulsion' && tail>.001) tails.push({type,mode,sr,tail:Number(tail.toFixed(5))});
     cases++;
    }
   }
  }
 }
 if(sr===48000) for(const type of wetTypes){
  const modeCount=lot[type][2].split('|').length;
  sensitivity[type]=[];
  for(let mode=0;mode<modeCount;mode++){
   const values=effects[type].knobs.map(()=>50);values[values.length-1]=75;
   renderPedal({type,mode,values},sr,dry);
   const sliders=effects[type].knobs.map(([name],i)=>{
    const changed=values.slice();changed[i]=85;
    renderPedal({type,mode,values:changed},sr,out);
    return [name,Number(difference(out,dry).toFixed(7))];
   });
   const fine={crush:['drive'],tape:['head','fbHead'],pulse:['shape']}[type]??[];
   for(const name of fine){
    renderPedal({type,mode,values,[name]:name==='shape'?100:name==='drive'?100:name==='head'?1:0},sr,out);
    sliders.push([name,Number(difference(out,dry).toFixed(7))]);
   }
   sensitivity[type].push(sliders);
  }
 }
}
console.log(JSON.stringify({cases,mixCases,peak:maximum,elapsedSeconds:Number(((performance.now()-started)/1000).toFixed(2)),longTails:tails,sensitivity},null,2));
