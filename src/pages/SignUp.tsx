import { LoadingImage } from '../components/loading/LoadingImage';
import { useEffect, useRef, useState, type FormEvent } from "react";
import { m } from "framer-motion";
import { ArrowRight, ChevronLeft, Diamond, Lock, Mail, User, X } from "lucide-react";
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { BrandMark } from "../components/ui/Logo";
import { InputField } from "../components/forms/InputField";
import { PrimaryButton } from "../components/ui/Button";
import { useMotionSettings } from "../components/motion/useMotionSettings";
import { useApp } from "../context/AppContext";
import { detectVerificationMethod, sendOtp } from "../services/otpService";
import "./SignUp.css";

const FIELD_IDS: Record<string, string> = {
  fullName: "signup-name", identifier: "signup-identifier",
  password: "signup-password", agreed: "signup-consent",
};

export function SignUp() {
  const navigate = useMotionNavigate();
  const { initOtp } = useApp();
  const { config, reduced } = useMotionSettings();
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [policy, setPolicy] = useState<"terms" | "privacy" | null>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!policy) return;
    dialogRef.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [policy]);

  function clearError(field: string) {
    setErrors(current => {
      if (!current[field] && !current.submit) return current;
      const next = { ...current };
      delete next[field];
      delete next.submit;
      return next;
    });
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = "Enter your full name";
    if (!identifier.trim()) next.identifier = "Enter your email or mobile number";
    else if (
      !/^\S+@\S+\.\S+$/.test(identifier.trim()) &&
      !/^\+?\d{10,13}$/.test(identifier.replace(/\s/g, ""))
    ) next.identifier = "Enter a valid email or mobile number";
    if (!password) next.password = "Create a password";
    else if (password.length < 8) next.password = "Use at least 8 characters";
    if (!agreed) next.agreed = "Please accept the Terms and Privacy Policy";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => errorRef.current?.focus());
      return false;
    }
    return true;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (loading || !validate()) return;
    setLoading(true);
    const destination = identifier.trim();
    try {
      initOtp({
        authFlow: "signup",
        verificationMethod: detectVerificationMethod(destination),
        destination, fullName: fullName.trim(), identifier: destination,
      });
      await sendOtp(destination);
      navigate("/otp");
    } catch {
      setErrors({ submit: "We couldn't send your code. Please try again." });
      requestAnimationFrame(() => errorRef.current?.focus());
      setLoading(false);
    }
  }

  const entrance = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : config.major, ease: config.ease } },
  };

  return (
    <m.main className="signup-shell" data-motion-managed initial="initial" animate="visible"
      exit={{ opacity: reduced ? 1 : 0, transition: { duration: reduced ? 0 : config.pageExit, ease: config.exitEase } }}>
      <section className="signup-story" aria-label="CUSTOM MY GOLD">
        <div className="signup-artwork" aria-hidden="true">
          <LoadingImage src="/invest/buy-gold-hero.jpg" width={1922} height={818}
            alt="" fetchPriority="high" draggable={false} />
        </div>
        <div className="signup-story-shade" aria-hidden="true" />
        <header className="signup-brand">
          <BrandMark size={54} />
          <div><span>CUSTOM MY GOLD</span><small>TURNING GOLD INTO YOUR FUTURE</small></div>
        </header>
        <div className="signup-story-footer">
          <Diamond size={20} strokeWidth={1.25} aria-hidden="true" />
          <p>For everything<br /><em>you want to become.</em></p>
          <span>INVEST · PERSONALIZE · GIFT</span>
        </div>
      </section>

      <m.section className="signup-entry" aria-labelledby="signup-heading" variants={entrance}>
        <nav className="signup-topbar" aria-label="Account navigation">
          <button type="button" onClick={() => navigate("/welcome")} className="signup-back">
            <ChevronLeft size={18} aria-hidden="true" /> Back
          </button>
          <button type="button" onClick={() => navigate("/signin")} className="signup-signin">
            Sign in <ArrowRight size={15} aria-hidden="true" />
          </button>
        </nav>
        <div className="signup-form-content">
          <div className="signup-ornament" aria-hidden="true"><span /><Diamond size={18} strokeWidth={1.2} /><span /></div>
          <p className="signup-eyebrow signup-form-eyebrow">YOUR NEXT CHAPTER</p>
          <h1 id="signup-heading">Create your <br /><em>account.</em></h1>
          <p className="signup-description">Your gold journey begins here.</p>

          <form onSubmit={handleSubmit} className="signup-form" noValidate aria-busy={loading}>
            {Object.keys(errors).length > 0 && (
              <div className="signup-errors" role="alert" tabIndex={-1} ref={errorRef}>
                <p>Please check the following:</p>
                <ul>{Object.entries(errors).map(([field, message]) => (
                  <li key={field} id={`signup-error-${field}`}>
                    {FIELD_IDS[field] ? <a href={`#${FIELD_IDS[field]}`}
                      onClick={event => { event.preventDefault(); document.getElementById(FIELD_IDS[field])?.focus(); }}>{message}</a> : message}
                  </li>
                ))}</ul>
              </div>
            )}
            <InputField id="signup-name" name="fullName" autoComplete="name" label="Full name"
              icon={<User size={18} aria-hidden="true" />} placeholder="Your full name"
              value={fullName} onChange={e => { setFullName(e.target.value); clearError("fullName"); }}
              error={errors.fullName} aria-invalid={!!errors.fullName}
              aria-describedby={errors.fullName ? "signup-error-fullName" : undefined} />
            <InputField id="signup-identifier" name="identifier" autoComplete="username" label="Email or mobile number"
              icon={<Mail size={18} aria-hidden="true" />} placeholder="Email address or mobile number"
              value={identifier} onChange={e => { setIdentifier(e.target.value); clearError("identifier"); }}
              error={errors.identifier} aria-invalid={!!errors.identifier}
              aria-describedby={errors.identifier ? "signup-error-identifier" : undefined} />
            <InputField id="signup-password" name="password" autoComplete="new-password" label="Password"
              icon={<Lock size={18} aria-hidden="true" />} placeholder="Create a password" isPassword
              value={password} onChange={e => { setPassword(e.target.value); clearError("password"); }}
              error={errors.password} aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "signup-error-password" : "signup-password-hint"} />
            {!errors.password && <p className="signup-password-hint" id="signup-password-hint">Use at least 8 characters.</p>}

            <div className="signup-consent">
              <label className="signup-checkbox" htmlFor="signup-consent">
                <input id="signup-consent" type="checkbox" checked={agreed}
                  onChange={e => { setAgreed(e.target.checked); clearError("agreed"); }}
                  aria-invalid={!!errors.agreed} aria-describedby={errors.agreed ? "signup-error-agreed" : undefined} />
                <span>I agree to the Terms of Service and Privacy Policy.</span>
              </label>
              <div className="signup-policy-links">
                <button type="button" onClick={() => setPolicy("terms")}>Terms of Service</button>
                <span aria-hidden="true">·</span>
                <button type="button" onClick={() => setPolicy("privacy")}>Privacy Policy</button>
              </div>
              {errors.agreed && <p className="signup-consent-error">{errors.agreed}</p>}
            </div>

            <PrimaryButton type="submit" icon={false} loading={loading} className="signup-submit signup-submit-centered" aria-label="Create account">
              Create account
            </PrimaryButton>
            <p className="signup-verification-note"><Mail size={14} aria-hidden="true" /> Next, verify your email or mobile number.</p>
          </form>
          <p className="signup-existing">Already part of the story?
            <button type="button" onClick={() => navigate("/signin")}>Sign in <ArrowRight size={14} aria-hidden="true" /></button>
          </p>
        </div>
        <footer className="signup-footer">Small beginnings. Lasting possibilities.</footer>
      </m.section>

      <dialog ref={dialogRef} className="signup-policy-dialog" aria-labelledby="signup-policy-title"
        onClose={() => setPolicy(null)}>
        <div className="signup-dialog-header">
          <h2 id="signup-policy-title">{policy === "privacy" ? "Privacy Policy" : "Terms of Service"}</h2>
          <button type="button" aria-label="Close policy" onClick={() => dialogRef.current?.close()}><X size={20} /></button>
        </div>
        <p>{policy === "privacy"
          ? "Your demo profile, optional photograph, addresses, designs and preferences are stored in this browser. This app does not encrypt browser storage or provide production identity verification. The dashboard does not upload these details to a backend. Clearing browser data removes local preferences."
          : "This frontend is a demonstration. Demo payments create local order records; no real gold purchase, custody service or investment is executed. Illustrative portfolio values are not a verified financial account."}</p>
        <small>Demo information only. Production legal and service policies have not been supplied.</small>
      </dialog>
    </m.main>
  );
}
