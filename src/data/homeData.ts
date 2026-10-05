import investImage from '../assets/imagery/hero-gold.jpg';
import craftImage from '../assets/imagery/home-craft-ring.jpg';
import giftImage from '../assets/imagery/personalized-coin.jpg';
import personalizedImage from '../assets/imagery/welcome-hero.jpg';
import savingsImage from '../assets/imagery/home-savings-growth.jpg';

export interface TimeRange {
  label: string;
  key: string;
}

export interface HomeMetalQuote {
  id: string;
  label: string;
  price: string;
  change: string;
  image?: string;
  imageAlt?: string;
  trend: number[];
}

export interface HomeWorld {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  to: string;
  navState?: { bottomTab: string };
}

export const HOME_METAL_QUOTES: HomeMetalQuote[] = [
  {
    id: "24k",
    label: "24K Gold",
    price: "₹14,923",
    change: "+0.62%",
    image: "/home/gold-bars.jpg",
    imageAlt: "Gold bars",
    trend: [4, 5, 4.8, 6, 6.2, 7, 6.8, 8],
  },
  {
    id: "22k",
    label: "22K Gold",
    price: "₹13,679",
    change: "+0.58%",
    image: "/coin/front-preview.jpg",
    imageAlt: "Gold coin",
    trend: [3.5, 4, 3.9, 5, 5.1, 6.2, 6, 7],
  },
  {
    id: "18k",
    label: "18K Gold",
    price: "₹11,192",
    change: "+0.71%",
    image: "/coin/back-preview.jpg",
    imageAlt: "Gold coin detail",
    trend: [3, 3.6, 3.5, 4.2, 4, 5.4, 5.2, 7],
  },
  {
    id: "silver",
    label: "Silver",
    price: "₹245",
    change: "+1.12%",
    trend: [2.5, 3.2, 3, 4.4, 4, 5.1, 5, 7],
  },
];

export const HOME_WORLDS: HomeWorld[] = [
  {
    id: "invest",
    title: "Invest",
    description: "Grow your gold for a brighter future",
    image: investImage,
    imageAlt: "Gold bars and coins",
    to: "/buy",
  },
  {
    id: "craft",
    title: "Craft",
    description: "Create unique designs",
    image: craftImage,
    imageAlt: "Handcrafted gold ring",
    to: "/personalized-coin",
  },
  {
    id: "gift",
    title: "Gift",
    description: "Make moments unforgettable.",
    image: giftImage,
    imageAlt: "A gold coin presented as a gift",
    to: "/personalized-coin",
    navState: { bottomTab: "gift" },
  },
  {
    id: "personalize",
    title: "Personalize",
    description: "Your message in pure gold",
    image: personalizedImage,
    imageAlt: "Personalized birthday coin in a gift box",
    to: "/personalized-coin",
  },
];

export const TIME_RANGES: TimeRange[] = [
  { label: "1D", key: "1d" },
  { label: "1W", key: "1w" },
  { label: "1M", key: "1m" },
  { label: "1Y", key: "1y" },
  { label: "ALL", key: "all" },
];

export const HOME_HERO = {
  eyebrow: "YOUR STORY IN GOLD",
  headline: "GOLD BEYOND SAVINGS",
  descriptor: "Invest · Gift · Create",
  body: "A more meaningful tomorrow.",
  cta: "Explore Custom My Gold",
  ctaTo: "/buy",
  image: "/home/home-hero-coin.jpg",
};

export const HOME_COIN_PROMO = {
  eyebrow: "PERSONALIZED COINS",
  headline: "Turn Moments Into Gold Stories",
  body: "Engrave your emotions, celebrate your loved ones, and create a coin that lives forever.",
  cta: "Create Your Coin",
  ctaTo: "/personalized-coin",
  sideText: "A GIFT THAT LIVES FOREVER",
  image: personalizedImage,
};

export const HOME_SAVINGS = {
  headline: "Your Gold. Your Story. Your Future.",
  body: "Small savings. Big moments.",
  cta: "Start Saving",
  ctaTo: "/save",
  image: savingsImage,
};
