import type { RatesConfig, VehicleType } from '../data/siteConfig';

export type TimeTier = 'day' | 'after_hours';
export type RecoveryType = 'standard' | 'winch';

export interface EstimatorInput {
  vehicle: VehicleType;
  miles: number;
  timeTier: TimeTier;
  recovery: RecoveryType;
}

export interface EstimatorResult {
  hasQuote: boolean;
  lowEstimate: number | null;
  highEstimate: number | null;
  message: string;
}

/**
 * Computes a towing estimate strictly from the supplied `rates` object.
 * If any required rate for the selected configuration is `null` or invalid,
 * returns `hasQuote: false` with NO fabricated dollar amounts.
 */
export function calculateTowEstimate(
  input: EstimatorInput,
  rates: RatesConfig
): EstimatorResult {
  const safeMiles = Number.isFinite(input.miles) ? Math.max(0, Math.min(500, Math.round(input.miles))) : 0;

  if (rates.hookup === null || rates.perMile === null) {
    return {
      hasQuote: false,
      lowEstimate: null,
      highEstimate: null,
      message: 'Exact rate confirmed by dispatch',
    };
  }

  if (input.timeTier === 'after_hours' && rates.afterHours === null) {
    return {
      hasQuote: false,
      lowEstimate: null,
      highEstimate: null,
      message: 'Exact rate confirmed by dispatch',
    };
  }

  if (input.recovery === 'winch' && rates.winch === null) {
    return {
      hasQuote: false,
      lowEstimate: null,
      highEstimate: null,
      message: 'Exact rate confirmed by dispatch',
    };
  }

  if (input.vehicle === 'heavy' && rates.heavyMultiplier === null) {
    return {
      hasQuote: false,
      lowEstimate: null,
      highEstimate: null,
      message: 'Exact rate confirmed by dispatch',
    };
  }

  const base = rates.hookup + safeMiles * rates.perMile;
  const multiplier = input.vehicle === 'heavy' ? (rates.heavyMultiplier as number) : 1;
  const afterHoursFee = input.timeTier === 'after_hours' ? (rates.afterHours as number) : 0;
  const winchFee = input.recovery === 'winch' ? (rates.winch as number) : 0;

  const mid = base * multiplier + afterHoursFee + winchFee;
  const lowEstimate = Math.round(mid * 0.95);
  const highEstimate = Math.round(mid * 1.1);

  return {
    hasQuote: true,
    lowEstimate,
    highEstimate,
    message: 'Estimate only. Final quote confirmed by dispatch.',
  };
}

/**
 * Whitelisted ad message-match copy for `?service=` URL parameter.
 * Raw query text is NEVER inserted into the DOM.
 */
const SERVICE_SUBHEAD_MAP: Record<string, string> = {
  'emergency-towing':
    'Emergency tow truck dispatch in Sample City, XX with typical 30-minute arrival (sample) — call or text 123-456-7890 for immediate truck confirmation.',
  'flatbed-towing':
    'All-four-wheels-off flatbed towing in Sample City, XX for AWD, EVs, low-clearance, and damaged cars — call or text 123-456-7890 for typical 30-minute arrival (sample).',
  'jump-start':
    '24/7 car battery jump start service in Sample City, XX — call or text 123-456-7890 now and stay safely clear of traffic while dispatch confirms arrival.',
  lockout:
    'Non-destructive car lockout help in Sample City, XX — call or text 123-456-7890 now with photo ID ready for typical 30-minute arrival (sample).',
  'flat-tire':
    '24/7 flat tire change onto your serviceable spare in Sample City, XX — call or text 123-456-7890 now for typical 30-minute arrival (sample).',
  'fuel-delivery':
    'Emergency gasoline or diesel delivery in Sample City, XX — call or text 123-456-7890 with your road and fuel type for typical 30-minute arrival (sample).',
};

export const DEFAULT_HERO_SUBHEAD =
  '24/7 emergency towing, flatbed transport, and roadside assistance across Sample City, XX with typical 30-minute arrival (sample) — call or text your location to 123-456-7890.';

export function getHeroSubheadFromSearch(search: string): {
  subhead: string;
  matchedService: string | null;
} {
  try {
    const params = new URLSearchParams(search);
    const raw = (params.get('service') || '').trim().toLowerCase();
    if (raw && Object.prototype.hasOwnProperty.call(SERVICE_SUBHEAD_MAP, raw)) {
      return { subhead: SERVICE_SUBHEAD_MAP[raw], matchedService: raw };
    }
  } catch {
    // Ignore malformed query strings
  }
  return { subhead: DEFAULT_HERO_SUBHEAD, matchedService: null };
}

export interface BookingFormData {
  service: string;
  location: string;
  vehicle: VehicleType;
  phone: string;
  website?: string; // honeypot
}

export interface BookingValidationResult {
  valid: boolean;
  isBot: boolean;
  errors: {
    location?: string;
    phone?: string;
  };
}

export function validateBookingForm(data: BookingFormData): BookingValidationResult {
  // Honeypot check: silently flag bots without alerting them
  if (data.website && data.website.trim().length > 0) {
    return { valid: false, isBot: true, errors: {} };
  }

  const errors: { location?: string; phone?: string } = {};

  if (!data.location || data.location.trim().length < 4) {
    errors.location = 'Please enter your street, highway exit, or tap Use my location.';
  }

  const digitsOnly = (data.phone || '').replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid callback phone number.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isBot: false,
    errors,
  };
}

export function buildSmsLocationHref(smsNumber: string, locationText = ''): string {
  const baseText = locationText.trim()
    ? `I need a tow at: ${locationText.trim()}`
    : 'I need a tow at: ';
  return `sms:${smsNumber}?body=${encodeURIComponent(baseText)}`;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export type TrackEventName =
  | 'call_click'
  | 'sms_click'
  | 'form_start'
  | 'form_submit'
  | 'estimator_use'
  | 'estimator_result'
  | 'faq_open'
  | 'direction_click';

export function pushDataLayerEvent(
  event: TrackEventName,
  payload: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
}
