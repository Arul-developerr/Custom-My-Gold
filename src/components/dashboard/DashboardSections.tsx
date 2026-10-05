import {
  ArrowUpRight,
  Coins,
  CalendarDays,
  Gem,
  Gift,
  MapPin,
  CreditCard,
  Bell,
  Settings,
  CircleHelp,
  FileText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { useDashboardData } from "../../hooks/useDashboardData";
import {
  DASHBOARD_LINKS,
  DASHBOARD_QUICK_ACTIONS,
  orderPath,
  productName,
  memberSince,
  dashboardGreeting,
} from "../../data/dashboardData";
import { draftConfiguration } from "../../data/coinData";
import { formatCurrency } from "../../data/goldData";
import type { DashboardTransaction } from "../../types/dashboard";
import type { Order } from "../../types";
import {
  DashboardAvatar,
  DashboardLink,
  DashboardSectionTitle,
  DashboardEmpty,
  DashboardFacts,
  DashboardReveal,
} from "./DashboardLayout";
import { GoldPerformanceChart } from "./GoldPerformanceChart";
import { m } from "framer-motion";
import { Reveal } from "../motion/Reveal";
import { AnimatedNumber } from "../motion/AnimatedNumber";
import { useMotionSettings } from "../motion/useMotionSettings";

const ICONS = {
  gold: Coins,
  calendar: CalendarDays,
  gem: Gem,
  gift: Gift,
  pin: MapPin,
  card: CreditCard,
  bell: Bell,
  settings: Settings,
  help: CircleHelp,
  file: FileText,
  shield: ShieldCheck,
  user: UserRound,
};
export function UserGreeting() {
  const { user, orders } = useDashboardData();
  return (
    <Reveal as="div" className="dash-greeting">
      <div>
        <p className="dash-eyebrow">{dashboardGreeting()},</p>
        <h1>{user.fullName.split(" ")[0]}</h1>
        <p>Your gold journey, all in one place.</p>
        <span className="dash-member">
          Member since {memberSince(user, orders)} · Demo account
        </span>
      </div>
      <DashboardLink
        to="/profile/edit"
        className="dash-greeting-profile"
        label="Edit your profile"
      >
        <DashboardAvatar size="large" />
        <span>
          Edit profile
          <ArrowUpRight size={13} aria-hidden="true" />
        </span>
      </DashboardLink>
    </Reveal>
  );
}
export function PortfolioSummary() {
  const { portfolio, portfolioMoney } = useDashboardData();
  return (
    <DashboardReveal className="dash-portfolio">
      <div className="dash-portfolio-top">
        <p className="dash-eyebrow">TOTAL GOLD PORTFOLIO</p>
        <span className="dash-demo-badge">{portfolio.grams > 0 ? "Illustrative portfolio" : "No holdings yet"}</span>
      </div>
      <strong className="dash-wealth"><AnimatedNumber value={portfolio.value} format={portfolioMoney} enabled={portfolioMoney(portfolio.value) !== '••••'} /></strong>
      <div className="dash-portfolio-return">
        <span>
          {portfolio.invested > 0 ? `${portfolio.returns >= 0 ? "+" : "−"}${Math.abs(portfolio.returnPercent).toFixed(2)}%` : "0%"}
        </span>
        <p>{portfolio.grams.toFixed(portfolio.grams > 0 ? 4 : 2)} g gold owned</p>
      </div>
      <DashboardFacts
        items={[
          {
            label: "Invested · demo basis",
            value: portfolioMoney(portfolio.invested),
          },
          {
            label: "Today · illustrative change",
            value: portfolioMoney(portfolio.todayChange),
          },
          {
            label: "Indicative returns",
            value: portfolioMoney(portfolio.returns),
          },
        ]}
      />
      <div className="dash-portfolio-bottom">
        <p>{portfolio.grams > 0 ? "Reference quotes · not live prices" : "Start your gold journey"}</p>
        <DashboardLink to="/profile/portfolio" className="dash-text-link">
          View portfolio
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
      </div>
    </DashboardReveal>
  );
}
export function PerformancePreview() {
  const { portfolio } = useDashboardData();
  return (
    <DashboardReveal className="dash-panel">
      <GoldPerformanceChart value={portfolio.value} compact />
    </DashboardReveal>
  );
}
export function DashboardQuickActions() {
  return (
    <m.nav className="dash-quick-actions" aria-label="Gold account actions" data-motion-managed initial="initial" whileInView="visible" viewport={{ once: true, amount: 0.08 }}>
      {DASHBOARD_QUICK_ACTIONS.map((action) => {
        const Icon = ICONS[action.icon];
        return (
          <DashboardLink key={action.label} to={action.to}>
            <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
            <strong>{action.label}</strong>
            <span>{action.description}</span>
          </DashboardLink>
        );
      })}
    </m.nav>
  );
}
export function GoldHoldings({ full = false }: { full?: boolean }) {
  const { portfolio, portfolioMoney } = useDashboardData();
  return (
    <DashboardReveal className="dash-ledger-section">
      <DashboardSectionTitle
        title="My gold"
        eyebrow="YOUR HOLDINGS"
        to={full ? undefined : "/profile/portfolio"}
        action="View holdings"
      />
      {portfolio.holdings.length ? (
        <div className="dash-holdings">
          {portfolio.holdings.map((holding) => (
            <div key={holding.id} className="dash-holding">
              <div>
                <Coins size={21} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <strong>
                    {holding.purity} {holding.product}
                  </strong>
                  <small>
                    {holding.opening
                      ? "Illustrative opening cost basis"
                      : "Saved purchase cost basis"}
                  </small>
                </span>
              </div>
              <p>
                <strong>{holding.grams.toFixed(4)} g</strong>
                <span>{portfolioMoney(holding.value)}</span>
              </p>
              {full && (
                <dl>
                  <div>
                    <dt>Invested</dt>
                    <dd>{portfolioMoney(holding.invested)}</dd>
                  </div>
                  <div>
                    <dt>Indicative return</dt>
                    <dd>{portfolioMoney(holding.value - holding.invested)}</dd>
                  </div>
                </dl>
              )}
            </div>
          ))}
        </div>
      ) : (
        <DashboardEmpty
          title="Your first gram starts here"
          to="/buy"
          action="Explore gold"
        >
          No gold holdings in this demo account yet.
        </DashboardEmpty>
      )}
      {portfolio.pendingCoinGrams > 0 && (
        <p className="dash-note">
          {portfolio.pendingCoinGrams} g of personalized coins in processing,
          excluded from owned holdings.
        </p>
      )}
    </DashboardReveal>
  );
}
export function SavingsSummary() {
  const { savingsPlan, dashboardAccount, orders } = useDashboardData();
  const { config, reduced } = useMotionSettings();
  const investedThisMonth = orders
    .filter(
      (order) =>
        order.type === "Save" &&
        order.status === "Delivered" &&
        new Date(order.createdAt || order.date).toLocaleDateString("en-CA", {
          month: "2-digit",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        }) ===
          new Date().toLocaleDateString("en-CA", {
            month: "2-digit",
            year: "numeric",
            timeZone: "Asia/Kolkata",
          }),
    )
    .reduce((sum, order) => sum + order.amount, 0);
  return (
    <DashboardReveal className="dash-savings">
      <p className="dash-eyebrow">A LITTLE, REGULARLY</p>
      <h2>Your gold savings</h2>
      {savingsPlan ? (
        <>
          <strong className="dash-savings-value">
            {formatCurrency(savingsPlan.amount)}
            <small>
              {" "}
              /{" "}
              {
                {
                  daily: "day",
                  weekly: "week",
                  monthly: "month",
                  custom: "contribution",
                }[savingsPlan.frequency]
              }
            </small>
          </strong>
          <p>
            {savingsPlan.active ? "Active demo plan" : "Plan paused"} ·{" "}
            {savingsPlan.autoSave
              ? "Auto-save preference on"
              : "Manual preference"}
          </p>
          <div className="dash-progress-copy">
            <span>This month · recorded savings</span>
            <strong>
              {formatCurrency(investedThisMonth)} /{" "}
              {formatCurrency(dashboardAccount.monthlyGoal)}
            </strong>
          </div>
          <m.progress
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: 'left' }}
            transition={{ duration: reduced ? 0 : config.major, ease: config.ease }}
            value={Math.min(investedThisMonth, dashboardAccount.monthlyGoal)}
            max={dashboardAccount.monthlyGoal}
            aria-label="Recorded savings toward monthly goal"
          />
          <p className="dash-note">
            No automatic payment or future execution is scheduled in this demo.
          </p>
          <DashboardLink to="/profile/savings" className="dash-text-link">
            Manage savings
            <ArrowUpRight size={16} aria-hidden="true" />
          </DashboardLink>
        </>
      ) : (
        <>
          <p>A steady habit. A meaningful future.</p>
          <p className="dash-note">You haven't started a savings plan yet.</p>
          <DashboardLink to="/save" className="dash-primary">
            Start your savings
            <ArrowUpRight size={16} aria-hidden="true" />
          </DashboardLink>
        </>
      )}
    </DashboardReveal>
  );
}
export function GoldStories() {
  const { dashboardAccount, coinDraft } = useDashboardData();
  const config = draftConfiguration(coinDraft);
  const saved = dashboardAccount.savedDesigns;
  const story = saved[0]?.config || config;
  return (
    <DashboardReveal className="dash-stories">
      <p className="dash-eyebrow">YOUR GOLD STORIES</p>
      <Gem size={26} strokeWidth={1.3} aria-hidden="true" />
      <h2>
        {saved[0]?.name || config.front.message || "A story only you can tell"}
      </h2>
      <p>
        {saved.length
          ? `${saved.length} saved design${saved.length === 1 ? "" : "s"}`
          : "Your current draft · not yet saved"}
      </p>
      <span>
        {story.purity} · {story.weight} g personalized gold coin
      </span>
      <div className="dash-story-actions">
        <DashboardLink
          to={saved.length ? "/profile/saved-designs" : "/craft/preview"}
          className="dash-text-link"
        >
          {saved.length ? "View saved designs" : "View draft"}
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
        <DashboardLink to="/personalized-coin" className="dash-text-link">
          Create a coin
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
      </div>
    </DashboardReveal>
  );
}
export function TransactionList({ items }: { items: DashboardTransaction[] }) {
  return (
    <Reveal as="div" className="dash-list">
      {items.map((transaction) => (
        <DashboardLink
          key={transaction.id}
          to={`/profile/transactions/${encodeURIComponent(transaction.id)}`}
          className="dash-list-row"
        >
          <span className="dash-list-icon">
            {transaction.category === "Coin" ||
            transaction.category === "Gift" ? (
              <Gem size={19} aria-hidden="true" />
            ) : (
              <Coins size={19} aria-hidden="true" />
            )}
          </span>
          <span className="dash-list-copy">
            <strong>{transaction.title}</strong>
            <small>
              {transaction.grams >= 0 ? "+" : ""}
              {transaction.grams.toFixed(4)} g · {transaction.orders[0].purity}
            </small>
            <small>{transaction.date}</small>
          </span>
          <span className="dash-list-value">
            <strong>{formatCurrency(transaction.amount)}</strong>
            <small>{transaction.status}</small>
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
      ))}
    </Reveal>
  );
}
export function OrderList({ items }: { items: Order[] }) {
  return (
    <Reveal as="div" className="dash-list">
      {items.map((order) => (
        <DashboardLink
          key={order.id}
          to={orderPath(order)}
          className="dash-list-row"
        >
          <span className="dash-list-icon">
            <Gem size={19} aria-hidden="true" />
          </span>
          <span className="dash-list-copy">
            <strong>{productName(order)}</strong>
            <small>{order.id}</small>
            <small>
              {order.grams} g · {order.purity} · {order.date}
            </small>
          </span>
          <span className="dash-list-value">
            <strong>{formatCurrency(order.amount)}</strong>
            <small
              className={`dash-status status-${order.status.toLowerCase()}`}
            >
              {order.status}
            </small>
          </span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
      ))}
    </Reveal>
  );
}
export function AccountShortcuts() {
  return (
    <DashboardReveal className="dash-account">
      <DashboardSectionTitle title="Your account" eyebrow="MADE FOR YOU" />
      {DASHBOARD_LINKS.map((item) => {
        const Icon = ICONS[item.icon];
        return (
          <DashboardLink
            key={item.to}
            to={item.to}
            className="dash-account-link"
          >
            <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
            <span>{item.label}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </DashboardLink>
        );
      })}
    </DashboardReveal>
  );
}
