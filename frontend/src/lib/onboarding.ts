const STORAGE_KEY = 'ember-onboarding';

export interface OnboardingStep1 {
  name: string;
  address: string;
  contactName: string;
  phone: string;
  email: string;
  password: string;
}

export interface OnboardingHour {
  day: string;
  open: boolean;
  from: string;
  to: string;
}

export interface OnboardingStep2 {
  type: string;
  hours: OnboardingHour[];
}

export interface OnboardingMenuItem {
  name: string;
  price: number;
  description: string;
  category: string;
}

export interface OnboardingData {
  step1?: OnboardingStep1;
  step2?: OnboardingStep2;
  menuItems?: OnboardingMenuItem[];
}

export function getOnboardingData(): OnboardingData {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveOnboardingData(patch: Partial<OnboardingData>) {
  const current = getOnboardingData();
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...patch }));
}

export function clearOnboardingData() {
  sessionStorage.removeItem(STORAGE_KEY);
}

export function hoursToOperatingHours(hours: OnboardingHour[]) {
  return hours.reduce(
    (acc, h) => ({
      ...acc,
      [h.day]: { open: h.open, from: h.from, to: h.to },
    }),
    {} as Record<string, { open: boolean; from: string; to: string }>,
  );
}

export function setRestaurantId(id: string) {
  localStorage.setItem('ember-restaurant-id', id);
}

export function getRestaurantId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ember-restaurant-id');
}
