import { useLocation } from 'react-router-dom';
import { PageLayout } from '../../layout/PageLayout';
import { MobileHeader } from '../../home/MobileHeader';
import { DashboardLayout } from '../../dashboard/DashboardLayout';
import { PaymentLayout } from '../../payment/PaymentLayout';
import { Skeleton, SkeletonText, SkeletonCircle, SkeletonCard, SkeletonImage, SkeletonButton, SkeletonList } from '../Skeleton';
import '../../home/home.css';
import '../../invest/invest.css';
import '../../craft/craft.css';
import '../../../styles/investment-products.css';

const Heading = () => <div className="skeleton-heading"><Skeleton width="30%" height={10} /><Skeleton width="75%" height={40} /><SkeletonText /></div>;
const Choices = ({ count = 4 }: { count?: number }) => <div className="skeleton-choices">{Array.from({ length: count }, (_, i) => <Skeleton key={i} height={44} radius={12} />)}</div>;
const Fields = ({ count = 3 }: { count?: number }) => <>{Array.from({ length: count }, (_, i) => <div className="skeleton-field" key={i}><Skeleton width="40%" height={12} /><Skeleton height={54} radius={12} /></div>)}</>;
const Facts = ({ count = 4 }: { count?: number }) => <div className="skeleton-stack">{Array.from({ length: count }, (_, i) => <div className="flex justify-between gap-4" key={i}><Skeleton width="40%" height={12} /><Skeleton width="28%" height={18} /></div>)}</div>;
const Summary = () => <SkeletonCard dark className="skeleton-summary"><Skeleton width="45%" height={12} /><Skeleton width="60%" height={62} /><Skeleton width="50%" /><Facts count={3} /><SkeletonButton /></SkeletonCard>;
const Actions = () => <div className="skeleton-actions">{Array.from({ length: 4 }, (_, i) => <div key={i}><SkeletonCircle size={40} /><Skeleton width="75%" height={12} /><Skeleton width="65%" height={10} /></div>)}</div>;
const Education = () => <div className="ip-education"><SkeletonCard><Skeleton width="65%" height={25} /><Facts count={3} /></SkeletonCard><SkeletonCard><Skeleton width="55%" height={25} /><Facts /></SkeletonCard><SkeletonCard className="ip-information"><SkeletonText lines={4} /></SkeletonCard></div>;
const Ticker = () => <section className="home-quotes"><div className="skeleton-ticker">{Array.from({ length: 4 }, (_, i) => <div key={i}><SkeletonCircle size={28} /><SkeletonText lines={3} /></div>)}</div></section>;

/** Uses the current Home's container units and desktop grid positions. */
function HomeSkeleton() {
  return <div className="home-design home-liquid-glass"><PageLayout noPadding customHeader={<MobileHeader />}><div className="animate-in bg-cream-100">
    <Ticker /><section className="home-hero"><SkeletonCard dark className="skeleton-home-hero"><Skeleton width="35%" height={12} /><Skeleton width="48%" height="16cqi" /><SkeletonText width="55%" /><Skeleton width="55%" height="8cqi" radius={999} /></SkeletonCard></section>
    <section className="home-worlds"><div className="skeleton-world-heading"><Skeleton width="70%" height="4.9cqi" /><Skeleton width="60%" height="2.3cqi" /></div><div className="skeleton-worlds">{Array.from({ length: 4 }, (_, i) => <SkeletonCard key={i}><SkeletonImage className="skeleton-image-world" /><div className="skeleton-world-copy"><Skeleton width="70%" height="2.85cqi" /><SkeletonText /></div></SkeletonCard>)}</div></section>
    <section className="home-portfolio"><div className="skeleton-dark skeleton-home-portfolio"><div className="flex items-center gap-3"><SkeletonCircle size="8cqi" /><SkeletonText width="60%" /></div><div className="grid grid-cols-2 gap-4"><Skeleton height="8cqi" /><Skeleton height="8cqi" /></div></div></section>
    <section className="home-coin"><div className="skeleton-home-coin"><div className="skeleton-stack"><Skeleton width="50%" height={8} /><Skeleton width="90%" height="7cqi" /><SkeletonText lines={1} /><Skeleton width="65%" height="6cqi" radius={999} /></div><SkeletonImage /></div></section>
    <section className="home-savings"><SkeletonCard dark className="skeleton-home-savings"><Skeleton width="65%" height="7cqi" /><Skeleton width="50%" height={10} /><Skeleton width="35%" height="6cqi" radius={999} /></SkeletonCard></section>
  </div></PageLayout></div>;
}

