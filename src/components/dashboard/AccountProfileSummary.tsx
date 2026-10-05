import { useApp } from '../../context/AppContext';
import { DashboardLink, DashboardReveal } from './DashboardLayout';
import { addressText, profileCompletion } from '../../utils/profileSetup';
import { maskIdentifier } from '../../services/otpService';

/** Reads the same account record used by onboarding and the existing editors. */
export function AccountProfileSummary() {
  const { user, dashboardAccount } = useApp();
  const completion = profileCompletion(user, dashboardAccount.addresses);
  return <DashboardReveal className="dash-record"><h2>Account profile</h2><p>{user.fullName}</p>
    {user.dateOfBirth && <p>{new Date(`${user.dateOfBirth}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>}
    {user.email && <p>{user.email}{user.emailVerified && ' · Verified'}</p>}{user.phone && <p>{maskIdentifier(user.phone)}{user.phoneVerified && ' · Verified'}</p>}
    {completion.address && !completion.address.isDraft && <p>{addressText(completion.address)}</p>}
    <p>Profile {completion.percent}% complete</p><progress aria-label="Profile completion" max={100} value={completion.percent} style={{ width: '100%', accentColor: '#C7A45A' }} />
    {!completion.complete && <><p>Add your personal and delivery details.</p><DashboardLink to="/onboarding/profile" className="dash-text-link">Complete your profile</DashboardLink></>}
    <div className="dash-record-actions"><DashboardLink to="/profile/edit">Personal information</DashboardLink><DashboardLink to="/profile/addresses">Addresses</DashboardLink></div>
  </DashboardReveal>;
}
