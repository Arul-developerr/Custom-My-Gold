const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const root = path.resolve(__dirname, '..');
const modules = new Map(), storage = new Map();
let blocked = false, hooks = [], cursor = 0, context, present = true;
global.crypto = require('node:crypto').webcrypto;
global.localStorage = {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => { if (blocked) throw new Error('Storage unavailable'); storage.set(key, value); },
  removeItem: key => storage.delete(key),
};
const react = { ...React,
  useState: initial => { const i = cursor++; if (!(i in hooks)) hooks[i] = typeof initial === 'function' ? initial() : initial; return [hooks[i], next => { hooks[i] = typeof next === 'function' ? next(hooks[i]) : next; }]; },
  useRef: initial => { const i = cursor++; return hooks[i] ??= { current: initial }; },
  useEffect: () => {}, useLayoutEffect: () => {}, useMemo: fn => fn(), useContext: () => context,
};
function source(relative) {
  const file = path.resolve(root, relative);
  if (modules.has(file)) return modules.get(file).exports;
  const module = { exports: {} }; modules.set(file, module);
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const load = name => {
    if (name === 'react') return react;
    if (name === 'framer-motion') return { ...require(name), useIsPresent: () => present };
    if (/\.(jpg|png|css)$/.test(name)) return { default: name };
    if (!name.startsWith('.')) return require(name);
    const target = ['.ts', '.tsx', '/index.ts'].map(extension => path.resolve(path.dirname(file), name) + extension).find(fs.existsSync);
    return source(path.relative(root, target));
  };
  new Function('require', 'module', 'exports', code)(load, module, module.exports);
  return module.exports;
}
const { AppProvider } = source('src/context/AppContext.tsx');
const { initialAccountState, loadAccount, accountStateKey } = source('src/utils/accountPersistence.ts');
const { resolvePostAuthDestination: destination } = source('src/utils/authDestination.ts');
const { RequireAuth } = source('src/routes/RequireAuth.tsx');
const { profileCompletion } = source('src/utils/profileSetup.ts');
const { dashboardPortfolio } = source('src/data/dashboardData.ts');
function render() { cursor = 0; context = AppProvider({ children: null }).props.value; return context; }
function refresh() { hooks = []; return render(); }
function auth(email, flow = 'login', name) {
  render().initOtp({ authFlow: flow, verificationMethod: 'email', destination: email, fullName: name });
  render().verifyAccount(); return render();
}
const address = (city, id) => ({ id, label: 'Home', name: '', line: '12 Garden Road', line2: '', city, state: 'Tamil Nadu', postalCode: '636001', country: 'India', isDefault: true });
const user = name => ({ fullName: name, dateOfBirth: '1995-03-12', gender: 'unspecified' });
let checks = 0;
const check = fn => { fn(); checks++; };
const a = auth('onboarding-a@example.com', 'signup', 'Arul'); const idA = a.accountId;
check(() => assert.equal(destination(a), '/onboarding/profile'));
check(() => assert.equal(a.user.profileCompleted, false));
check(() => assert.deepEqual([a.balanceGrams, a.orders.length, a.savingsPlan, a.investments.confirmations.length], [0, 0, null, 0]));
check(() => assert.equal(RequireAuth({ children: 'home' }).props.to, '/onboarding/profile'));
check(() => assert.equal(RequireAuth({ children: 'setup', allowIncomplete: true }).props.children, 'setup'));
check(() => assert.throws(() => render().saveProfileSetup({ ...user('Arul'), dateOfBirth: '' }, address('Salem', 'a'), true), /complete/));
render().saveProfileSetup({ ...user('Arul'), profileSetupStep: 'address' }, address('Salem', 'a'));
check(() => assert.equal(profileCompletion(render().user, render().dashboardAccount.addresses).complete, false));
render().logout();
check(() => assert.equal(destination(render()), '/signin'));
const resumedA = auth('ONBOARDING-A@example.com');
check(() => assert.equal(resumedA.accountId, idA));
check(() => assert.equal(resumedA.user.fullName, 'Arul'));
check(() => assert.equal(resumedA.dashboardAccount.addresses[0].city, 'Salem'));
check(() => assert.equal(destination(refresh()), '/onboarding/profile'));
render().saveProfileSetup(user('Arul'), address('Salem', 'a'), true);
check(() => assert.equal(loadAccount(idA).user.profileCompleted, true));
check(() => assert.equal(destination(render()), '/home'));
check(() => assert.equal(destination(refresh()), '/home'));
check(() => assert.equal(destination({ ...render(), user: { ...render().user, profileCompleted: undefined } }), '/onboarding/profile'));
check(() => assert.equal(destination({ ...render(), user: { ...render().user, profileCompleted: false } }), '/onboarding/profile'));
render().logout();
check(() => assert.equal(destination(auth('onboarding-a@example.com')), '/home'));
render().logout();
const b = auth('onboarding-b@example.com', 'signup', 'Bala'); const idB = b.accountId;
check(() => assert.notEqual(idA, idB));
check(() => assert.equal(b.user.fullName, 'Bala'));
check(() => assert.equal(b.dashboardAccount.addresses.length, 0));
check(() => assert.equal(destination(b), '/onboarding/profile'));
render().saveProfileSetup({ ...user('Bala'), profileSetupStep: 'address' }, address('Chennai', 'b'));
render().logout();
const resumedB = auth('onboarding-b@example.com');
check(() => assert.equal(destination(resumedB), '/onboarding/profile'));
check(() => assert.equal(resumedB.dashboardAccount.addresses[0].city, 'Chennai'));
blocked = true;
check(() => assert.throws(() => render().saveProfileSetup(user('Bala'), address('Chennai', 'b'), true), /saved/));
check(() => assert.equal(render().user.profileCompleted, false));
check(() => assert.equal(loadAccount(idB).user.profileCompleted, false));
blocked = false;
render().saveProfileSetup(user('Bala'), address('Chennai', 'b'), true);
render().logout();
const returnedA = auth('onboarding-a@example.com');
check(() => assert.equal(returnedA.user.fullName, 'Arul'));
check(() => assert.equal(returnedA.dashboardAccount.addresses[0].city, 'Salem'));
render().updateProfile({ fullName: 'Arulselvan', city: 'Coimbatore' });
check(() => assert.equal(loadAccount(idA).user.fullName, 'Arulselvan'));
check(() => assert.equal(loadAccount(idA).dashboardAccount.addresses[0].city, 'Coimbatore'));
check(() => assert.equal(destination(refresh()), '/home'));
check(() => assert.equal(RequireAuth({ children: 'profile' }).props.children, 'profile'));
check(() => assert.equal(destination({ ...render(), isVerified: false }), '/otp'));
check(() => assert.equal(loadAccount(idB).user.fullName, 'Bala'));
check(() => assert.equal(loadAccount(idB).dashboardAccount.addresses[0].city, 'Chennai'));
check(() => assert.equal(dashboardPortfolio(0, []).value, 0));
const corrupt = { ...loadAccount(idB), user: { fullName: 42, dateOfBirth: null, profileCompleted: 'yes' } };
storage.set('mmg:' + accountStateKey(idB), JSON.stringify(corrupt));
check(() => assert.equal(loadAccount(idB).user.fullName, ''));
check(() => assert.equal(loadAccount(idB).user.profileCompleted, false));
check(() => assert.equal(destination({ ...loadAccount(idB), isAuthenticated: true, isVerified: true }), '/onboarding/profile'));
storage.set('mmg:session', '{bad json');
check(() => assert.equal(initialAccountState().isAuthenticated, false));
storage.set('mmg:accountIndex', 'null');
check(() => assert.equal(destination(auth('corrupt-index@example.com')), '/onboarding/profile'));
const pending = render(); render().logout();
blocked = true;
render().initOtp({ authFlow: 'login', verificationMethod: 'email', destination: 'save-failure@example.com' });
check(() => assert.throws(() => render().verifyAccount(), /saved/));
check(() => assert.equal(render().isAuthenticated, false));
present = false;
check(() => assert.equal(RequireAuth({ children: 'outgoing' }), null));
present = true;
blocked = false;
check(() => assert.equal(pending.balanceGrams, 0));
console.log(`PASS: ${checks} account lifecycle, routing, isolation, persistence and save-failure checks.`);
