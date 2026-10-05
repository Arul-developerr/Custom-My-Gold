import { PageLayout } from "../components/layout/PageLayout";
import { MobileHeader } from "../components/home/MobileHeader";
import { LiveGoldPrice } from "../components/home/LiveGoldPrice";
import { HeroBanner } from "../components/home/HeroBanner";
import { YourGold } from "../components/home/YourGold";
import { QuickActions } from "../components/home/QuickActions";
import { PersonalizedCoinBanner } from "../components/home/PersonalizedCoinBanner";
import { SavingsBanner } from "../components/home/SavingsBanner";
import "../components/home/home.css";

/**
 * Home / Dashboard screen — redesigned to match the supplied UI.
 *
 * Home hierarchy: header, live price, hero, product worlds, portfolio,
 * personalized coin, savings/future. Bottom navigation is supplied by PageLayout.
 */
export function Home() {
  return (
    <div className="home-design home-liquid-glass">
    <PageLayout customHeader={<MobileHeader />} noPadding>
      <div className="animate-in bg-cream-100">
        <LiveGoldPrice appearance="glass" />
        <HeroBanner />
        <QuickActions />
        <YourGold />
        <PersonalizedCoinBanner />
        <SavingsBanner />
      </div>
    </PageLayout>
    </div>
  );
}
