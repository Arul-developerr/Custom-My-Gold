const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const React = require("react");
const root = path.resolve(__dirname, ".."),
  modules = new Map();
let app,
  uiState = [],
  cursor = 0,
  params = {},
  pathname = "/profile",
  navigation = [],
  reduced = false,
  actualFramework = false,
  cleanup = [],
  tree,
  page,
  checks = 0;
const check = (fn) => {
  fn();
  checks++;
};
const motion = { previousIndex: -1 };
const hookReact = {
  ...React,
  useState: (initial) => {
    const index = cursor++;
    if (!(index in uiState))
      uiState[index] = typeof initial === "function" ? initial() : initial;
    return [
      uiState[index],
      (value) => {
        uiState[index] =
          typeof value === "function" ? value(uiState[index]) : value;
      },
    ];
  },
  useMemo: (fn) => fn(),
  useContext: (context) => context._currentValue,
  useSyncExternalStore: () => reduced,
  useRef: (initial) => ({ current: initial }),
  useImperativeHandle: () => {},
  useLayoutEffect: () => {},
  useEffect: (fn) => {
    const dispose = fn();
    if (dispose) cleanup.push(dispose);
  },
  useId: () => "chart-fixture",
};
const tokens = {
  normal: 240,
  premium: 380,
  fast: 150,
  cinematic: 600, chart: 600, stagger: 60, page: 10, reveal: 16,
  navPage: 20, exit: 260, navStiffness: 380, navDamping: 36, navMass: .8,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};
function source(relative) {
  const filename = path.resolve(root, relative);
  if (modules.has(filename)) return modules.get(filename).exports;
  const module = { exports: {} };
  modules.set(filename, module);
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const load = (name) => {
    if (name === "react") return actualFramework ? React : hookReact;
    if (
      actualFramework &&
      ["lucide-react", "react-router-dom", "framer-motion"].includes(name)
    )
      return require(name);
    if (name === "lucide-react")
      return new Proxy(
        {},
        {
          get: (_target, iconName) => (props) =>
            React.createElement("svg", {
              ...props,
              "data-fixture-icon": String(iconName),
            }),
        },
      );
    if (name === "react-router-dom")
      return {
        Link: (props) =>
          React.createElement(
            "a",
            { ...props, href: props.to },
            props.children,
          ),
        useLocation: () => ({ pathname }),
        useNavigationType: () => 'POP',
        useParams: () => params,
        useSearchParams: () => [new URLSearchParams()],
      };
    if (name === "framer-motion")
      return {
        m: new Proxy({}, { get: (_target, key) => key === 'create' ? component => component : key }),
        useReducedMotion: () => reduced,
        AnimatePresence: (props) => props.children,
        LayoutGroup: (props) => props.children,
        useIsPresent: () => true,
        usePresenceData: () => undefined,
        MotionConfig: (props) => props.children,
        LazyMotion: (props) => props.children,
        domAnimation: () => {},
      };
    if (name.endsWith("context/AppContext")) return { useApp: () => app };
    if (name.endsWith("hooks/useMotionNavigate"))
      return { useMotionNavigate: () => (to) => navigation.push(to) };
    if (name.endsWith("utils/motion"))
      return {
        motionTokens: () => tokens,
        navigationMotion: motion,
        animateMotion: () => undefined,
      };
    if (name.endsWith(".css")) return {};
    if (/\.(jpg|png)$/.test(name)) return { default: name };
    if (!name.startsWith(".")) return require(name);
    const base = path.resolve(path.dirname(filename), name),
      target = [".ts", ".tsx", "/index.ts"]
        .map((ext) => base + ext)
        .find((file) => fs.existsSync(file));
    if (!target) throw Error(`Missing import ${name}`);
    return source(path.relative(root, target));
  };
  new Function("require", "module", "exports", code)(
    load,
    module,
    module.exports,
  );
  return module.exports;
}
function resolve(element) {
  if (element === null || element === undefined || typeof element === "boolean")
    return [];
  if (Array.isArray(element)) return element.flatMap(resolve);
  if (typeof element !== "object") return [String(element)];
  if (typeof element.type === "function")
    return resolve(element.type(element.props));
  if (typeof element.type === "symbol") return resolve(element.props.children);
  if (typeof element.type === "object" && element.type?.render)
    return resolve(element.type.render(element.props, null));
  return [
    {
      tag: element.type,
      props: element.props,
      children: resolve(element.props.children),
    },
  ];
}
function nodes(items = tree) {
  return items.flatMap((item) =>
    typeof item === "string" ? [] : [item, ...nodes(item.children)],
  );
}
function text(item) {
  return typeof item === "string" ? item : item.children.map(text).join("");
}
function find(tag, label) {
  const result = nodes().find(
    (node) => node.tag === tag && (label === undefined || text(node) === label),
  );
  assert.ok(result, `${tag} ${label} missing`);
  return result;
}
function render() {
  cursor = 0;
  cleanup = [];
  tree = resolve(React.createElement(page));
  return tree;
}
function mount(relative, name, route = "/profile", routeParams = {}) {
  page = source(relative)[name];
  uiState = [];
  params = routeParams;
  pathname = route;
  navigation = [];
  render();
}
function click(label) {
  find("button", label).props.onClick({ button: 0, preventDefault() {} });
  render();
}
function field(label, value, checked = false) {
  const labelNode = nodes().find(
    (node) => node.tag === "label" && text(node).startsWith(label),
  );
  assert.ok(labelNode, `Label ${label} missing`);
  const input = nodes([labelNode]).find((node) =>
    ["input", "select", "textarea"].includes(node.tag),
  );
  assert.ok(input, `Input ${label} missing`);
  input.props.onChange({ target: { value, checked } });
  render();
}
function submit() {
  find("form").props.onSubmit({ preventDefault() {} });
  render();
}

