import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useSearchParams } from 'react-router-dom';
import { Check, ChevronLeft, Camera, Diamond } from 'lucide-react';
import { m } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { useMotionSettings } from '../components/motion/useMotionSettings';
import { BrandMark } from '../components/ui/Logo';
import { PrimaryButton } from '../components/ui/Button';
import { LoadingImage } from '../components/loading/LoadingImage';
import { Swap } from '../components/motion/Swap';
import type { DashboardAddress } from '../types/dashboard';
import { addressErrors, addressText, personalErrors, profileCompletion, profileToday, setupAddress } from '../utils/profileSetup';
import { maskIdentifier } from '../services/otpService';
import './ProfileSetup.css';

export function ProfileSetup() {
  const { user, dashboardAccount, saveProfileSetup, logout } = useApp();
  const navigate = useMotionNavigate();
  const [params, setParams] = useSearchParams();
  const { reduced, config } = useMotionSettings();
  const [personal, setPersonal] = useState({ fullName: user.fullName, dateOfBirth: user.dateOfBirth ?? '', gender: user.gender ?? 'unspecified', avatarDataUrl: user.avatarDataUrl ?? '' });
  const [address, setAddress] = useState<DashboardAddress>(() => setupAddress(user, dashboardAccount.addresses) ?? { id: user.profileSetupAddressId ?? crypto.randomUUID(), label: 'Home', name: user.fullName, line: '', line2: '', city: user.city ?? '', state: '', postalCode: '', country: 'India', isDefault: false, isDraft: true });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState('');
  const [saving, setSaving] = useState(false);
  const [reading, setReading] = useState(false);
  const reader = useRef<FileReader | null>(null);
  const submitting = useRef(false);
  const completedHere = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => () => reader.current?.abort(), []);
  const completion = profileCompletion(user, dashboardAccount.addresses);
  const requested = params.get('step');
  const step = requested === 'personal' || requested === 'address' || requested === 'complete' ? requested : user.profileSetupStep ?? 'personal';
  const personalValid = !Object.keys(personalErrors(personal)).length;
  const visibleStep = step === 'complete' && !completion.complete ? personalValid ? 'address' : 'personal' : step === 'address' && !personalValid ? 'personal' : step;

  function persist(nextPersonal = personal, nextAddress = address) {
    try {
      saveProfileSetup({ ...nextPersonal, profileSetupAddressId: nextAddress.id, city: nextAddress.city, profileCompleted: false }, { ...nextAddress, name: nextPersonal.fullName });
      setFailure('');
    } catch { setFailure('Your changes could not be saved. Please try again.'); }
  }
  function changePersonal(key: keyof typeof personal, value: string) {
    const next = { ...personal, [key]: value }; setPersonal(next); setErrors(current => ({ ...current, [key]: '' })); persist(next);
  }
  function changeAddress(key: keyof DashboardAddress, value: string) {
    const next = { ...address, [key]: value }; setAddress(next); setErrors(current => ({ ...current, [key]: '' })); persist(personal, next);
  }
  function photo(file?: File) {
    if (!file) return;
    reader.current?.abort();
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 200000) { setErrors(current => ({ ...current, photo: 'Choose a PNG, JPEG or WebP image under 200 KB.' })); return; }
    const next = new FileReader(); reader.current = next; setReading(true);
    next.onload = () => { setErrors(current => ({ ...current, photo: '' })); changePersonal('avatarDataUrl', String(next.result)); setReading(false); };
    next.onerror = () => { setErrors(current => ({ ...current, photo: 'The photo could not be read. Please try another image.' })); setReading(false); };
    next.onabort = () => setReading(false);
    next.readAsDataURL(file);
  }
  function submit(event: FormEvent) {
    event.preventDefault(); if (submitting.current || reading) return;
    const nextErrors = visibleStep === 'personal' ? personalErrors(personal) : addressErrors(address);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { formRef.current?.querySelector<HTMLInputElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus(); return; }
    submitting.current = true; setSaving(true);
    try {
      const complete = visibleStep === 'address';
      saveProfileSetup({ ...personal, fullName: personal.fullName.trim(), city: address.city, profileSetupAddressId: address.id, profileSetupStep: complete ? 'complete' : 'address', profileCompleted: complete }, { ...address, name: personal.fullName.trim() }, complete);
      completedHere.current = complete;
      setFailure(''); setParams({ step: complete ? 'complete' : 'address' }); window.scrollTo({ top: 0, behavior: 'instant' });
    } catch { setFailure('Your changes could not be saved. Please try again.'); }
    finally { submitting.current = false; setSaving(false); }
  }
  const field = (name: string, label: string, value: string, onChange: (value: string) => void, type = 'text', autoComplete?: string) => <label className="setup-field">{label}<input name={name} type={type} value={value} onChange={event => onChange(event.target.value)} autoComplete={autoComplete} max={type === 'date' ? profileToday() : undefined} maxLength={name === 'postalCode' ? 12 : 180} inputMode={name === 'postalCode' && address.country?.toLowerCase() === 'india' ? 'numeric' : undefined} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `setup-error-${name}` : undefined} />{errors[name] && <small id={`setup-error-${name}`} className="setup-error">{errors[name]}</small>}</label>;

  if (completion.complete && !completedHere.current && requested !== 'complete') return <Navigate to="/home" replace />;
  return <main className="profile-setup-shell">
    <aside className="setup-story"><div className="setup-brand"><BrandMark size={54} /><span>CUSTOM MY GOLD<small>TURNING GOLD INTO YOUR FUTURE</small></span></div><div className="setup-editorial"><p className="setup-eyebrow">A PERSONAL BEGINNING</p><h1>Your story.<br />A <em>golden</em> future.</h1><p>A little saved. A moment celebrated.<br />A journey that is yours.</p><Diamond size={24} strokeWidth={1} /></div></aside>
    <section className="setup-entry" aria-label="Profile setup"><div className="setup-topline">{visibleStep !== 'personal' ? <button type="button" onClick={() => { setErrors({}); setParams({ step: visibleStep === 'complete' ? 'address' : 'personal' }); }}><ChevronLeft size={18} />Back</button> : <span>WELCOME TO YOUR GOLD JOURNEY</span>}<span>0{visibleStep === 'personal' ? 1 : visibleStep === 'address' ? 2 : 3} / 03</span></div>
      <ol className="setup-progress" aria-label="Setup progress">{['personal', 'address', 'complete'].map((value, index) => <li key={value} aria-current={visibleStep === value ? 'step' : undefined}><span>{index + 1 < ['personal', 'address', 'complete'].indexOf(visibleStep) + 1 ? <Check size={13} /> : `0${index + 1}`}</span>{value}</li>)}</ol>
      <Swap stateKey={visibleStep} className="setup-step"><div>
      {visibleStep === 'complete' ? <><m.div className="setup-complete-mark" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3, ease: config.ease }}><Check size={28} strokeWidth={1.5} /></m.div><p className="setup-eyebrow">PROFILE COMPLETE · 100%</p><h2>You're <em>all set.</em></h2><p className="setup-intro">Your CUSTOM MY GOLD journey begins here.</p><div className="setup-summary"><span className="setup-avatar">{personal.avatarDataUrl ? <LoadingImage src={personal.avatarDataUrl} alt="Your profile" /> : personal.fullName.charAt(0).toUpperCase()}</span><h3>{user.fullName}</h3>{user.email && <p>{user.email}<small>{user.emailVerified ? 'Verified email' : 'Email'}</small></p>}{user.phone && <p>{maskIdentifier(user.phone)}<small>{user.phoneVerified ? 'Verified mobile' : 'Mobile'}</small></p>}<p>{completion.address ? addressText(completion.address) : ''}</p></div><PrimaryButton icon={false} onClick={() => navigate('/home', { replace: true })}>Enter my gold journey</PrimaryButton></>
        : <><p className="setup-eyebrow">{visibleStep === 'personal' ? 'STEP 01 — ABOUT YOU' : 'STEP 02 — YOUR DELIVERY DETAILS'}</p><h2>{visibleStep === 'personal' ? <>Let's make it <em>yours.</em></> : <>A place for <em>precious things.</em></>}</h2><p className="setup-intro">{visibleStep === 'personal' ? 'A few personal details to start your gold journey.' : 'Save your address for smoother gifting and gold delivery.'}</p><form ref={formRef} onSubmit={submit} noValidate aria-busy={saving || reading}>
          {visibleStep === 'personal' ? <><div className="setup-photo"><span className="setup-avatar">{personal.avatarDataUrl ? <LoadingImage src={personal.avatarDataUrl} alt="Profile preview" /> : personal.fullName.charAt(0).toUpperCase()}</span><label><Camera size={16} />Add photo <small>Optional · PNG, JPEG or WebP · up to 200 KB</small><input type="file" accept="image/png,image/jpeg,image/webp" onChange={event => photo(event.target.files?.[0])} /></label>{personal.avatarDataUrl && <button type="button" onClick={() => { reader.current?.abort(); changePersonal('avatarDataUrl', ''); }}>Remove</button>}</div>{errors.photo && <p role="alert" className="setup-error">{errors.photo}</p>}
          {field('fullName', 'Full name', personal.fullName, value => changePersonal('fullName', value), 'text', 'name')}{field('dateOfBirth', 'Date of birth', personal.dateOfBirth, value => changePersonal('dateOfBirth', value), 'date', 'bday')}<label className="setup-field">Gender (optional)<select value={personal.gender} onChange={event => changePersonal('gender', event.target.value)}><option value="unspecified">Prefer not to say</option><option value="female">Female</option><option value="male">Male</option></select></label><div className="setup-contact"><Check size={16} /><p>{user.emailVerified ? user.email : maskIdentifier(user.phone)}<small>Your verified {user.emailVerified ? 'email' : 'mobile'} is already saved.</small></p></div></>
          : <>{field('line', 'Address line 1', address.line, value => changeAddress('line', value), 'text', 'address-line1')}{field('line2', 'Address line 2 (optional)', address.line2 ?? '', value => changeAddress('line2', value), 'text', 'address-line2')}<div className="setup-fields-grid">{field('city', 'City', address.city, value => changeAddress('city', value), 'text', 'address-level2')}{field('state', 'State / region', address.state ?? '', value => changeAddress('state', value), 'text', 'address-level1')}{field('postalCode', address.country?.toLowerCase() === 'india' ? 'PIN code' : 'Postal code', address.postalCode, value => changeAddress('postalCode', value), 'text', 'postal-code')}{field('country', 'Country', address.country ?? 'India', value => changeAddress('country', value), 'text', 'country-name')}</div><label className="setup-field">Address type<select value={address.label} onChange={event => changeAddress('label', event.target.value)}>{['Home', 'Work', 'Other'].map(value => <option key={value}>{value}</option>)}</select></label></>}
          {failure && <p role="alert" className="setup-error">{failure}</p>}<PrimaryButton type="submit" icon={false} loading={saving || reading}>{reading ? 'Preparing photo…' : saving ? 'Saving…' : failure ? 'Try again' : visibleStep === 'personal' ? 'Continue' : 'Save & continue'}</PrimaryButton><p className="setup-note">Your details are saved to your account in this browser.</p>
        </form></>}
      </div></Swap>
      <button type="button" className="setup-signout" onClick={() => { logout(); navigate('/signin', { replace: true }); }}>Sign out</button>
    </section>
  </main>;
}
