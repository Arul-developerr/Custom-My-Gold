import { LoadingImage } from '../components/loading/LoadingImage';
import { m } from 'framer-motion';
import { ArrowRight, Coins, Diamond, Gift } from 'lucide-react';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { BrandMark } from '../components/ui/Logo';
import { useMotionSettings } from '../components/motion/useMotionSettings';
import './Welcome.css';

function GoogleIcon() {
  return (
    <svg className="welcome-social-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="welcome-social-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

const WORLDS = [
  { icon: Coins, title: 'Invest', detail: 'Build your tomorrow.' },
  { icon: Diamond, title: 'Personalize', detail: 'Tell your own story.' },
  { icon: Gift, title: 'Gift', detail: 'Make a moment last.' },
];

/** A brand entrance that leads into the existing registration and sign-in flows. */
export function Welcome() {
  const navigate = useMotionNavigate();
  const { config, reduced } = useMotionSettings();
  const entrance = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : config.major, ease: config.ease } },
  };

  return (
    <m.main className="welcome-shell" data-motion-managed
      initial="initial" animate="visible"
      exit={{ opacity: reduced ? 1 : 0, transition: { duration: reduced ? 0 : config.pageExit, ease: config.exitEase } }}>
      <section className="welcome-story" aria-labelledby="welcome-heading">
        <m.div className="welcome-artwork" aria-hidden="true"
          initial={{ opacity: reduced ? 1 : 0, scale: reduced ? 1 : 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : config.major, ease: config.ease }}>
          <LoadingImage src="/home/home-hero-coin.jpg" width={1672} height={941}
            alt="" fetchPriority="high" draggable={false} />
        </m.div>
        <div className="welcome-story-shade" aria-hidden="true" />

        <header className="welcome-top-header">
          <div className="welcome-brand">
            <BrandMark size={54} />
            <div>
              <span>CUSTOM MY GOLD</span>
              <small>TURNING GOLD INTO YOUR FUTURE</small>
            </div>
          </div>
          <button type="button" className="welcome-skip-btn" id="welcome-skip-button"
            onClick={() => navigate('/signin')}>
            Skip <ArrowRight size={15} aria-hidden="true" />
          </button>
        </header>

        <m.div className="welcome-story-copy" variants={entrance}>
          <p className="welcome-eyebrow"><span aria-hidden="true" /> GOLD, WITH A PERSONAL TOUCH</p>
          <h1 id="welcome-heading">A little gold.<br />A world of<br /><em>possibilities.</em></h1>
          <p className="welcome-story-sub">For the future you imagine.<br />And the moments you hold close.</p>
        </m.div>

        <div className="welcome-image-caption" aria-hidden="true">
          <span>YOUR STORY, IN GOLD</span>
          <p>Something precious.<br />Something personal.</p>
        </div>

        <ul className="welcome-worlds" aria-label="Discover CUSTOM MY GOLD">
          {WORLDS.map(({ icon: Icon, title, detail }) => (
            <li key={title}>
              <Icon size={19} strokeWidth={1.35} aria-hidden="true" />
              <div><span>{title}</span><small>{detail}</small></div>
            </li>
          ))}
        </ul>
      </section>

      <m.section className="welcome-entry" aria-labelledby="welcome-entry-heading" variants={entrance}>
        <div className="welcome-entry-content">
          <div className="welcome-entry-ornament" aria-hidden="true"><span /><Diamond size={18} strokeWidth={1.2} /><span /></div>
          <p className="welcome-entry-eyebrow">YOUR NEXT CHAPTER</p>
          <h2 id="welcome-entry-heading">Make it <em>yours.</em></h2>
          <p className="welcome-entry-description">A place to grow your wealth, celebrate your people, and create something that lasts.</p>

          <button type="button" className="welcome-get-started-btn" id="welcome-get-started-button"
            onClick={() => navigate('/signup')}>
            Get Started
          </button>

          <p className="welcome-signin-row">Already have an account?
            <button type="button" className="welcome-signin-link" id="welcome-signin-link" onClick={() => navigate('/signin')}>Sign in <ArrowRight size={14} aria-hidden="true" /></button>
          </p>

          <div className="welcome-divider"><span /> <p>or continue with</p> <span /></div>
          <div className="welcome-social-row">
            <button type="button" className="welcome-social-btn" id="welcome-google-button" aria-label="Continue with Google" onClick={() => navigate('/signup')}><GoogleIcon /> Google</button>
            <button type="button" className="welcome-social-btn" id="welcome-apple-button" aria-label="Continue with Apple" onClick={() => navigate('/signup')}><AppleIcon /> Apple</button>
          </div>
          <p className="welcome-entry-note">Small beginnings. Lasting possibilities.</p>
        </div>
        <footer className="welcome-footer"><span>CUSTOM MY GOLD</span><span>A more meaningful tomorrow.</span></footer>
      </m.section>
    </m.main>
  );
}
