import { LoadingImage } from '../components/loading/LoadingImage';
import { useEffect, useRef, useState, type FormEvent } from "react";
import { m } from "framer-motion";
import { ArrowRight, ChevronLeft, Diamond, Lock, Mail, X } from "lucide-react";
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { BrandMark } from "../components/ui/Logo";
import { InputField } from "../components/forms/InputField";
import { PrimaryButton } from "../components/ui/Button";
import { useMotionSettings } from "../components/motion/useMotionSettings";
import { useApp } from "../context/AppContext";
import { detectVerificationMethod, sendOtp } from "../services/otpService";
import "./SignUp.css";
import "./SignIn.css";

function GoogleIcon() {
  return <svg viewBox="0 0 24 24" className="signin-provider-icon" aria-hidden="true">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>;
}
function AppleIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" className="signin-provider-icon" aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>;
}

export function SignIn() {
  const navigate = useMotionNavigate();
  const { initOtp } = useApp();
  const { config, reduced } = useMotionSettings();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [help, setHelp] = useState<"signin" | "password" | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!help) return;
    dialogRef.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [help]);

  function clearError(field: string) {
    setErrors(current => {
      const next = { ...current };
      delete next[field];
      delete next.submit;
      return next;
    });
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!identifier.trim()) next.identifier = "Enter your email or mobile number";
    if (!password) next.password = "Enter your password";
    else if (password.length < 6) next.password = "Password must be at least 6 characters";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => errorRef.current?.focus());
      return false;
    }
    return true;
  }

  async function beginLogin(destination: string, social = false) {
    if (loading) return;
    setLoading(true);
    setErrors({});
    try {
      // Retain the existing demonstration authentication and OTP flow.
      initOtp({
        authFlow: "login",
        verificationMethod: social ? "email" : detectVerificationMethod(destination),
        destination, identifier: destination,
      });
      await sendOtp(destination);
      navigate("/otp");
    } catch {
      setErrors({ submit: "We couldn't send your code. Please try again." });
      requestAnimationFrame(() => errorRef.current?.focus());
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (loading || !validate()) return;
    void beginLogin(identifier.trim());
  }

  const entrance = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : config.major, ease: config.ease } },
  };

  return (
    <m.main className="signup-shell signin-shell" data-motion-managed initial="initial" animate="visible"
      exit={{ opacity: reduced ? 1 : 0, transition: { duration: reduced ? 0 : config.pageExit, ease: config.exitEase } }}>
      <section className="signup-story" aria-label="CUSTOM MY GOLD">
        <div className="signup-artwork" aria-hidden="true">
          <LoadingImage src="/home/home-hero-coin.jpg" width={1672} height={941}
            alt="" fetchPriority="high" draggable={false} />
        </div>
        <div className="signup-story-shade" aria-hidden="true" />
        <header className="signup-brand">
          <BrandMark size={54} />
          <div><span>CUSTOM MY GOLD</span><small>TURNING GOLD INTO YOUR FUTURE</small></div>
        </header>
        <div className="signup-story-footer">
          <Diamond size={20} strokeWidth={1.25} aria-hidden="true" />
          <p>Your gold.<br /><em>Your story.</em></p>
          <span>INVEST · PERSONALIZE · GIFT</span>
        </div>
      </section>

      <m.section className="signup-entry" aria-labelledby="signin-heading" variants={entrance}>
        <nav className="signup-topbar" aria-label="Account navigation">
          <button type="button" className="signup-back" onClick={() => navigate("/welcome")}>
            <ChevronLeft size={18} aria-hidden="true" /> Back
          </button>
          <button type="button" className="signup-signin" onClick={() => setHelp("signin")}>Need help?</button>
        </nav>
        <div className="signup-form-content">
          <div className="signup-ornament" aria-hidden="true"><span /><Diamond size={18} strokeWidth={1.2} /><span /></div>
          <p className="signup-eyebrow signup-form-eyebrow">YOUR STORY CONTINUES</p>
          <h1 id="signin-heading">Welcome <em>back.</em></h1>
          <p className="signup-description">Pick up where your gold journey left off.</p>

          <form onSubmit={handleSubmit} className="signup-form" noValidate aria-busy={loading}>
            {Object.keys(errors).length > 0 && (
              <div className="signup-errors" role="alert" tabIndex={-1} ref={errorRef}>
                <p>Please check the following:</p>
                <ul>{Object.entries(errors).map(([field, message]) => (
                  <li key={field} id={`signin-error-${field}`}>
                    {field !== "submit" ? <a href={`#signin-${field}`}
                      onClick={event => { event.preventDefault(); document.getElementById(`signin-${field}`)?.focus(); }}>{message}</a> : message}
                  </li>
                ))}</ul>
              </div>
            )}
            <InputField id="signin-identifier" name="identifier" autoComplete="username" label="Email or mobile number"
              icon={<Mail size={18} aria-hidden="true" />} placeholder="Email address or mobile number"
              value={identifier} onChange={e => { setIdentifier(e.target.value); clearError("identifier"); }}
              error={errors.identifier} aria-invalid={!!errors.identifier}
              aria-describedby={errors.identifier ? "signin-error-identifier" : undefined} />
            <InputField id="signin-password" name="password" autoComplete="current-password" label="Password"
              icon={<Lock size={18} aria-hidden="true" />} placeholder="Your password" isPassword
              value={password} onChange={e => { setPassword(e.target.value); clearError("password"); }}
              error={errors.password} aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "signin-error-password" : undefined} />
            <div className="signin-options">
              <label className="signup-checkbox" htmlFor="signin-remember">
                <input id="signin-remember" type="checkbox" checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)} />
                <span>Remember me</span>
              </label>
              <button type="button" className="signin-recovery" onClick={() => setHelp("password")}>Forgot password?</button>
            </div>
            <PrimaryButton type="submit" icon={false} loading={loading} className="signup-submit signup-submit-centered" aria-label="Sign in">Sign in</PrimaryButton>
            <p className="signup-verification-note"><Mail size={14} aria-hidden="true" /> Verify with a code in the next step.</p>
          </form>

          <div className="signin-divider"><span /><p>or continue with</p><span /></div>
          <div className="signin-providers">
            <button type="button" disabled={loading} onClick={() => void beginLogin("google-user@gmail.com", true)}><GoogleIcon /> Google</button>
            <button type="button" disabled={loading} onClick={() => void beginLogin("apple-user@gmail.com", true)}><AppleIcon /> Apple</button>
          </div>
          <p className="signin-demo-note">Social sign-in uses demo accounts.</p>
          <p className="signup-existing">New to CUSTOM MY GOLD?
            <button type="button" onClick={() => navigate("/signup")}>Join us <ArrowRight size={14} aria-hidden="true" /></button>
          </p>
        </div>
        <footer className="signup-footer">Small beginnings. Lasting possibilities.</footer>
      </m.section>

      <dialog ref={dialogRef} className="signup-policy-dialog" aria-labelledby="signin-help-title"
        onClose={() => setHelp(null)}>
        <div className="signup-dialog-header">
          <h2 id="signin-help-title">{help === "password" ? "Password assistance" : "Sign-in assistance"}</h2>
          <button type="button" aria-label="Close assistance" onClick={() => dialogRef.current?.close()}><X size={20} /></button>
        </div>
        <p>{help === "password"
          ? "Password reset is not available in this demo. To explore the app, enter your email or mobile number and a password of at least 6 characters."
          : "Enter your email or mobile number and a password of at least 6 characters. Choose Sign in to continue to verification."}</p>
        <p>On the verification screen, use the demo code <strong>123456</strong>.</p>
      </dialog>
    </m.main>
  );
}
