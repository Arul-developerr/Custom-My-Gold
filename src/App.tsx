import { useCallback, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { RequireAuth } from "./routes/RequireAuth";
import { SplashScreen } from "./components/ui/SplashScreen";
import { MotionSystem } from "./components/ui/MotionSystem";
import { MotionProvider } from "./components/motion/MotionProvider";
import { RouteTransition } from './components/motion/PageTransition';
import './styles/desktop.css';
import { lazyPage } from './routes/lazyPage';
import type { InvestmentKind } from './types/investments';
import { RouteLoadingBoundary } from './components/loading/RouteLoadingBoundary';

import { ProfileSetup } from './pages/ProfileSetup';
import { resolvePostAuthDestination } from './utils/authDestination';
import { Onboarding } from "./pages/Onboarding";
import { Welcome } from "./pages/Welcome";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";
import { OtpVerification } from "./pages/OtpVerification";
const Home = lazyPage('Home', 'Home');
const Prices = lazyPage('Prices', 'Prices');
const BuyGold = lazyPage('BuyGold', 'BuyGold');
const SaveGold = lazyPage('SaveGold', 'SaveGold');
const SellGold = lazyPage('SellGold', 'SellGold');
const PurchaseSuccess = lazyPage('PurchaseSuccess', 'PurchaseSuccess');
const Orders = lazyPage('Orders', 'Orders');
const OrderDetail = lazyPage('OrderDetail', 'OrderDetail');
const PersonalizedCoin = lazyPage('PersonalizedCoin', 'PersonalizedCoin');
const CraftPreview = lazyPage('CraftPreview', 'CraftPreview');
const CraftCart = lazyPage('CraftCart', 'CraftCart');
const CheckoutPayment = lazyPage('CheckoutPayment', 'CheckoutPayment');
const OrderReceipt = lazyPage('OrderReceipt', 'OrderReceipt');
// Account pages load when the account is opened; motion features load once globally.
const Profile = lazyPage('Profile', 'Profile');
const HelpSupport = lazyPage('HelpSupport', 'HelpSupport');
const TermsPolicies = lazyPage('TermsPolicies', 'TermsPolicies');
const EditProfile = lazyPage('EditProfile', 'EditProfile');
const ContactSupport = lazyPage('ContactSupport', 'ContactSupport');
const Portfolio = lazyPage('profile/Portfolio', 'Portfolio');
const Transactions = lazyPage('profile/Transactions', 'Transactions');
const TransactionDetails = lazyPage('profile/TransactionDetails', 'TransactionDetails');
const DashboardOrders = lazyPage('profile/DashboardOrders', 'DashboardOrders');
const DashboardOrderDetails = lazyPage('profile/DashboardOrderDetails', 'DashboardOrderDetails');
const SavedDesigns = lazyPage('profile/SavedDesigns', 'SavedDesigns');
const PaymentMethods = lazyPage('profile/PaymentMethods', 'PaymentMethods');
const Addresses = lazyPage('profile/Addresses', 'Addresses');
const ProfileSettings = lazyPage('profile/Settings', 'ProfileSettings');
const Notifications = lazyPage('profile/Notifications', 'Notifications');
const DashboardSavings = lazyPage('profile/Savings', 'DashboardSavings');
const Invest = lazyPage('Invest', 'Invest');
const GoldSIP = lazyPage('GoldSIP', 'GoldSIP');
const FixedDeposit = lazyPage('FixedDeposit', 'FixedDeposit');
const MutualFunds = lazyPage('MutualFunds', 'MutualFunds');
const MutualFundDetail = lazyPage('MutualFunds', 'MutualFundDetail');
const MutualFundInvestment = lazyPage('MutualFunds', 'MutualFundInvestment');
const ETFs = lazyPage('ETFs', 'ETFs');
const ETFDetail = lazyPage('ETFs', 'ETFDetail');
const ETFInvestment = lazyPage('ETFs', 'ETFInvestment');
const InvestmentReview = lazyPage<{ kind: InvestmentKind }>('InvestmentReview', 'InvestmentReview');

const INVESTMENT_PAGES = [
  { path: '/invest', element: <Invest /> },
  { path: '/invest/buy-gold', element: <BuyGold /> },
  { path: '/invest/sip', element: <GoldSIP /> },
  { path: '/invest/sip/review', element: <InvestmentReview kind="sip" /> },
  { path: '/invest/fd', element: <FixedDeposit /> },
  { path: '/invest/fd/review', element: <InvestmentReview kind="fd" /> },
  { path: '/invest/mutual-funds', element: <MutualFunds /> },
  { path: '/invest/mutual-funds/:fundId', element: <MutualFundDetail /> },
  { path: '/invest/mutual-funds/:fundId/invest', element: <MutualFundInvestment /> },
  { path: '/invest/mutual-funds/:fundId/review', element: <InvestmentReview kind="mutual-fund" /> },
  { path: '/invest/etf', element: <ETFs /> },
  { path: '/invest/etf/:etfId', element: <ETFDetail /> },
  { path: '/invest/etf/:etfId/invest', element: <ETFInvestment /> },
  { path: '/invest/etf/:etfId/review', element: <InvestmentReview kind="etf" /> },
];

const ACCOUNT_PAGES = [
  { path: '/profile/portfolio', element: <Portfolio /> },
  { path: '/profile/transactions', element: <Transactions /> },
  { path: '/profile/transactions/:transactionId', element: <TransactionDetails /> },
  { path: '/profile/orders', element: <DashboardOrders /> },
  { path: '/profile/orders/:orderId', element: <DashboardOrderDetails /> },
  { path: '/profile/saved-designs', element: <SavedDesigns /> },
  { path: '/profile/payment-methods', element: <PaymentMethods /> },
  { path: '/profile/addresses', element: <Addresses /> },
  { path: '/profile/settings', element: <ProfileSettings /> },
  { path: '/profile/savings', element: <DashboardSavings /> },
  { path: '/notifications', element: <Notifications /> },
];

function RootRedirect() {
  return <Navigate to={resolvePostAuthDestination(useApp())} replace />;
}

function OnboardingEntry() {
  const state = useApp();
  return state.isAuthenticated ? <Navigate to={resolvePostAuthDestination(state)} replace /> : <Onboarding />;
}

function AppRoutes() {
  const location = useLocation();
  return (
    <RouteTransition><RouteLoadingBoundary><Routes location={location}>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/onboarding" element={<OnboardingEntry />} />
      <Route path="/onboarding/profile" element={<RequireAuth allowIncomplete><ProfileSetup /></RequireAuth>} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/otp" element={<OtpVerification />} />

      <Route
        path="/home"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route
        path="/prices"
        element={
          <RequireAuth>
            <Prices />
          </RequireAuth>
        }
      />
      <Route
        path="/buy"
        element={
          <RequireAuth>
            <BuyGold />
          </RequireAuth>
        }
      />
      <Route
        path="/buy/success"
        element={
          <RequireAuth>
            <PurchaseSuccess />
          </RequireAuth>
        }
      />
      {INVESTMENT_PAGES.map(page => <Route key={page.path} path={page.path} element={<RequireAuth>{page.element}</RequireAuth>} />)}
      <Route
        path="/save"
        element={
          <RequireAuth>
            <SaveGold />
          </RequireAuth>
        }
      />
      <Route
        path="/sell"
        element={
          <RequireAuth>
            <SellGold />
          </RequireAuth>
        }
      />
      <Route
        path="/personalized-coin"
        element={
          <RequireAuth>
            <PersonalizedCoin />
          </RequireAuth>
        }
      />
      <Route path="/coin" element={<Navigate to="/personalized-coin" replace />} />
      <Route path="/craft" element={<Navigate to="/personalized-coin" replace />} />
      <Route path="/craft/preview" element={<RequireAuth><CraftPreview /></RequireAuth>} />
      <Route path="/craft/cart" element={<RequireAuth><CraftCart /></RequireAuth>} />
      <Route path="/checkout/payment" element={<RequireAuth><CheckoutPayment /></RequireAuth>} />
      <Route path="/order/success" element={<RequireAuth><OrderReceipt /></RequireAuth>} />
      <Route path="/gift" element={<Navigate to="/personalized-coin" state={{ bottomTab: 'gift' }} replace />} />
      {ACCOUNT_PAGES.map(page => <Route key={page.path} path={page.path} element={<RequireAuth>{page.element}</RequireAuth>} />)}
      <Route
        path="/orders"
        element={
          <RequireAuth>
            <Orders />
          </RequireAuth>
        }
      />
      <Route
        path="/orders/:orderId"
        element={
          <RequireAuth>
            <OrderDetail />
          </RequireAuth>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />
      <Route
        path="/profile/edit"
        element={
          <RequireAuth>
            <EditProfile />
          </RequireAuth>
        }
      />
      <Route
        path="/help"
        element={
          <RequireAuth>
            <HelpSupport />
          </RequireAuth>
        }
      />
      <Route
        path="/help/contact"
        element={
          <RequireAuth>
            <ContactSupport />
          </RequireAuth>
        }
      />
      <Route
        path="/policies"
        element={
          <RequireAuth>
            <TermsPolicies />
          </RequireAuth>
        }
      />
      <Route path="/terms" element={<Navigate to="/policies?section=terms" replace />} />
      <Route path="/privacy" element={<Navigate to="/policies?section=privacy" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes></RouteLoadingBoundary></RouteTransition>
  );
}

function AppInner() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
      <BrowserRouter>
        <MotionProvider>
        <div data-startup-content inert={showSplash} aria-hidden={showSplash || undefined} style={{ display: 'contents' }}>
        <AppRoutes />
        </div>
        <MotionSystem />
        {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
        </MotionProvider>
      </BrowserRouter>
  );
}

function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}

export default App;