function InvestmentSkeleton({ path }: { path: string }) {
  const gateway = path === '/invest';
  const discovery = ['/invest/mutual-funds', '/invest/etf'].includes(path);
  const review = path.endsWith('/review');
  const calculator = path === '/invest/sip' || path === '/invest/fd' || path.endsWith('/invest');
  return <div className="investment-product-design"><PageLayout customHeader={<MobileHeader />} noPadding><div className="ip-content">
    {!gateway && <Skeleton width={110} height={44} />}<Heading />
    {gateway ? <><div className="ip-product-grid"><div className="ip-featured-product skeleton-featured skeleton-dark"><SkeletonImage /><div className="skeleton-product-copy"><Heading /><SkeletonText /><Skeleton width="50%" /></div></div>{Array.from({ length: 4 }, (_, i) => <div key={i} className="ip-product-card"><SkeletonImage className="skeleton-product-image" /><div className="skeleton-product-copy"><Skeleton width="35%" height={10} /><Skeleton width="70%" height={26} /><SkeletonText /><Skeleton height={32} /></div></div>)}</div><Heading /></>
      : discovery ? <><SkeletonCard dark><Skeleton width="40%" /><Skeleton width="70%" height={30} /><SkeletonText lines={3} /></SkeletonCard><SkeletonCard><Choices /><Skeleton height={46} /></SkeletonCard><Skeleton width={100} height={12} /><div className="ip-instrument-grid">{Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i}><div className="flex justify-between"><Skeleton width="25%" height={28} radius={999} /><Skeleton width="25%" height={10} /></div><Skeleton width="80%" height={26} /><Facts count={3} /><Skeleton height={32} /></SkeletonCard>)}</div><Education /></>
      : review ? <div className="ip-review-grid"><SkeletonCard><Heading /><Facts count={6} /><SkeletonText lines={4} /></SkeletonCard><SkeletonCard><Skeleton width="40%" height={12} /><Skeleton width="70%" height={40} /><SkeletonText lines={4} /><SkeletonButton /><SkeletonButton /></SkeletonCard></div>
      : <><div className="ip-workspace">{calculator ? <SkeletonCard dark className="skeleton-hero"><Heading /><SkeletonText width="70%" lines={3} /></SkeletonCard> : <SkeletonCard><Heading /><Skeleton width="35%" height={40} /><Choices count={5} /><Skeleton height={170} /><SkeletonText /></SkeletonCard>}
        <SkeletonCard className="ip-calculator"><Skeleton width="65%" height={26} />{calculator ? <>{path === '/invest/sip' && <Choices count={3} />}<Fields count={1} /><Choices count={4} />{!path.endsWith('/invest') && <Choices count={5} />}<SkeletonCard dark><Facts count={path === '/invest/sip' ? 4 : 3} /></SkeletonCard><SkeletonText /><SkeletonButton /><SkeletonText lines={1} /></> : <><Facts count={5} /><SkeletonButton /><SkeletonText /></>}</SkeletonCard>
      </div><Education /></>}
    <SkeletonText lines={2} />
  </div></PageLayout></div>;
}

