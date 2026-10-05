import type { AppState } from '../context/AppContext';
import { profileCompletion } from './profileSetup';

/** Resolve every post-auth entry from the current account's persisted profile. */
export function resolvePostAuthDestination(state: Pick<AppState, 'isAuthenticated' | 'isVerified' | 'user' | 'dashboardAccount'> & { hasSeenOnboarding?: boolean }) {
  if (!state.isAuthenticated) return state.hasSeenOnboarding ? '/signin' : '/welcome';
  if (!state.isVerified) return '/otp';
  return profileCompletion(state.user, state.dashboardAccount.addresses).complete ? '/home' : '/onboarding/profile';
}
