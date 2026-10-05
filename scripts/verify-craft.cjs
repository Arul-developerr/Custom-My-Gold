const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const modules = new Map();
function source(relative) {
  const filename = path.resolve(root, relative);
  if (modules.has(filename)) return modules.get(filename).exports;
  const module = { exports: {} }; modules.set(filename, module);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const load = name => {
    if (/\.(jpg|png|css)$/.test(name)) return { default: name };
    if (!name.startsWith('.')) return require(name);
    const resolved = path.resolve(path.dirname(filename), name);
    const target = ['.ts', '.tsx', '/index.ts'].map(extension => resolved + extension).find(file => fs.existsSync(file));
    if (!target) throw new Error('Unresolved test source: ' + name);
    return source(path.relative(root, target));
  };
  new Function('require', 'module', 'exports', code)(load, module, module.exports);
  return module.exports;
}
const coins = source('src/data/coinData.ts');
const occasions = source('src/data/occasionData.ts');
const persistence = source('src/utils/coinPersistence.ts');
const { createCoinOrders } = source('src/utils/coinOrders.ts');
const { CoinPreview } = source('src/components/craft/CoinPreview.tsx');
const { CoinConfigurationDetails } = source('src/components/craft/CoinConfigurationDetails.tsx');
let checks = 0;
function check(fn) { fn(); checks++; }
const draft = occasions.createCoinDraft();
check(() => assert.equal(Object.keys(draft.customizations).length, 5));
for (const occasion of occasions.CRAFT_OCCASIONS) {
  const config = coins.draftConfiguration({ ...draft, occasion: occasion.id });
  check(() => assert.equal(coins.coinValidation(config), null));
  check(() => assert.equal(config.front.design, occasion.designs[0]));
  check(() => assert.ok(Array.from(config.front.message).length <= 30));
  for (const purity of coins.COIN_PURITIES) for (const weight of coins.COIN_WEIGHTS) {
    check(() => assert.equal(coins.calculateCoinPrice(weight, purity.id), Math.round(coins.getCoinRate(purity.id) * weight)));
  }
  const customized = { ...config, front: { ...config.front, message: 'Made with love <3 & joy', font: 'modern', symbol: null }, back: { ...config.back, message: 'Forever yours', design: 'lotus', font: 'script', symbol: 'star' } };
  const item = { ...customized, id: 'qa-' + occasion.id, price: coins.calculateCoinPrice(config.weight, config.purity), pricePerGram: coins.getCoinRate(config.purity) };
  const [order] = createCoinOrders([item]);
  check(() => assert.deepEqual(order.customization, customized));
  check(() => assert.equal(order.purity, config.purity));
  check(() => assert.notEqual(order.customization.front, item.front));
  check(() => assert.equal(order.status, 'Processing'));
  const restored = persistence.restoreCoinCart(JSON.parse(JSON.stringify([item])))[0];
  check(() => assert.deepEqual(restored, item));
  const front = renderToStaticMarkup(React.createElement(CoinPreview, { face: customized.front, side: 'front', occasion: occasion.id }));
  check(() => assert.ok(front.includes('Made with love &lt;3 &amp; joy')));
  check(() => assert.ok(front.includes('Inter, sans-serif')));
  const back = renderToStaticMarkup(React.createElement(CoinPreview, { face: customized.back, side: 'back', occasion: occasion.id }));
  check(() => assert.ok(back.includes('Forever yours')));
  check(() => assert.ok(back.includes('Allura, cursive')));
  const details = renderToStaticMarkup(React.createElement(CoinConfigurationDetails, { config: order.customization }));
  check(() => assert.ok(details.includes('No Symbol') && details.includes('Forever yours')));
}
check(() => assert.equal(coins.getCoinRate('24K'), 14923));
check(() => assert.equal(coins.getCoinRate('22K'), 13679));
check(() => assert.equal(coins.getCoinRate('18K'), 11192));
check(() => assert.equal(coins.getCoinRate('14K'), 14923 * 14 / 24));
const config = coins.draftConfiguration(draft);
check(() => assert.ok(coins.coinValidation({ ...config, front: { ...config.front, message: '   ' } })));
check(() => assert.equal(coins.coinValidation({ ...config, front: { ...config.front, message: 'A'.repeat(30) } }), null));
check(() => assert.ok(coins.coinValidation({ ...config, front: { ...config.front, message: 'A'.repeat(31) } })));
check(() => assert.equal(coins.coinValidation({ ...config, front: { ...config.front, message: '❤️' } }), null));
check(() => assert.ok(coins.coinValidation({ ...config, weight: 0 })));
check(() => assert.throws(() => createCoinOrders([{ ...config, id:'invalid', front:{...config.front,message:''} }])));
const legacy = persistence.restoreCoinCart([{type:'personalized-coin',occasion:'birthday',message:'Happy Birthday Amma ❤️',weight:1,backDesign:'tree-of-life',price:6932}])[0];
check(() => assert.equal(legacy.front.message, 'Happy Birthday Amma ❤️'));
check(() => assert.equal(legacy.price, 6932));
check(() => assert.equal(legacy.back.design, 'tree-of-life'));
check(() => assert.deepEqual(persistence.restoreCoinCart(null), []));
const withoutSymbol = { ...draft, customizations: { ...draft.customizations, birthday: { ...draft.customizations.birthday, front: { ...draft.customizations.birthday.front, symbol: null } } } };
check(() => assert.equal(persistence.restoreCoinDraft(JSON.parse(JSON.stringify(withoutSymbol))).customizations.birthday.front.symbol, null));
console.log(`${checks} Craft checks passed: occasions, shared pricing, validation, live preview rendering, persistence, legacy cart migration and checkout metadata.`);
