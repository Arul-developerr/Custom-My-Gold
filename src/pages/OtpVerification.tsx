import { resolvePostAuthDestination } from '../utils/authDestination';
import { LoadingImage } from '../components/loading/LoadingImage';
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { m } from "framer-motion";
import { ChevronLeft, Clock, Diamond, Mail, Smartphone, Check } from "lucide-react";
import { BrandMark } from "../components/ui/Logo";
import { PrimaryButton } from "../components/ui/Button";
import { useMotionSettings } from "../components/motion/useMotionSettings";
import { useApp } from "../context/AppContext";
import { maskIdentifier, sendOtp, verifyOtp as verifyOtpService } from "../services/otpService";
import "./SignUp.css";
import "./OtpVerification.css";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export function OtpVerification() {
  const navigate = useMotionNavigate();
  const { otpState, verifyAccount, isAuthenticated, isVerified, user, dashboardAccount } = useApp();
  const { config, reduced } = useMotionSettings();
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [resendFeedback, setResendFeedback] = useState("");
  const [verified, setVerified] = useState(false);
  const navigated = useRef(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const submittingRef = useRef(false);
  const resendingRef = useRef(false);

  useEffect(() => {
    if (!otpState && !verified && !isAuthenticated) navigate("/welcome", { replace: true });
  }, [otpState, verified, navigate, isAuthenticated]);

  useEffect(() => {
    if ((verified || !otpState) && isAuthenticated && isVerified && !navigated.current) { navigated.current = true; navigate(resolvePostAuthDestination({ isAuthenticated, isVerified, user, dashboardAccount }), { replace: true }); }
  }, [verified, otpState, isAuthenticated, isVerified, navigate, user, dashboardAccount]);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  const destination = otpState?.destination ?? "";
  const maskedDest = destination ? maskIdentifier(destination) : "your registered contact";
  const isComplete = digits.every(digit => digit !== "");
  const formattedTimer = `00:${String(secondsLeft).padStart(2, "0")}`;
  const isPhone = otpState?.verificationMethod === "phone";
  const ContactIcon = isPhone ? Smartphone : Mail;

  function fillCode(value: string, start = 0) {
    const code = value.replace(/\D/g, "").slice(0, OTP_LENGTH - start);
    if (!code) return;
    const next = start === 0 ? Array(OTP_LENGTH).fill("") : [...digits];
    for (let i = 0; i < code.length; i++) next[start + i] = code[i];
    setDigits(next);
    setError("");
    setResendFeedback("");
    inputs.current[Math.min(start + code.length, OTP_LENGTH - 1)]?.focus();
  }

  function handleChange(index: number, value: string) {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1) { fillCode(value, value.length === OTP_LENGTH ? 0 : index); return; }
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    setError("");
    setResendFeedback("");
    if (value && index < OTP_LENGTH - 1) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) inputs.current[index - 1]?.focus();
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      inputs.current[Math.max(0, Math.min(OTP_LENGTH - 1, index + (e.key === "ArrowLeft" ? -1 : 1)))]?.focus();
    }
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    fillCode(e.clipboardData.getData("text"));
  }

  async function handleVerify(e: FormEvent) {
    e.preventDefault();
    if (submittingRef.current || resendingRef.current) return;
    const code = digits.join("");
    if (code.length !== OTP_LENGTH) {
      setError("Enter the complete 6-digit code.");
      inputs.current[digits.findIndex(digit => !digit)]?.focus();
      return;
    }
    submittingRef.current = true;
    setLoading(true);
    setError("");
    setResendFeedback("");
    try {
      const result = await verifyOtpService(code);
      if (result.success) {
        verifyAccount();
        setVerified(true);
        // The effect waits for the updated account state before opening Home.
        return;
      }
      setError(result.error || "Verification failed. Please try again.");
    } catch {
      setError("We couldn't verify your code. Please try again.");
    }
    setLoading(false);
    submittingRef.current = false;
    requestAnimationFrame(() => {
      inputs.current[0]?.focus();
      inputs.current[0]?.select();
    });
  }

  async function handleResend() {
    if (secondsLeft > 0 || resendingRef.current || submittingRef.current) return;
    resendingRef.current = true;
    setResending(true);
    setError("");
    setResendFeedback("");
    try {
      const result = await sendOtp(destination);
      if (!result.success) throw new Error("Code unavailable");
      setDigits(Array(OTP_LENGTH).fill(""));
      setSecondsLeft(RESEND_SECONDS);
      setResendFeedback("A new code is ready. Please enter it below.");
      requestAnimationFrame(() => inputs.current[0]?.focus());
    } catch {
      setError("We couldn't resend your code. Please try again.");
    } finally {
      resendingRef.current = false;
      setResending(false);
    }
  }

  function handleBack() {
    navigate(otpState?.authFlow === "signup" ? "/signup" : "/signin");
  }

  const entrance = {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : config.major, ease: config.ease } },
  };
  if (!otpState) return null;

  return (
    <m.main className="signup-shell otp-shell" data-motion-managed initial="initial" animate="visible"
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
          <p>One step closer.<br /><em>Your story awaits.</em></p>
          <span>INVEST · PERSONALIZE · GIFT</span>
        </div>
      </section>

      <m.section className="signup-entry" aria-labelledby="otp-heading" variants={entrance}>
        <nav className="signup-topbar" aria-label="Verification navigation">
          <button type="button" className="signup-back" onClick={handleBack} id="otp-back-button"
            disabled={loading || resending}><ChevronLeft size={18} aria-hidden="true" /> Back</button>
          <span className="otp-step-label">ACCOUNT VERIFICATION</span>
        </nav>
        <div className="signup-form-content otp-content">
          <div className="otp-emblem" aria-hidden="true"><ContactIcon size={25} strokeWidth={1.3} /></div>
          <p className="signup-eyebrow signup-form-eyebrow">ONE LAST STEP</p>
          <h1 id="otp-heading">Verify your <br /><em>account.</em></h1>
          <p className="signup-description">A small step to start something precious.</p>

          <div className="otp-contact">
            <ContactIcon size={18} strokeWidth={1.5} aria-hidden="true" />
            <div><span>{isPhone ? "Your mobile number" : "Your email address"}</span><strong>{maskedDest}</strong></div>
          </div>
          <button type="button" className="otp-change-contact" onClick={handleBack} disabled={loading || resending}>
            Change {isPhone ? "number" : "email"}
          </button>

          <form className="otp-form" onSubmit={handleVerify} noValidate aria-busy={loading || resending}>
            <fieldset className="otp-code-fields" disabled={loading || resending}>
              <legend>Enter your 6-digit code</legend>
              <div className="otp-inputs" id="otp-input-group">
                {digits.map((digit, i) => (
                  <input key={i} ref={el => { inputs.current[i] = el; }} value={digit}
                    onChange={e => handleChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)} onPaste={handlePaste}
                    onFocus={e => e.currentTarget.select()} type="text" inputMode="numeric" pattern="[0-9]*"
                    autoComplete={i === 0 ? "one-time-code" : "off"} maxLength={i === 0 ? OTP_LENGTH : 1}
                    aria-label={`Digit ${i + 1} of 6`} aria-invalid={!!error}
                    aria-describedby={error ? "otp-error" : "otp-code-hint"}
                    id={`otp-digit-${i + 1}`} className={`otp-box${digit ? " has-value" : ""}${error ? " error" : ""}`} />
                ))}
              </div>
            </fieldset>
            <p className="otp-code-hint" id="otp-code-hint">You can paste the complete code.</p>
            <div className="otp-message" role="alert" id="otp-error">{error}</div>
            <div className="otp-feedback" role="status">
              {resendFeedback && <><Check size={15} aria-hidden="true" /> {resendFeedback}</>}
            </div>
            <PrimaryButton type="submit" loading={loading} disabled={!isComplete || resending}
              icon={false} className="signup-submit signup-submit-centered" id="otp-verify-button" aria-label="Verify and continue">
              Verify & continue
            </PrimaryButton>
          </form>

          <div className="otp-resend" id="otp-resend-section">
            <p>Didn't receive a code?</p>
            <button type="button" className="otp-resend-btn" onClick={() => void handleResend()}
              disabled={secondsLeft > 0 || loading || resending} id="otp-resend-button">
              <Clock size={14} aria-hidden="true" />
              {resending ? "Sending code…" : secondsLeft > 0 ? <>Resend in <span className="otp-resend-timer">{formattedTimer}</span></> : "Resend code"}
            </button>
          </div>
        </div>
        <footer className="signup-footer">Your gold. Your story. Your future.</footer>
      </m.section>
    </m.main>
  );
}