function AccountSkeleton({ path }: { path: string }) {
  const profile = path === '/profile', portfolio = path === '/profile/portfolio';
  const transactions = path === '/profile/transactions', orders = path === '/profile/orders';
  const notifications = path === '/notifications';
  const form = ['/profile/edit', '/help/contact'].includes(path);
  const detail = path.includes('/transactions/') || path.includes('/orders/');
  return <DashboardLayout><div className="skeleton-stack">
    {profile ? <div className="dash-greeting"><Heading /><SkeletonCircle size={64} /></div> : <><Skeleton width={130} height={44} /><Heading /></>}
    {profile ? <div className="dash-dashboard-grid"><div className="dash-primary-column"><Summary /><Actions /><SkeletonCard><Heading /><Facts count={3} /></SkeletonCard><Heading /><SkeletonList count={3} /><Heading /><SkeletonList count={2} orders /></div><aside className="dash-secondary-column"><SkeletonCard dark><Heading /><SkeletonText lines={3} /><SkeletonButton /></SkeletonCard><SkeletonCard><Heading /><Facts count={5} /><Skeleton height={8} /><Choices count={2} /></SkeletonCard><SkeletonCard><Heading /><Facts count={6} /></SkeletonCard></aside></div>
      : portfolio ? <><div className="dash-detail-grid"><div className="dash-page-stack"><Summary /><SkeletonCard><Choices count={6} /><Skeleton height={170} /><SkeletonText /></SkeletonCard><SkeletonCard><Heading /><Facts count={3} /></SkeletonCard></div><aside className="dash-page-stack"><SkeletonCard><Heading /><SkeletonText /></SkeletonCard><SkeletonCard><Heading /><SkeletonText lines={6} /></SkeletonCard></aside></div><Heading /><SkeletonList /></>
      : transactions || orders || notifications ? <><Choices count={notifications ? 5 : 4} /><Skeleton width="25%" height={12} /><SkeletonList count={notifications ? 4 : 6} orders={orders} /></>
      : form ? <div className="dash-form"><SkeletonCard>{path === '/profile/edit' && <SkeletonCircle size={64} />}<Fields count={path === '/profile/edit' ? 5 : 2} />{path === '/help/contact' && <Skeleton height={130} />}<SkeletonButton /></SkeletonCard></div>
      : path === '/help' ? <div className="dash-detail-grid"><div className="skeleton-stack"><Fields count={1} /><Choices /><SkeletonList count={6} /></div><SkeletonCard><Heading /><SkeletonText lines={4} /><SkeletonButton /></SkeletonCard></div>
      : path === '/policies' ? <SkeletonList count={7} />
      : path === '/profile/settings' || detail ? <div className="dash-detail-grid"><div className="skeleton-stack"><SkeletonCard><Heading /><Facts count={detail ? 5 : 3} /></SkeletonCard><SkeletonCard><Heading /><Facts count={5} /></SkeletonCard></div><SkeletonCard><Heading /><Facts /><SkeletonButton /></SkeletonCard></div>
      : path === '/profile/savings' ? <div className="dash-detail-grid"><SkeletonCard><Heading /><Fields count={3} /><SkeletonButton /></SkeletonCard><SkeletonCard><Heading /><SkeletonText lines={4} /><SkeletonButton /></SkeletonCard></div>
      : <><SkeletonCard><Heading /><Choices count={2} /></SkeletonCard><SkeletonList count={3} orders={path.endsWith('saved-designs')} /></>}
  </div></DashboardLayout>;
}

function CraftSkeleton({ path }: { path: string }) {
  const designer = path === '/personalized-coin';
  return <div className="home-design craft-design"><PageLayout customHeader={<MobileHeader />} noPadding>
    {designer ? <><Ticker /><section className="craft-hero"><SkeletonCard dark className="skeleton-home-hero"><Heading /><SkeletonText width="55%" /></SkeletonCard></section><div className="craft-section"><Heading /><Choices count={5} /></div><div className="craft-section"><Heading /><div className="craft-editor-grid"><SkeletonImage className="skeleton-craft-preview" aspectRatio="1" /><SkeletonCard><Choices count={2} /><Fields count={2} /><Choices count={3} /><Choices count={4} /></SkeletonCard></div></div><div className="craft-section"><Heading /><Choices /><Choices /></div><div className="craft-section"><Facts count={2} /><SkeletonButton /></div></>
      : <div className="craft-review-body skeleton-stack"><Skeleton width={140} height={44} /><Heading />{path === '/craft/preview' ? <div className="craft-review-coins"><SkeletonImage aspectRatio="1" /><SkeletonImage aspectRatio="1" /></div> : <SkeletonList count={2} orders />}<SkeletonCard><Facts count={3} /></SkeletonCard><SkeletonButton /><SkeletonButton /></div>}
  </PageLayout></div>;
}

