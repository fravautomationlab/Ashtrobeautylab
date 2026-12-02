import type { ServiceCategory, StudioService } from '../data/studio';

export interface BookingSummary {
  count: number;
  totalPrice: number;
  totalMinutes: number;
  hasStartingPlus: boolean;
}

export interface BookingFormValues {
  name: string;
  contact: string;
  specialistId: string;
  date: string;
  timeSlot: string;
  serviceIds: string[];
  notes?: string;
}

export interface BookingValidationErrors {
  name?: string;
  contact?: string;
  date?: string;
  timeSlot?: string;
  serviceIds?: string;
}

export function formatCurrency(amount: number, plus = false): string {
  const formatted = `$${amount.toFixed(2)}`;
  return plus ? `${formatted}+` : formatted;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}

export function filterServices(
  services: StudioService[],
  category: ServiceCategory,
  searchQuery = ''
): StudioService[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCategory = category === 'All' || service.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      service.name.toLowerCase().includes(normalizedQuery) ||
      service.summary.toLowerCase().includes(normalizedQuery) ||
      service.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function calculateBookingSummary(
  selectedIds: string[],
  services: StudioService[]
): BookingSummary {
  const idSet = new Set(selectedIds);
  const selected = services.filter((s) => idSet.has(s.id));
  return selected.reduce<BookingSummary>(
    (acc, service) => ({
      count: acc.count + 1,
      totalPrice: acc.totalPrice + service.price,
      totalMinutes: acc.totalMinutes + service.durationMinutes,
      hasStartingPlus: acc.hasStartingPlus || Boolean(service.pricePlus),
    }),
    { count: 0, totalPrice: 0, totalMinutes: 0, hasStartingPlus: false }
  );
}

/**
 * Returns available booking slots matching Ashtro Beauty Lab's Brooklyn, OH hours:
 * - Sun (0): Closed ([])
 * - Mon (1): 8:00 AM – 5:00 PM
 * - Tue–Fri (2–5): 9:00 AM – 6:00 PM
 * - Sat (6): 10:00 AM – 3:00 PM
 */
export function getAvailableSlotsForDate(dateString: string): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return [];
  const [year, month, day] = dateString.split('-').map(Number);
  const localDate = new Date(year, month - 1, day);
  if (
    Number.isNaN(localDate.getTime()) ||
    localDate.getFullYear() !== year ||
    localDate.getMonth() !== month - 1 ||
    localDate.getDate() !== day
  ) {
    return [];
  }

  const dayOfWeek = localDate.getDay();
  if (dayOfWeek === 0) return []; // Closed Sundays
  if (dayOfWeek === 1) {
    return ['8:30 AM', '10:00 AM', '11:30 AM', '1:30 PM', '3:00 PM', '4:00 PM'];
  }
  if (dayOfWeek === 6) {
    return ['10:00 AM', '11:15 AM', '12:30 PM', '1:45 PM'];
  }
  return ['9:30 AM', '11:00 AM', '12:30 PM', '2:00 PM', '3:30 PM', '4:45 PM'];
}

export function getNextOpenDateString(fromDate = new Date()): string {
  const probe = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate() + 1);
  if (probe.getDay() === 0) {
    probe.setDate(probe.getDate() + 1);
  }
  const y = probe.getFullYear();
  const m = String(probe.getMonth() + 1).padStart(2, '0');
  const d = String(probe.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function validateBookingForm(form: BookingFormValues): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const contactTrimmed = form.contact.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactTrimmed);
  const phoneDigits = contactTrimmed.replace(/\D/g, '');
  const phoneValid = phoneDigits.length >= 10 && phoneDigits.length <= 15;
  if (!contactTrimmed || (!emailValid && !phoneValid)) {
    errors.contact = 'Enter a valid email or 10-digit phone number.';
  }

  if (form.serviceIds.length === 0) {
    errors.serviceIds = 'Select at least one treatment to reserve.';
  }

  const slots = getAvailableSlotsForDate(form.date);
  if (!form.date) {
    errors.date = 'Choose a preferred appointment date.';
  } else if (slots.length === 0) {
    errors.date = 'The studio is closed on Sundays. Please pick Monday–Saturday.';
  } else if (!form.timeSlot || !slots.includes(form.timeSlot)) {
    errors.timeSlot = 'Select an available time slot.';
  }

  return errors;
}