const data = source("src/data/dashboardData.ts");
const { createCoinDraft } = source("src/data/occasionData.ts");
const { draftConfiguration, getCoinRate } = source("src/data/coinData.ts");
const draft = createCoinDraft(),
  config = draftConfiguration(draft);
const digital = {
  id: "#DIGITAL",
  type: "Buy",
  purity: "24K",
  grams: 1,
  amount: 12000,
  pricePerGram: 12000,
  status: "Delivered",
  date: "01 Oct 2026",
  createdAt: "2026-10-01T10:00:00Z",
  productType: "digital-gold",
  transactionId: "TX-DIGITAL",
  paymentStatus: "demo-paid",
  paymentMethod: "UPI",
  pricingSnapshot: { pricePerGram: 12000, metalValue: 12000, total: 12000 },
};
const coin = {
  ...digital,
  id: "#COIN",
  productType: "personalized-coin",
  grams: 5,
  amount: 60000,
  status: "Processing",
  customization: {
    ...config,
    weight: 5,
    front: { ...config.front, message: "Our anniversary" },
  },
  transactionId: "TX-COIN",
};
const gift = {
  ...coin,
  id: "#GIFT",
  transactionId: "TX-GIFT",
  customization: { ...coin.customization, gift: true },
  createdAt: "2026-10-02T10:00:00Z",
};
const cancelled = {
  ...digital,
  id: "#CANCELLED",
  transactionId: undefined,
  status: "Cancelled",
  amount: 2500,
};
const fresh = () => ({
  user: {
    id: "fixture",
    fullName: "Demo User",
    email: "demo@example.test",
    phone: "+91 90000 00000",
    avatarInitial: "D",
  },
  balanceGrams: 2,
  orders: [digital, coin, gift, cancelled],
  coinDraft: createCoinDraft(),
  savingsPlan: {
    frequency: "monthly",
    amount: 2000,
    active: true,
    autoSave: false,
  },
  dashboardAccount: data.defaultDashboardAccount(),
  updateDashboardAccount: (update) => {
    app.dashboardAccount = update(app.dashboardAccount);
  },
  setCoinDraft: (update) => {
    app.coinDraft =
      typeof update === "function" ? update(app.coinDraft) : update;
  },
  setSavingsPlan: (plan) => {
    app.savingsPlan = plan;
  },
  updateProfile: (updates) => {
    app.user = { ...app.user, ...updates };
  },
  logout: () => {},
  clearNotifications: () => {},
});
app = fresh();
const portfolio = data.dashboardPortfolio(app.balanceGrams, app.orders);
check(() => assert.equal(portfolio.digitalGrams, 2));
check(() => assert.equal(portfolio.grams, 2));
check(() => assert.equal(portfolio.pendingCoinGrams, 10));
check(() => assert.equal(portfolio.invested, 12000 + data.DEMO_OPENING_RATE));
check(() => assert.equal(portfolio.value, getCoinRate("24K") * 2));
check(() => assert.equal(data.dashboardPortfolio(0, []).value, 0));
const delivered = data.dashboardPortfolio(2, [
  digital,
  { ...coin, status: "Delivered" },
]);
check(() => assert.equal(delivered.grams, 7));
check(() => assert.equal(delivered.pendingCoinGrams, 0));
const trans = data.dashboardTransactions([digital, coin, gift, cancelled]);
check(() =>
  assert.equal(
    trans.find((item) => item.id === "TX-DIGITAL").orders[0].pricePerGram,
    12000,
  ),
);
check(() =>
  assert.equal(trans.find((item) => item.id === "TX-COIN").category, "Coin"),
);
check(() =>
  assert.equal(trans.find((item) => item.id === "TX-GIFT").category, "Gift"),
);
check(() => assert.ok(!trans.some((item) => item.category === "Refund")));
const grouped = data.dashboardTransactions([
  digital,
  { ...digital, id: "#D2", grams: 0.5, amount: 6000 },
]);
check(() => assert.equal(grouped.length, 1));
check(() => assert.equal(grouped[0].amount, 18000));
const charts = data.PERFORMANCE_PERIODS.map((period) =>
  data.performancePoints(30000, period),
);
check(() =>
  assert.equal(new Set(charts.map((points) => JSON.stringify(points))).size, 6),
);
check(() => assert.ok(charts.every((points) => points.at(-1).value === 30000)));
let account = data.defaultDashboardAccount();
const address = {
  id: "home",
  label: "Home",
  name: "Demo",
  line: "1 Demo Lane",
  city: "Chennai",
  postalCode: "600001",
  isDefault: true,
};
account.addresses = data.upsertAddress([], address);
account.addresses = data.upsertAddress(account.addresses, {
  ...address,
  id: "work",
  label: "Work",
  isDefault: true,
});
check(() =>
  assert.equal(account.addresses.filter((item) => item.isDefault).length, 1),
);
check(() =>
  assert.equal(account.addresses.find((item) => item.isDefault).id, "work"),
);
account.addresses = data.removeDefaultItem(account.addresses, "work");
check(() => assert.equal(account.addresses[0].isDefault, true));
account.paymentMethods = data.addDemoMethod([], "Card", "card");
account.paymentMethods = data.addDemoMethod(
  account.paymentMethods,
  "UPI",
  "upi",
);
account.paymentMethods = data.setDefaultItem(account.paymentMethods, "upi");
check(() =>
  assert.equal(
    account.paymentMethods.filter((item) => item.isDefault).length,
    1,
  ),
);
account.savedDesigns = [
  data.newSavedDesign(config, "design", "2026-10-02T12:00:00Z"),
];
account.readNotifications = ["order-TX-DIGITAL"];
account.preferences.hidePortfolio = true;
const roundtrip = data.restoreDashboardAccount(
  JSON.parse(JSON.stringify(account)),
);
check(() => assert.deepEqual(roundtrip.savedDesigns[0].config, config));
check(() => assert.equal(roundtrip.preferences.hidePortfolio, true));
check(() =>
  assert.deepEqual(roundtrip.readNotifications, ["order-TX-DIGITAL"]),
);
check(() =>
  assert.equal(
    roundtrip.paymentMethods.find((item) => item.isDefault).kind,
    "UPI",
  ),
);
check(() =>
  assert.equal(
    data.restoreDashboardAccount({
      paymentMethods: [
        { id: "bad", kind: "Card", label: "real secret", isDefault: true },
      ],
    }).paymentMethods[0].label,
    data.DEMO_PAYMENT_LABELS.Card,
  ),
);
const restored = data.restoreSavedDesign(draft, coin.customization);
check(() =>
  assert.equal(
    restored.customizations[coin.customization.occasion].front.message,
    "Our anniversary",
  ),
);
check(() => assert.equal(restored.editingCartId, null));

