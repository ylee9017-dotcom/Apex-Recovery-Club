import { useState } from 'react';
import { Phone, Calculator } from 'lucide-react';
import {
  BUSINESS,
  PRICING_FACTORS,
  RATES,
  VEHICLE_OPTIONS,
  type VehicleType,
} from '../data/siteConfig';
import {
  calculateTowEstimate,
  pushDataLayerEvent,
  type RecoveryType,
  type TimeTier,
} from '../utils/towLogic';

export function PricingSection() {
  const [vehicle, setVehicle] = useState<VehicleType>('car');
  const [miles, setMiles] = useState<number>(8);
  const [timeTier, setTimeTier] = useState<TimeTier>('day');
  const [recovery, setRecovery] = useState<RecoveryType>('standard');

  const estimate = calculateTowEstimate({ vehicle, miles, timeTier, recovery }, RATES);

  const trackUse = (field: string, value: string | number) => {
    pushDataLayerEvent('estimator_use', { field, value });
    const nextInput = {
      vehicle: field === 'vehicle' ? (value as VehicleType) : vehicle,
      miles: field === 'miles' ? Number(value) : miles,
      timeTier: field === 'timeTier' ? (value as TimeTier) : timeTier,
      recovery: field === 'recovery' ? (value as RecoveryType) : recovery,
    };
    const nextResult = calculateTowEstimate(nextInput, RATES);
    pushDataLayerEvent('estimator_result', {
      has_quote: nextResult.hasQuote,
      vehicle: nextInput.vehicle,
      miles: nextInput.miles,
    });
  };

  return (
    <section
      id="pricing"
      className="dark-surface py-16 sm:py-22 border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <h2 className="text-3xl sm:text-4xl text-white mb-3">
            How Much Does Towing Cost in {BUSINESS.city}?
          </h2>
          <p className="text-base sm:text-lg text-[var(--slate-light)] leading-relaxed">
            Every tow quote is built from distance, time of day, vehicle type, truck type
            (flatbed, wheel-lift, or heavy-duty), and recovery difficulty. Dispatch confirms
            your exact rate before a truck hooks up.
          </p>
        </div>

        {/* Tow Estimator App Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          <div className="lg:col-span-7 min-w-0 dark-card rounded-[28px] p-5 sm:p-7 space-y-6">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-[var(--lime)]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold">Tow Estimator</h3>
            </div>

            {/* Vehicle segmented control */}
            <fieldset>
              <legend className="text-xs font-semibold text-[var(--slate-light)] mb-2">
                Vehicle type
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-2xl sm:rounded-full bg-[var(--graphite)] border border-white/12">
                {VEHICLE_OPTIONS.map((opt) => {
                  const active = vehicle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setVehicle(opt.id);
                        trackUse('vehicle', opt.id);
                      }}
                      className={`chip-spring rounded-xl sm:rounded-full h-10 text-xs sm:text-sm font-semibold px-2.5 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[var(--lime)] text-[var(--graphite)]'
                          : 'text-[var(--slate-light)] hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Distance slider + number input */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-2.5">
                <label
                  htmlFor="estimator-miles-input"
                  className="text-xs font-semibold text-[var(--slate-light)]"
                >
                  Estimated tow distance (miles)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="estimator-miles-input"
                    type="number"
                    min={0}
                    max={150}
                    value={miles}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(150, Number(e.target.value) || 0));
                      setMiles(val);
                      trackUse('miles', val);
                    }}
                    className="w-20 h-10 rounded-xl bg-[var(--graphite)] border border-white/15 text-white font-mono-tabular text-sm font-semibold text-center"
                  />
                  <span className="text-xs font-mono-tabular text-[var(--slate-light)]">mi</span>
                </div>
              </div>
              <input
                aria-label="Tow distance slider in miles"
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.min(100, miles)}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setMiles(val);
                  trackUse('miles', val);
                }}
                className="roadside-slider"
              />
              <div className="flex justify-between text-[11px] font-mono-tabular text-[var(--slate-light)] mt-1.5">
                <span>0 mi</span>
                <span>25 mi</span>
                <span>50 mi</span>
                <span>75 mi</span>
                <span>100+ mi</span>
              </div>
            </div>

            {/* Time of day & Recovery toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <fieldset>
                <legend className="text-xs font-semibold text-[var(--slate-light)] mb-2">
                  Time of service
                </legend>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[var(--graphite)] border border-white/12">
                  <button
                    type="button"
                    aria-pressed={timeTier === 'day'}
                    onClick={() => {
                      setTimeTier('day');
                      trackUse('timeTier', 'day');
                    }}
                    className={`chip-spring rounded-full h-10 text-xs font-semibold px-3 whitespace-nowrap cursor-pointer ${
                      timeTier === 'day'
                        ? 'bg-white text-[var(--graphite)]'
                        : 'text-[var(--slate-light)] hover:text-white'
                    }`}
                  >
                    Daytime
                  </button>
                  <button
                    type="button"
                    aria-pressed={timeTier === 'after_hours'}
                    onClick={() => {
                      setTimeTier('after_hours');
                      trackUse('timeTier', 'after_hours');
                    }}
                    className={`chip-spring rounded-full h-10 text-xs font-semibold px-3 whitespace-nowrap cursor-pointer ${
                      timeTier === 'after_hours'
                        ? 'bg-white text-[var(--graphite)]'
                        : 'text-[var(--slate-light)] hover:text-white'
                    }`}
                  >
                    Night / Holiday
                  </button>
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-xs font-semibold text-[var(--slate-light)] mb-2">
                  Recovery type
                </legend>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-[var(--graphite)] border border-white/12">
                  <button
                    type="button"
                    aria-pressed={recovery === 'standard'}
                    onClick={() => {
                      setRecovery('standard');
                      trackUse('recovery', 'standard');
                    }}
                    className={`chip-spring rounded-full h-10 text-xs font-semibold px-3 whitespace-nowrap cursor-pointer ${
                      recovery === 'standard'
                        ? 'bg-white text-[var(--graphite)]'
                        : 'text-[var(--slate-light)] hover:text-white'
                    }`}
                  >
                    Standard tow
                  </button>
                  <button
                    type="button"
                    aria-pressed={recovery === 'winch'}
                    onClick={() => {
                      setRecovery('winch');
                      trackUse('recovery', 'winch');
                    }}
                    className={`chip-spring rounded-full h-10 text-xs font-semibold px-3 whitespace-nowrap cursor-pointer ${
                      recovery === 'winch'
                        ? 'bg-white text-[var(--graphite)]'
                        : 'text-[var(--slate-light)] hover:text-white'
                    }`}
                  >
                    Winch-out
                  </button>
                </div>
              </fieldset>
            </div>
          </div>

          {/* Result card */}
          <div className="lg:col-span-5 min-w-0 dark-card rounded-[28px] p-5 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-block rounded-full bg-[var(--lime)] text-[var(--graphite)] font-mono-tabular text-xs font-bold px-3 py-1 mb-4">
                {estimate.hasQuote ? 'Estimate range' : 'Live quote line'}
              </span>

              {estimate.hasQuote ? (
                <div aria-live="polite">
                  <p className="font-mono-tabular text-4xl sm:text-5xl font-bold text-white tracking-tight mb-2">
                    ${estimate.lowEstimate}–${estimate.highEstimate}
                  </p>
                  <p className="text-sm text-[var(--slate-light)] leading-relaxed">
                    {estimate.message}
                  </p>
                </div>
              ) : (
                <div aria-live="polite">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
                    {estimate.message}
                  </p>
                  <p className="text-sm text-[var(--slate-light)] leading-relaxed">
                    We do not publish guessed pricing. Share your pickup spot, drop-off
                    address, and vehicle details for an exact quote before dispatch.
                  </p>
                </div>
              )}

              <dl className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[var(--slate-light)]">Selected vehicle</dt>
                  <dd className="text-white font-semibold capitalize mt-0.5">{vehicle}</dd>
                </div>
                <div>
                  <dt className="text-[var(--slate-light)]">Distance</dt>
                  <dd className="font-mono-tabular text-white font-semibold mt-0.5">
                    {miles} miles
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--slate-light)]">Window</dt>
                  <dd className="text-white font-semibold mt-0.5">
                    {timeTier === 'day' ? 'Daytime' : 'Night / Holiday'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--slate-light)]">Recovery</dt>
                  <dd className="text-white font-semibold mt-0.5">
                    {recovery === 'standard' ? 'Standard tow' : 'Winch-out'}
                  </dd>
                </div>
              </dl>
            </div>

            <a
              href={BUSINESS.phoneHref}
              onClick={() => pushDataLayerEvent('call_click', { source: 'pricing_estimator' })}
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lime)] hover:bg-[#b8ee2d] text-[var(--graphite)] font-bold text-sm sm:text-base min-h-14 py-3 px-4 sm:px-6 text-center"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
              <span className="font-mono-tabular">Call {BUSINESS.phone} for Quote</span>
            </a>
          </div>
        </div>

        {/* Always-visible pricing factors table */}
        <div className="dark-card rounded-[24px] overflow-hidden">
          <div className="px-4 sm:px-6 py-4 border-b border-white/10">
            <h3 className="font-display text-lg font-bold text-white">
              What affects your tow price
            </h3>
          </div>
          <div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-semibold text-[var(--slate-light)]">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 w-[40%] sm:w-auto sm:whitespace-nowrap">
                    Pricing factor
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6">
                    Why it matters
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                {PRICING_FACTORS.map((row) => (
                  <tr key={row.factor}>
                    <th
                      scope="row"
                      className="py-3.5 sm:py-4 px-4 sm:px-6 font-semibold text-white sm:whitespace-nowrap align-top leading-snug"
                    >
                      {row.factor}
                    </th>
                    <td className="py-3.5 sm:py-4 px-4 sm:px-6 text-[var(--slate-light)] leading-relaxed align-top">
                      {row.why}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
