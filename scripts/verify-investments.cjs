// Pure calculation, validation and persistence checks; browser coverage is documented separately.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const cache = new Map();
let checks = 0;
const check = fn => { fn(); checks++; };
function source(file) {
  const filename = path.resolve(__dirname, '..', file);
  if (cache.has(filename)) return cache.get(filename).exports;
  const module = { exports: {} }; cache.set(filename, module);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const load = name => /\.(css|jpg|png)$/.test(name) ? { default: name } : name.startsWith('.') ? source(path.resolve(path.dirname(filename), `${name}.ts`)) : require(name);
  new Function('require', 'module', 'exports', code)(load, module, module.exports);
  return module.exports;
}
const utils = source('src/utils/investments.ts');
const data = source('src/data/investmentProducts.ts');
for (const frequency of data.SIP_FREQUENCIES) for (const months of data.SIP_TENURES) {
  const draft = { frequency: frequency.id, amount: String(frequency.minimum), months };
  check(() => assert.equal(utils.selectionError({ kind: 'sip', ...draft }), null));
  const value = utils.calculateSIP(draft);
  check(() => assert.equal(value.installments, frequency.id === 'daily' ? months * 30 : frequency.id === 'weekly' ? Math.ceil(months * 52 / 12) : months));
  check(() => assert.equal(value.total, frequency.minimum * value.installments));
  check(() => assert.equal(value.grams, value.total / 14923));
}
for (const months of data.FD_TENURES) {
  const value = utils.calculateFD({ amount: '50000', months });
  check(() => assert.equal(value.interest, 3500 * months / 12));
  check(() => assert.equal(value.maturity, 50000 + value.interest));
}
for (const value of ['', ' ', 'NaN', 'Infinity', '1e6', '-50', '12.345', '0', '10000001', '<script>']) check(() => assert.ok(utils.amountError(value, 50)));
for (const value of ['50', '1000', '50.50', '10000000']) check(() => assert.equal(utils.amountError(value, 50), null));
for (const value of ['', '0', '1.5', '-1', '100001', 'Infinity']) check(() => assert.ok(utils.amountError(value, 1, true)));
check(() => assert.ok(utils.selectionError({ kind: 'sip', amount: '500', frequency: 'monthly', months: 12 })));
check(() => assert.ok(utils.selectionError({ kind: 'sip', amount: '50', frequency: 'invalid', months: 12 })));
check(() => assert.ok(utils.selectionError({ kind: 'fd', amount: '50000', months: 8 })));
check(() => assert.ok(utils.selectionError({ kind: 'etf', units: '1', instrumentId: 'unknown' })));
for (const fund of data.DEMO_FUNDS) {
  const selection = { kind: 'mutual-fund', instrumentId: fund.id, amount: String(fund.minimum) };
  check(() => assert.equal(utils.selectionError(selection), null));
  check(() => assert.equal(utils.summarizeInvestment(selection).amount, fund.minimum));
  check(() => assert.ok(utils.selectionError({ ...selection, amount: String(fund.minimum - 1) })));
}
for (const etf of data.DEMO_ETFS) {
  const selection = { kind: 'etf', instrumentId: etf.id, units: '10' };
  check(() => assert.equal(utils.summarizeInvestment(selection).amount, Math.round(10 * etf.price * 100) / 100));
  check(() => assert.ok(utils.selectionError({ ...selection, units: '1.5' })));
}
let state = utils.defaultInvestmentState();
const review = utils.createInvestmentReview({ kind: 'sip', ...state.sip });
state = { ...state, review };
const confirmed = utils.confirmInvestment(state, review.id);
check(() => assert.equal(confirmed.confirmations.length, 1));
check(() => assert.equal(confirmed.confirmations[0].selection.kind, 'sip'));
check(() => assert.equal(utils.confirmInvestment(confirmed, review.id), confirmed));
check(() => assert.throws(() => utils.confirmInvestment(state, 'stale-review')));
check(() => assert.deepEqual(utils.restoreInvestmentState(JSON.parse(JSON.stringify(confirmed))), confirmed));
check(() => assert.deepEqual(utils.restoreInvestmentState(null), utils.defaultInvestmentState()));
check(() => assert.deepEqual(utils.restoreInvestmentState({ sip: { frequency: 'bad', months: 7, amount: 42 }, review: { id: 'bad', createdAt: 'x', selection: {} }, confirmations: [null] }), utils.defaultInvestmentState()));
const corrupted = { ...confirmed, review: { ...review, selection: { kind: 'etf', instrumentId: 'bad', units: '0' } }, confirmations: [...confirmed.confirmations, ...confirmed.confirmations] };
check(() => assert.equal(utils.restoreInvestmentState(corrupted).review, null));
check(() => assert.equal(utils.restoreInvestmentState(corrupted).confirmations.length, 1));
check(() => assert.deepEqual(utils.restoreInvestmentState({ fundAmounts: { good: '1000', bad: 5, huge: 'x'.repeat(100) } }).fundAmounts, { good: '1000' }));
check(() => assert.deepEqual(Object.keys(confirmed).sort(), Object.keys(state).sort()));
const routes = fs.readFileSync(path.resolve(__dirname, '../src/App.tsx'), 'utf8');
for (const route of ['/invest', '/invest/buy-gold', '/invest/sip', '/invest/sip/review', '/invest/fd', '/invest/fd/review', '/invest/mutual-funds', '/invest/mutual-funds/:fundId', '/invest/mutual-funds/:fundId/invest', '/invest/mutual-funds/:fundId/review', '/invest/etf', '/invest/etf/:etfId', '/invest/etf/:etfId/invest', '/invest/etf/:etfId/review']) check(() => assert.ok(routes.includes(`path: '${route}'`), route));
const context = fs.readFileSync(path.resolve(__dirname, '../src/context/AppContext.tsx'), 'utf8');
check(() => assert.ok(context.includes('investments: restoreInvestmentState(stored.investments)')));
check(() => assert.ok(context.includes('investments: confirmInvestment(currentState.current.investments, id)')));
console.log(`${checks} investment checks passed: SIP frequencies and tenures, FD estimates, fund/ETF validation, restoration, stale reviews, idempotent demo confirmation and route declarations.`);