const appSource = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
const registered = Array.from(
  appSource.matchAll(/(?:path:\s*|path=)['"]([^'"]+)['"]/g),
  (match) => match[1],
);
function routeExists(url) {
  return (
    typeof url === "string" &&
    registered.some((route) =>
      new RegExp("^" + route.replace(/:[^/]+/g, "[^/]+") + "$").test(
        url.split("?")[0],
      ),
    )
  );
}
const pages = [
  ["src/pages/Profile.tsx", "Profile", "/profile"],
  ["src/pages/EditProfile.tsx", "EditProfile", "/profile/edit"],
  ["src/pages/profile/Portfolio.tsx", "Portfolio", "/profile/portfolio"],
  [
    "src/pages/profile/Transactions.tsx",
    "Transactions",
    "/profile/transactions",
  ],
  [
    "src/pages/profile/TransactionDetails.tsx",
    "TransactionDetails",
    "/profile/transactions/TX-COIN",
    { transactionId: "TX-COIN" },
  ],
  [
    "src/pages/profile/DashboardOrders.tsx",
    "DashboardOrders",
    "/profile/orders",
  ],
  [
    "src/pages/profile/DashboardOrderDetails.tsx",
    "DashboardOrderDetails",
    "/profile/orders/COIN",
    { orderId: "COIN" },
  ],
  [
    "src/pages/profile/SavedDesigns.tsx",
    "SavedDesigns",
    "/profile/saved-designs",
  ],
  [
    "src/pages/profile/PaymentMethods.tsx",
    "PaymentMethods",
    "/profile/payment-methods",
  ],
  ["src/pages/profile/Addresses.tsx", "Addresses", "/profile/addresses"],
  ["src/pages/profile/Settings.tsx", "ProfileSettings", "/profile/settings"],
  ["src/pages/profile/Notifications.tsx", "Notifications", "/notifications"],
  ["src/pages/profile/Savings.tsx", "DashboardSavings", "/profile/savings"],
  ["src/pages/ContactSupport.tsx", "ContactSupport", "/help/contact"],
  ["src/pages/HelpSupport.tsx", "HelpSupport", "/help"],
  ["src/pages/TermsPolicies.tsx", "TermsPolicies", "/policies"],
];
for (const [file, name, route, routeParams] of pages) {
  app = fresh();
  mount(file, name, route, routeParams || {});
  check(() =>
    assert.ok(
      nodes().some((node) => node.tag === "h1"),
      `${route} heading missing`,
    ),
  );
  check(() => assert.ok(routeExists(route), `${route} unregistered`));
  for (const link of nodes().filter((node) => node.tag === "a"))
    check(() =>
      assert.ok(
        routeExists(link.props.href),
        `Broken link ${link.props.href} on ${route}`,
      ),
    );
  for (const button of nodes().filter((node) => node.tag === "button"))
    check(() =>
      assert.ok(
        typeof button.props.onClick === "function" ||
          button.props.type === "submit" ||
          button.props.disabled,
        `Dead button ${text(button)} on ${route}`,
      ),
    );
}
// Stateful interactions run against component handlers with a local context fixture.
app = fresh();
mount("src/pages/profile/Addresses.tsx", "Addresses");
click("Add address");
field("Recipient", "Demo Recipient");
field("Street address", "2 Example Road");
field("City", "Chennai");
field("PIN code", "600002");
submit();
check(() =>
  assert.equal(app.dashboardAccount.addresses[0].line, "2 Example Road"),
);
click("Edit");
field("Street address", "3 Example Road");
submit();
check(() => assert.equal(app.dashboardAccount.addresses.length, 1));
check(() =>
  assert.equal(app.dashboardAccount.addresses[0].line, "3 Example Road"),
);
click("Delete");
click("Keep address");
check(() => assert.equal(app.dashboardAccount.addresses.length, 1));
click("Delete");
click("Remove address");
check(() => assert.equal(app.dashboardAccount.addresses.length, 0));
app = fresh();
mount("src/pages/profile/PaymentMethods.tsx", "PaymentMethods");
click("Add demo method");
check(() =>
  assert.equal(
    app.dashboardAccount.paymentMethods[0].label,
    data.DEMO_PAYMENT_LABELS.UPI,
  ),
);
field("Demo method", "Card");
click("Add demo method");
click("Set default");
check(() =>
  assert.equal(
    app.dashboardAccount.paymentMethods.find((item) => item.isDefault).kind,
    "Card",
  ),
);
click("Delete demo method");
check(() => assert.equal(app.dashboardAccount.paymentMethods.length, 1));
app = fresh();
mount("src/pages/profile/SavedDesigns.tsx", "SavedDesigns");
click("Save current draft");
click("Save current draft");
check(() => assert.equal(app.dashboardAccount.savedDesigns.length, 1));
app.dashboardAccount = data.restoreDashboardAccount(
  JSON.parse(JSON.stringify(app.dashboardAccount)),
);
render();
click("Save current draft");
check(() => assert.equal(app.dashboardAccount.savedDesigns.length, 1));
click("View design");
check(() => assert.equal(navigation.at(-1), "/craft/preview"));
click("Delete");
check(() => assert.equal(app.dashboardAccount.savedDesigns.length, 0));
click("Undo");
check(() => assert.equal(app.dashboardAccount.savedDesigns.length, 1));
app = fresh();
mount("src/pages/profile/Settings.tsx", "ProfileSettings");
field("Hide portfolio values", "", true);
check(() => assert.equal(app.dashboardAccount.preferences.hidePortfolio, true));
field("Preferred language", "Tamil");
check(() => assert.equal(app.dashboardAccount.preferences.language, "Tamil"));
field("Orders", "", false);
check(() =>
  assert.equal(app.dashboardAccount.preferences.notifications.Orders, false),
);
app = fresh();
mount("src/pages/profile/Notifications.tsx", "Notifications");
click("Mark all as read");
check(() => assert.ok(app.dashboardAccount.readNotifications.length > 3));
check(() =>
  assert.ok(!source("src/hooks/useDashboardData.ts").useDashboardData().unread),
);
click("Mark unread");
check(() =>
  assert.equal(
    source("src/hooks/useDashboardData.ts").useDashboardData().unread,
    1,
  ),
);
app = fresh();
mount("src/pages/profile/Transactions.tsx", "Transactions");
click("Refund");
check(() =>
  assert.ok(tree.map(text).join("").includes("No matching transactions")),
);
click("Show all transactions");
field("Sort", "Highest Amount");
check(() =>
  assert.ok(
    nodes()
      .find(
        (node) =>
          node.tag === "a" &&
          node.props.href?.startsWith("/profile/transactions/"),
      )
      .props.href.includes("TX-GIFT") ||
      nodes()
        .find(
          (node) =>
            node.tag === "a" &&
            node.props.href?.startsWith("/profile/transactions/"),
        )
        .props.href.includes("TX-COIN"),
  ),
);
click("Coin");
check(() =>
  assert.equal(
    nodes().filter(
      (node) =>
        node.tag === "a" &&
        node.props.href?.startsWith("/profile/transactions/"),
    ).length,
    1,
  ),
);
app = fresh();
mount("src/pages/profile/DashboardOrders.tsx", "DashboardOrders");
click("Cancelled");
check(() =>
  assert.equal(
    nodes().filter(
      (node) =>
        node.tag === "a" && node.props.href?.startsWith("/profile/orders/"),
    ).length,
    1,
  ),
);
click("Active");
check(() =>
  assert.equal(
    nodes().filter(
      (node) =>
        node.tag === "a" && node.props.href?.startsWith("/profile/orders/"),
    ).length,
    2,
  ),
);
app = fresh();
mount("src/pages/profile/Savings.tsx", "DashboardSavings");
field("Contribution amount", "2500");
field("Monthly savings goal", "7500");
submit();
check(() => assert.equal(app.savingsPlan.amount, 2500));
check(() => assert.equal(app.dashboardAccount.monthlyGoal, 7500));
click("Pause plan");
check(() => assert.equal(app.savingsPlan.active, false));
click("Resume plan");
check(() => assert.equal(app.savingsPlan.active, true));
app = fresh();
mount("src/pages/profile/Portfolio.tsx", "Portfolio");
const oldPath = nodes()
  .filter((node) => node.tag === "path")
  .map((node) => node.props.d)
  .join("");