function BuySkeleton() {
  return <div className="home-design invest-design"><PageLayout customHeader={<MobileHeader />} noPadding><Ticker /><section className="invest-hero"><SkeletonCard dark style={{ minHeight: '40cqi' }}><Heading /><SkeletonText width="60%" /></SkeletonCard></section><div className="invest-body"><div className="invest-metal-selector"><Choices count={2} /></div><section className="invest-price-card"><SkeletonCard><Facts count={2} /><Skeleton height={60} /></SkeletonCard></section><section className="invest-calculator skeleton-stack"><Choices count={2} /><Skeleton width="40%" /><Choices count={5} /><Fields count={1} /><SkeletonCard dark><Facts count={2} /><SkeletonButton /></SkeletonCard></section><div className="invest-options"><Heading /><Choices count={3} /></div><div className="invest-trust"><Actions /></div></div></PageLayout></div>;
}

/** Static pages stay eager. These are the actual remaining commerce route shapes. */
function CommerceSkeleton({ path }: { path: string }) {
  if (path === '/checkout/payment') return <PaymentLayout title="Complete your gold story." backTo="/buy"><div className="skeleton-stack"><SkeletonText /><SkeletonCard><Heading /><SkeletonList count={1} orders /><Facts count={3} /></SkeletonCard><SkeletonCard><Choices /><Fields count={1} /></SkeletonCard><SkeletonButton /></div></PaymentLayout>;
  const receipt = path === '/order/success', success = path === '/buy/success', detail = path.startsWith('/orders/');
  return <PageLayout showNav={!receipt && !success && !detail}><div className="skeleton-stack"><Heading />
    {path === '/orders' ? <><Choices /><SkeletonList orders /><SkeletonCard><SkeletonText /></SkeletonCard></>
      : receipt || success || detail ? <><SkeletonCircle size={64} /><SkeletonCard><Heading /><Facts count={6} /></SkeletonCard><SkeletonButton /><SkeletonButton /></>
      : path === '/prices' ? <><Choices count={3} /><SkeletonCard><Heading /><Skeleton height={140} /><Choices count={6} /></SkeletonCard><Actions /><SkeletonCard dark><Heading /></SkeletonCard></>
      : path === '/save' ? <><Actions /><SkeletonCard><Facts count={2} /></SkeletonCard><Heading /><SkeletonList count={4} /><SkeletonCard><Facts count={2} /></SkeletonCard><SkeletonButton /></>
      : <><Actions /><SkeletonCard><Heading /><Skeleton height={70} /></SkeletonCard><SkeletonCard><Facts count={2} /></SkeletonCard><Choices count={2} /><Choices /><Fields count={1} /><SkeletonButton /></>}
  </div></PageLayout>;
}

export function RouteSkeleton() {
  const { pathname: path } = useLocation();
  return <div aria-busy="true" data-route-skeleton={path}><span className="sr-only" role="status">Loading {path === '/home' ? 'your home' : path.startsWith('/invest') ? 'your investment page' : path.startsWith('/profile') ? 'your account' : 'your page'}…</span>
    <div aria-hidden="true" inert>{path === '/home' ? <HomeSkeleton /> : path === '/buy' || path === '/invest/buy-gold' ? <BuySkeleton /> : path.startsWith('/invest') ? <InvestmentSkeleton path={path} /> : path.startsWith('/profile') || ['/notifications', '/help', '/help/contact', '/policies'].includes(path) ? <AccountSkeleton path={path} /> : path === '/personalized-coin' || path.startsWith('/craft/') ? <CraftSkeleton path={path} /> : <CommerceSkeleton path={path} />}</div>
  </div>;
}
