import type { User } from '../types';
import type { DashboardAddress } from '../types/dashboard';

export const profileToday = () => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
export function personalErrors(user: Pick<User, 'fullName' | 'dateOfBirth'>, requireBirth = true) {
  const errors: Record<string, string> = {};
  if (!user.fullName.trim()) errors.fullName = 'Please enter your full name.';
  const date = user.dateOfBirth ?? '';
  const parsed = new Date(`${date}T00:00:00Z`);
  if ((requireBirth || date) && (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || date > profileToday())) errors.dateOfBirth = 'Please enter a valid date that is not in the future.';
  return errors;
}
export function postalValid(code: string, country = 'India') {
  const place = country.trim().toLowerCase(), value = code.trim();
  if (['india', 'in'].includes(place)) return /^[1-9]\d{5}$/.test(value);
  if (['united states', 'usa', 'us'].includes(place)) return /^\d{5}(-\d{4})?$/.test(value);
  if (['united kingdom', 'uk', 'gb'].includes(place)) return /^(GIR\s?0AA|[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})$/i.test(value);
  return /^[\p{L}\p{N} -]{2,12}$/u.test(value);
}
export function addressErrors(address: DashboardAddress) {
  const errors: Record<string, string> = {};
  for (const [key, label] of [['line', 'address'], ['city', 'city'], ['state', 'state or region'], ['country', 'country']] as const) if (!address[key]?.trim()) errors[key] = `Please enter your ${label}.`;
  if (!postalValid(address.postalCode, address.country)) errors.postalCode = address.country?.toLowerCase() === 'india' ? 'Please enter a valid six-digit PIN code.' : 'Please enter a valid postal code.';
  return errors;
}
export function deliveryAddresses(addresses: DashboardAddress[]) { return addresses.filter(address => !address.isDraft && !Object.keys(addressErrors(address)).length); }
export function setupAddress(user: User, addresses: DashboardAddress[]) { return addresses.find(address => address.id === user.profileSetupAddressId) ?? addresses.find(address => address.isDefault && !address.isDraft) ?? addresses.find(address => !address.isDraft); }
export function profileCompletion(user: User, addresses: DashboardAddress[]) {
  const address = setupAddress(user, addresses);
  const checks = [!!user.fullName.trim(), !personalErrors(user).dateOfBirth, !!address?.line.trim(), !!address?.city.trim(), !!address?.state?.trim(), !!address?.country?.trim(), !!address && postalValid(address.postalCode, address.country)];
  const percent = Math.round(checks.filter(Boolean).length / checks.length * 100);
  return { percent, complete: percent === 100 && !address?.isDraft && user.profileCompleted !== false, address };
}
export const addressText = (address: DashboardAddress) => [address.line, address.line2, address.city, address.state, address.postalCode, address.country ?? 'India'].filter(Boolean).join(', ');