click("1Y");
check(() =>
  assert.notEqual(
    nodes()
      .filter((node) => node.tag === "path")
      .map((node) => node.props.d)
      .join(""),
    oldPath,
  ),
);
app = fresh();
mount("src/pages/ContactSupport.tsx", "ContactSupport");
field("Subject", "Demo enquiry");
field("Your message", "A local test request");
submit();
check(() => assert.equal(app.dashboardAccount.supportRequests.length, 1));
check(() =>
  assert.ok(tree.map(text).join("").includes("Request saved in this browser")),
);
global.document = { documentElement: { dataset: {} }, querySelector: () => ({ focus() {} }) };
app = fresh();
mount("src/pages/EditProfile.tsx", "EditProfile");
field("Full name", "Updated Demo");
field("Email address", "updated@example.test");
submit();
check(() => assert.equal(app.user.fullName, "Updated Demo"));
check(() => assert.equal(app.user.email, "updated@example.test"));
check(() =>
  assert.ok(tree.map(text).join("").includes("Your profile has been saved")),
);
field("Email address", "invalid");
submit();
check(() => assert.equal(app.user.email, "updated@example.test"));
app = fresh();
mount(
  "src/pages/profile/DashboardOrderDetails.tsx",
  "DashboardOrderDetails",
  "/profile/orders/missing",
  { orderId: "missing" },
);
check(() => assert.ok(tree.map(text).join("").includes("Order not found")));
mount(
  "src/pages/profile/TransactionDetails.tsx",
  "TransactionDetails",
  "/profile/transactions/missing",
  { transactionId: "missing" },
);
check(() =>
  assert.ok(tree.map(text).join("").includes("Transaction not found")),
);
const css = fs.readFileSync(
  path.join(root, "src/components/dashboard/dashboard.css"),
  "utf8",
);
for (const size of ["768px", "1024px"])
  check(() => assert.ok(css.includes(size)));
