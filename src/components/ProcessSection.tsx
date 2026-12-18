import { Phone } from 'lucide-react';
import {
  BUSINESS,
  GENERATED_IMAGES,
  PROCESS_STEPS,
  RECENT_JOB_WRITEUP,
} from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

export function ProcessSection() {
  return (
    <section id="process" className="py-14 sm:py-20 bg-white border-t border-[var(--cloud)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10">
          <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
            How Fast Can a Tow Truck Reach Me?
          </h2>
          <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
            Typical arrival across {BUSINESS.city} is{' '}
            <span className="font-mono-tabular font-semibold text-[var(--graphite)]">
              {BUSINESS.typicalArrival} minutes
            </span>{' '}
            after dispatch confirms your pickup pin. Actual arrival time depends on live traffic
            along {BUSINESS.highways}, weather conditions, call volume, and the distance from the
            nearest open truck to your breakdown spot.
          </p>
        </div>

        {/* 4-Node Step Tracker: horizontal desktop, 2x2 tablet, vertical mobile */}
        <ol className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-5 mb-12">
          {/* Connector line desktop */}
          <div
            className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-[2px] bg-[var(--cloud)]"
            aria-hidden="true"
          />
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-4 min-w-0"
            >
              {/* Mobile vertical connector */}
              {index < PROCESS_STEPS.length - 1 && (
                <span
                  className="sm:hidden absolute left-6 top-12 -bottom-6 w-[2px] bg-[var(--cloud)]"
                  aria-hidden="true"
                />
              )}
              <div className="relative z-10 w-12 h-12 rounded-full bg-[var(--graphite)] text-[var(--lime)] font-mono-tabular font-bold text-base flex items-center justify-center shrink-0 border-4 border-white shadow-sm">
                {step.number}
              </div>
              <div className="pt-1 lg:pt-0 min-w-0">
                <h3 className="font-display text-lg font-bold text-[var(--graphite)] mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Daylight photography + First-party job write-up slot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="rounded-[20px] overflow-hidden border border-[var(--cloud)] bg-[var(--fog)] flex flex-col">
              <img
                src={GENERATED_IMAGES.jumpStart.src}
                alt={GENERATED_IMAGES.jumpStart.alt}
                width={GENERATED_IMAGES.jumpStart.width}
                height={GENERATED_IMAGES.jumpStart.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs text-[var(--slate)]">
                Illustrative scene: roadside jump start preparation
              </figcaption>
            </figure>
            <figure className="rounded-[20px] overflow-hidden border border-[var(--cloud)] bg-[var(--fog)] flex flex-col">
              <img
                src={GENERATED_IMAGES.tireChange.src}
                alt={GENERATED_IMAGES.tireChange.alt}
                width={GENERATED_IMAGES.tireChange.width}
                height={GENERATED_IMAGES.tireChange.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-4 py-2.5 text-xs text-[var(--slate)]">
                Illustrative scene: flat tire equipment staged off-lane
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-5 rounded-[20px] bg-[var(--fog)] border border-[var(--cloud)] p-6 flex flex-col justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--graphite)] mb-2">
                {RECENT_JOB_WRITEUP.title}
              </h3>
              <p className="text-sm text-[var(--slate)] leading-relaxed mb-4">
                {RECENT_JOB_WRITEUP.summary}
              </p>
              <dl className="grid grid-cols-2 gap-3 text-xs border-t border-[var(--cloud)] pt-4">
                <div>
                  <dt className="text-[var(--slate)]">Fleet size</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--graphite)] mt-0.5">
                    {BUSINESS.truckCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--slate)]">Truck capacities</dt>
                  <dd className="font-mono-tabular font-semibold text-[var(--graphite)] mt-0.5">
                    10-ton / 4-ton (Sample)
                  </dd>
                </div>
              </dl>
            </div>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => pushDataLayerEvent('call_click', { source: 'process_section' })}
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--graphite)] hover:bg-[var(--graphite-2)] text-white text-sm font-semibold h-12 px-5 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[var(--lime)] shrink-0" aria-hidden="true" />
              <span>Speak With Dispatch</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
