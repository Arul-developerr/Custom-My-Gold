const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const {renderToStaticMarkup} = require('react-dom/server');
const root = path.resolve(__dirname,'..');
let mocks={}, modules=new Map();
function source(relative) {
  const filename=path.resolve(root,relative);
  if(modules.has(filename))return modules.get(filename).exports;
  const module={exports:{}}; modules.set(filename,module);
  const code=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
  const load=name=>{
    if(/\.(jpg|png|css)$/.test(name))return {default:name};
    if(mocks[name])return mocks[name];
    if(name.endsWith('?raw'))return fs.readFileSync(path.resolve(path.dirname(filename),name.slice(0,-4)),'utf8');
    if(!name.startsWith('.'))return require(name);
    const resolved=path.resolve(path.dirname(filename),name);
    return source(path.relative(root,['.ts','.tsx','/index.ts'].map(ext=>resolved+ext).find(file=>fs.existsSync(file))));
  };
  new Function('require','module','exports',code)(load,module,module.exports);
  return module.exports;
}
let checks=0; const check=fn=>{fn();checks++;};
const {receiptTimeline}=source('src/utils/receiptMotion.ts');
for(const count of [1,10,29,42,100]){
  const schedule=receiptTimeline(count);
  check(()=>assert.equal(schedule.rows.length,count));
  check(()=>assert.ok(schedule.duration<=1530));
  check(()=>assert.ok(schedule.rows.every((row,i)=>i===0||row.delay>=schedule.rows[i-1].delay)));
  check(()=>assert.ok(schedule.rows.every(row=>row.delay+row.duration<=schedule.duration)));
}
const {GoldReceipt}=source('src/components/order/GoldReceipt.tsx');
const {createCoinDraft}=source('src/data/occasionData.ts');
const {draftConfiguration}=source('src/data/coinData.ts');
const config=draftConfiguration(createCoinDraft());
const coin={id:'#CMG-TEST',type:'Buy',purity:'22K',grams:2,amount:27000,pricePerGram:13500,status:'Processing',date:'2 Oct 2026',productType:'personalized-coin',customization:{...config,purity:'22K',weight:2,front:{...config.front,message:'Happy Birthday Amma'},back:{...config.back,message:''}},transactionId:'CMG-TXN-TEST',paymentMethod:'UPI',createdAt:'2026-10-02T12:00:00Z',pricingSnapshot:{pricePerGram:13500,metalValue:27000,total:27000}};
const markup=renderToStaticMarkup(React.createElement(GoldReceipt,{orders:[coin]}));
for(const text of ['CUSTOM MY GOLD','TURNING GOLD INTO YOUR FUTURE','ORDER CONFIRMED','CMG-TXN-TEST','PERSONALIZED GOLD COIN','Happy Birthday Amma','Tree of Life','Artwork only','22K','916','₹13,500','₹27,000','Not included','TOTAL PAID','UPI','Your story is now part'])check(()=>assert.ok(markup.includes(text),text));
check(()=>assert.ok(!markup.includes('₹13,679'),'historical quote is preserved'));
check(()=>assert.ok(!markup.includes('Your Message'),'no placeholder on blank face'));
check(()=>assert.ok((markup.match(/data-rp-row/g)||[]).length>35));
const digital={...coin,id:'#CMG-DIGITAL',productType:'digital-gold',customization:undefined,purity:'24K',grams:.134,amount:2000,pricePerGram:14923,pricingSnapshot:{pricePerGram:14923,metalValue:2000,total:2000}};
const multi=renderToStaticMarkup(React.createElement(GoldReceipt,{orders:[coin,digital]}));
check(()=>assert.ok(multi.includes('DIGITAL GOLD')));
check(()=>assert.ok(multi.includes('₹29,000')));
check(()=>assert.ok(multi.includes('#CMG-TEST, #CMG-DIGITAL')));
const hostile=renderToStaticMarkup(React.createElement(GoldReceipt,{orders:[{...coin,customization:{...coin.customization,front:{...coin.customization.front,message:'<script>alert(1)</script>'}}}]}));
check(()=>assert.ok(hostile.includes('&lt;script&gt;')));
check(()=>assert.ok(!hostile.includes('<script>')));
const {receiptDocument}=source('src/components/order/downloadReceipt.ts');
const file=receiptDocument(`<article class="gold-receipt-paper">${markup}</article>`);
check(()=>assert.ok(file.startsWith('<!doctype html>')));
check(()=>assert.ok(file.includes('CMG-TXN-TEST')));
check(()=>assert.ok(file.includes('clip-path:none!important')));
check(()=>assert.ok(!file.includes('<script')));

(async()=>{
  for(const reduce of [false,true]){
    modules=new Map(); const effects=[], animations=[], values=[], listeners=new Set(); let cleanup;
    const rows=Array.from({length:10},(_,index)=>({classList:{add(){}},getBoundingClientRect:()=>({bottom:(index+1)*40})}));
    const paper={dataset:{},querySelectorAll:()=>rows,getBoundingClientRect:()=>({top:0,height:500})};
    const preference={matches:reduce,addEventListener:(_name,callback)=>listeners.add(callback),removeEventListener:(_name,callback)=>listeners.delete(callback)};
    global.matchMedia=()=>preference;
    mocks={react:{useLayoutEffect:(callback,deps)=>{effects.push(deps);cleanup=callback();},useRef:()=>({current:paper}),useState:()=>[false,value=>values.push(value)]},'../utils/motion':{motionTokens:()=>({normal:240,premium:380,stagger:60}),animateMotion:(element,frames,duration,delay)=>{const animation={element,frames,duration,delay,finished:Promise.resolve(),cancelled:false,cancel(){this.cancelled=true;}};animations.push(animation);return animation;}}};
    source('src/hooks/useReceiptReveal.ts').useReceiptReveal('CMG-TXN-TEST');
    await Promise.resolve(); await Promise.resolve(); await Promise.resolve();
    check(()=>assert.deepEqual(effects,[['CMG-TXN-TEST']]));
    if(reduce){check(()=>assert.equal(animations.length,0));check(()=>assert.equal(paper.dataset.receiptState,'complete'));check(()=>assert.deepEqual(values,[true]));}
    else{check(()=>assert.equal(animations.length,12));check(()=>assert.ok(animations.every(animation=>animation.frames.every(frame=>!('height'in frame)&&!('width'in frame)))));check(()=>assert.equal(paper.dataset.receiptState,'complete'));cleanup();check(()=>assert.equal(listeners.size,0));check(()=>assert.ok(animations.every(animation=>animation.cancelled)));}
  }
  console.log(`${checks} receipt checks passed: saved order rendering, historical prices, multi-item totals, escaped text, HTML download, timeline, reduced motion and cleanup.`);
})().catch(error=>{console.error(error);process.exitCode=1;});