check(() => assert.ok(!css.includes("backdrop-filter")));
check(() => assert.ok(appSource.includes("lazy(() => import")));
check(() =>
  assert.ok(
    fs
      .readFileSync(path.join(root, "src/context/AppContext.tsx"), "utf8")
      .includes("dashboardAccount: restoreDashboardAccount"),
  ),
);
check(() =>
  assert.ok(
    fs
      .readFileSync(
        path.join(root, "src/components/motion/MotionProvider.tsx"),
        "utf8",
      )
      .includes("reducedMotion={reduced ? 'always' : 'never'}"),
  ),
);
app = fresh();
mount("src/pages/HelpSupport.tsx", "HelpSupport");
click("Craft");
check(() =>
  assert.equal(
    nodes().filter((node) => node.props["aria-controls"]?.startsWith("faq-"))
      .length,
    2,
  ),
);
click("How do I save a personalized coin design?");
check(() =>
  assert.equal(
    find("button", "How do I save a personalized coin design?").props[
      "aria-expanded"
    ],
    true,
  ),
);
click("How do I save a personalized coin design?");
check(() =>
  assert.equal(
    find("button", "How do I save a personalized coin design?").props[
      "aria-expanded"
    ],
    false,
  ),
);
field("Search frequently asked questions", "no-such-answer");
check(() => assert.ok(tree.map(text).join("").includes("No matching answers")));
click("Show all answers");
check(() =>
  assert.equal(
    nodes().filter((node) => node.props["aria-controls"]?.startsWith("faq-"))
      .length,
    data.DASHBOARD_FAQS.length,
  ),
);
const sanitized = data.restoreDashboardAccount({
  paymentMethods: [
    {
      id: "safe",
      kind: "Card",
      isDefault: true,
      label: "Secret",
      cardNumber: "should-not-persist",
      cvv: "fake",
    },
  ],
});
check(() =>
  assert.deepEqual(Object.keys(sanitized.paymentMethods[0]).sort(), [
    "id",
    "isDefault",
    "kind",
    "label",
  ]),
);
check(() =>
  assert.ok(
    data
      .dashboardNotifications(app.orders)
      .every((note) => typeof note.to === "string" && routeExists(note.to)),
  ),
);
app.dashboardAccount.preferences.hidePortfolio = true;
mount("src/pages/profile/Portfolio.tsx", "Portfolio");
check(() => assert.equal(nodes().find(node => node.props.className === 'sr-only').children.join(''), "••••"));
check(() =>
  assert.ok(
    nodes()
      .filter((node) => node.tag === "dd")
      .slice(0, 3)
      .every((node) => text(node) === "••••"),
  ),
);
reduced = true;
app = fresh();
mount("src/pages/profile/Portfolio.tsx", "Portfolio");
check(() =>
  assert.ok(
    nodes()
      .filter((node) => node.tag === "section")
      .every(
        (node) =>
          node.props.initial === undefined || node.props.initial === false,
      ),
  ),
);
// Real React + Router + Framer + Lucide render smoke checks. No DOM layout or
// browser interaction is simulated here; account context remains a fixture.
actualFramework = true;
modules.clear();
const { renderToStaticMarkup } = require("react-dom/server");
const { MemoryRouter, Routes, Route } = require("react-router-dom");
for (const [file, name, route, routeParams] of pages) {
  app = fresh();
  const Component = source(file)[name];
  const routePattern = routeParams?.transactionId
    ? "/profile/transactions/:transactionId"
    : routeParams?.orderId
      ? "/profile/orders/:orderId"
      : route;
  const markup = renderToStaticMarkup(
    React.createElement(
      MemoryRouter,
      { initialEntries: [route] },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, {
          path: routePattern,
          element: React.createElement(Component),
        }),
      ),
    ),
  );
  check(() =>
    assert.ok(
      markup.includes("<h1"),
      `Real framework render failed for ${route}`,
    ),
  );
  check(() =>
    assert.ok(
      markup.includes("Main navigation"),
      `Navigation missing in real render of ${route}`,
    ),
  );
}
console.log(
  `${checks} dashboard checks passed: routes and links, button handlers, forms, persistence, filters, charts, saved designs, defaults, notifications, historical data, reduced-motion props, empty states and real-framework render smoke checks. Context and UI handlers use local fixtures; this is not a browser viewport test.`,
);
