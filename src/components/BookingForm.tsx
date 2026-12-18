import { useState } from 'react';
import { LocateFixed, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  BUSINESS,
  SERVICE_CHIPS,
  VEHICLE_OPTIONS,
  type VehicleType,
} from '../data/siteConfig';
import {
  validateBookingForm,
  pushDataLayerEvent,
  buildSmsLocationHref,
} from '../utils/towLogic';

interface BookingFormProps {
  idPrefix: string;
  theme?: 'light' | 'dark';
  initialService?: string;
  showGrabber?: boolean;
  heading?: string;
}

export function BookingForm({
  idPrefix,
  theme = 'light',
  initialService = 'Tow',
  showGrabber = false,
  heading,
}: BookingFormProps) {
  const isDark = theme === 'dark';
  const [selectedService, setSelectedService] = useState(initialService);
  const [location, setLocation] = useState('');
  const [vehicle, setVehicle] = useState<VehicleType>('car');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [hasStarted, setHasStarted] = useState(false);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'loading' | 'error' | 'ok'>('idle');
  const [geoMessage, setGeoMessage] = useState('');
  const [errors, setErrors] = useState<{ location?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const trackStart = () => {
    if (!hasStarted) {
      setHasStarted(true);
      pushDataLayerEvent('form_start', { form_id: idPrefix });
    }
  };

  const handleUseLocation = () => {
    trackStart();
    if (!('geolocation' in navigator)) {
      setGeoStatus('error');
      setGeoMessage('Location services are unavailable. Type your street or highway exit.');
      return;
    }
    setGeoStatus('loading');
    setGeoMessage('Checking your coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        setLocation(`GPS pin: ${lat}, ${lng}`);
        setGeoStatus('ok');
        setGeoMessage('Coordinates added. Confirm nearby cross street if you see one.');
        setErrors((prev) => ({ ...prev, location: undefined }));
      },
      () => {
        setGeoStatus('error');
        setGeoMessage('Could not read GPS. Please type your road, exit, or landmark.');
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateBookingForm({
      service: selectedService,
      location,
      vehicle,
      phone,
      website,
    });

    if (check.isBot) {
      // Quietly pretend success for bots caught by honeypot
      setSubmitted(true);
      return;
    }

    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    pushDataLayerEvent('form_submit', {
      form_id: idPrefix,
      service: selectedService,
      vehicle,
      endpoint: BUSINESS.formEndpoint,
    });
  };

  if (submitted) {
    return (
      <div
        className={`rounded-[28px] p-6 sm:p-7 ${
          isDark
            ? 'dark-card text-white'
            : 'bg-white border border-[var(--cloud)] sheet-shadow text-[var(--graphite)]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--lime)] text-[var(--graphite)] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-2 min-w-0">
            <h3 className="font-display text-xl font-bold leading-tight">
              Request received — confirm by phone for fastest dispatch
            </h3>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'}`}>
              Demo confirmation: this form posts to <span className="font-mono-tabular">{BUSINESS.formEndpoint}</span> once configured.
              We recorded <strong className={isDark ? 'text-white' : 'text-[var(--graphite)]'}>{selectedService}</strong> ({vehicle.toUpperCase()}) at{' '}
              <span className="font-medium">{location || '[LOCATION]'}</span> with callback{' '}
              <span className="font-mono-tabular">{phone}</span>.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => pushDataLayerEvent('call_click', { source: `${idPrefix}_after_submit` })}
                className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white text-sm font-semibold h-12 px-5 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BUSINESS.phone}</span>
              </a>
              <a
                href={buildSmsLocationHref(BUSINESS.sms, location)}
                onClick={() => pushDataLayerEvent('sms_click', { source: `${idPrefix}_after_submit` })}
                className={`btn-press inline-flex items-center justify-center rounded-full text-sm font-semibold h-12 px-5 whitespace-nowrap border ${
                  isDark
                    ? 'border-white/25 text-white hover:bg-white/10'
                    : 'border-[var(--cloud)] bg-[var(--fog)] text-[var(--graphite)] hover:bg-[var(--cloud)]'
                }`}
              >
                Text This Pin
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setLocation('');
                  setPhone('');
                  setGeoStatus('idle');
                  setGeoMessage('');
                }}
                className={`text-sm font-semibold underline underline-offset-4 px-2 h-12 ${
                  isDark ? 'text-[var(--lime)]' : 'text-[var(--cobalt)]'
                }`}
              >
                Send another request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      data-endpoint={BUSINESS.formEndpoint}
      className={`rounded-[24px] sm:rounded-[28px] p-4 sm:p-6 ${
        isDark
          ? 'dark-card text-white'
          : 'bg-white border border-[var(--cloud)] sheet-shadow text-[var(--graphite)]'
      }`}
    >
      {showGrabber && (
        <div
          className="w-10 h-1 rounded-full bg-[var(--cloud)] mx-auto mb-4"
          aria-hidden="true"
        />
      )}

      {heading && (
        <h3 className="font-display text-lg sm:text-xl font-bold mb-3.5 tracking-tight">
          {heading}
        </h3>
      )}

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave blank</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {/* Service chips */}
      <fieldset className="mb-4">
        <legend
          className={`text-xs font-semibold mb-2 ${
            isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'
          }`}
        >
          What do you need?
        </legend>
        <div className="grid grid-cols-2 min-[390px]:grid-cols-3 gap-2">
          {SERVICE_CHIPS.map((chip) => {
            const active = selectedService === chip.label;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  trackStart();
                  setSelectedService(chip.label);
                }}
                className={`chip-spring rounded-full text-xs sm:text-sm font-semibold px-2.5 h-10 min-[390px]:h-9 border whitespace-nowrap ${
                  active
                    ? isDark
                      ? 'bg-[var(--lime)] text-[var(--graphite)] border-[var(--lime)]'
                      : 'bg-[var(--cobalt)] text-white border-[var(--cobalt)]'
                    : isDark
                    ? 'bg-white/5 text-white border-white/15 hover:border-white/35'
                    : 'bg-[var(--fog)] text-[var(--graphite)] border-[var(--cloud)] hover:border-[var(--cobalt)]/40'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Pickup location */}
      <div className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <label
            htmlFor={`${idPrefix}-location`}
            className={`text-xs font-semibold ${
              isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'
            }`}
          >
            Pickup location
          </label>
          <button
            type="button"
            onClick={handleUseLocation}
            className={`inline-flex items-center gap-1 text-xs font-semibold whitespace-nowrap hover:underline ${
              isDark ? 'text-[var(--lime)]' : 'text-[var(--cobalt)]'
            }`}
          >
            <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Use my location</span>
          </button>
        </div>
        <input
          id={`${idPrefix}-location`}
          name="location"
          type="text"
          required
          value={location}
          onFocus={trackStart}
          onChange={(e) => {
            setLocation(e.target.value);
            if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
          }}
          placeholder="Street address, highway exit, or mile marker"
          aria-invalid={Boolean(errors.location)}
          aria-describedby={
            errors.location
              ? `${idPrefix}-location-err`
              : geoMessage
              ? `${idPrefix}-geo-msg`
              : undefined
          }
          className={`w-full h-12 rounded-2xl px-4 text-sm font-medium border transition-colors ${
            isDark
              ? 'bg-[var(--graphite)] text-white placeholder:text-white/40 border-white/15 focus:border-[var(--lime)]'
              : 'bg-[var(--fog)] text-[var(--graphite)] placeholder:text-[var(--slate)]/70 border-[var(--cloud)] focus:bg-white focus:border-[var(--cobalt)]'
          }`}
        />
        {geoMessage && !errors.location && (
          <p
            id={`${idPrefix}-geo-msg`}
            className={`mt-1.5 text-xs ${
              geoStatus === 'error'
                ? 'text-[var(--amber)]'
                : isDark
                ? 'text-[var(--slate-light)]'
                : 'text-[var(--slate)]'
            }`}
          >
            {geoMessage}
          </p>
        )}
        {errors.location && (
          <p
            id={`${idPrefix}-location-err`}
            className={`mt-1.5 text-xs font-medium flex items-center gap-1 ${
              isDark ? 'text-[var(--amber)]' : 'text-[#B42318]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.location}</span>
          </p>
        )}
      </div>

      {/* Vehicle segmented control */}
      <fieldset className="mb-4">
        <legend
          className={`text-xs font-semibold mb-1.5 ${
            isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'
          }`}
        >
          Vehicle type
        </legend>
        <div
          className={`grid grid-cols-2 min-[460px]:grid-cols-4 gap-1 p-1 rounded-2xl min-[460px]:rounded-full ${
            isDark ? 'bg-[var(--graphite)] border border-white/12' : 'bg-[var(--fog)] border border-[var(--cloud)]'
          }`}
        >
          {VEHICLE_OPTIONS.map((opt) => {
            const active = vehicle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  trackStart();
                  setVehicle(opt.id);
                }}
                className={`chip-spring rounded-xl min-[460px]:rounded-full h-9 text-xs font-semibold px-2 whitespace-nowrap ${
                  active
                    ? isDark
                      ? 'bg-[var(--lime)] text-[var(--graphite)]'
                      : 'bg-white text-[var(--graphite)] shadow-sm'
                    : isDark
                    ? 'text-[var(--slate-light)] hover:text-white'
                    : 'text-[var(--slate)] hover:text-[var(--graphite)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Phone input */}
      <div className="mb-5">
        <label
          htmlFor={`${idPrefix}-phone`}
          className={`block text-xs font-semibold mb-1.5 ${
            isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'
          }`}
        >
          Callback phone number
        </label>
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={phone}
          onFocus={trackStart}
          onChange={(e) => {
            setPhone(e.target.value);
            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
          }}
          placeholder="(555) 000-0000"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? `${idPrefix}-phone-err` : undefined}
          className={`w-full h-12 rounded-2xl px-4 text-sm font-mono-tabular border transition-colors ${
            isDark
              ? 'bg-[var(--graphite)] text-white placeholder:text-white/40 border-white/15 focus:border-[var(--lime)]'
              : 'bg-[var(--fog)] text-[var(--graphite)] placeholder:text-[var(--slate)]/70 border-[var(--cloud)] focus:bg-white focus:border-[var(--cobalt)]'
          }`}
        />
        {errors.phone && (
          <p
            id={`${idPrefix}-phone-err`}
            className={`mt-1.5 text-xs font-medium flex items-center gap-1 ${
              isDark ? 'text-[var(--amber)]' : 'text-[#B42318]'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errors.phone}</span>
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="submit"
          className="btn-press rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white font-semibold text-sm sm:text-base h-14 px-5 whitespace-nowrap cursor-pointer"
        >
          Request Help
        </button>
        <a
          href={BUSINESS.phoneHref}
          onClick={() => pushDataLayerEvent('call_click', { source: `${idPrefix}_outlined_btn` })}
          className={`btn-press inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm sm:text-base h-14 px-5 border whitespace-nowrap ${
            isDark
              ? 'border-white/25 text-white hover:bg-white/10'
              : 'border-[var(--cobalt)] text-[var(--cobalt)] bg-white hover:bg-[var(--cobalt-soft)]'
          }`}
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>
      </div>
      <p
        className={`mt-3 text-[11px] leading-snug text-center ${
          isDark ? 'text-[var(--slate-light)]' : 'text-[var(--slate)]'
        }`}
      >
        For fastest dispatch or highway emergencies, call {BUSINESS.phone} directly.
      </p>
    </form>
  );
}
