import { Phone, MessageSquare } from 'lucide-react';
import { BUSINESS, BUSINESS_FACTS } from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';
import { BookingForm } from './BookingForm';

export function FinalCtaFooter() {
  return (
    <>
      {/* Section 13: Final Conversion (Graphite night section, lime accents) */}
      <section className="dark-surface py-16 sm:py-22 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
              <span className="inline-block rounded-full bg-[var(--lime)] text-[var(--graphite)] font-mono-tabular text-xs font-bold px-3.5 py-1">
                24/7 Towing Dispatch
              </span>
              <h2 className="text-3xl sm:text-4xl xl:text-5xl text-white leading-tight">
                Stuck on the road? Call dispatch now.
              </h2>
              <a
                href={BUSINESS.phoneHref}
                onClick={() => pushDataLayerEvent('call_click', { source: 'final_cta_big_number' })}
                className="block font-mono-tabular font-bold text-3xl min-[400px]:text-4xl sm:text-5xl xl:text-6xl text-[var(--lime)] hover:underline tracking-tight"
              >
                {BUSINESS.phone}
              </a>
              <p className="text-base text-[var(--slate-light)] leading-relaxed max-w-[48ch]">
                Serving {BUSINESS.serviceAreaShort}. Typical arrival is{' '}
                {BUSINESS.typicalArrival} minutes once dispatch confirms your exact spot and vehicle.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  onClick={() => pushDataLayerEvent('call_click', { source: 'final_cta_button' })}
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--lime)] hover:bg-[#b8ee2d] text-[var(--graphite)] font-bold text-base h-14 px-7 whitespace-nowrap"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS.smsHref}
                  onClick={() => pushDataLayerEvent('sms_click', { source: 'final_cta_button' })}
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-base h-14 px-7 whitespace-nowrap"
                >
                  <MessageSquare className="w-5 h-5 text-[var(--lime)] shrink-0" aria-hidden="true" />
                  <span>Text Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <BookingForm
                idPrefix="footer-booking"
                theme="dark"
                heading="Or send your pickup details"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Visible Business Facts (<dl>) + Quiet Footer */}
      <footer className="bg-white border-t border-[var(--cloud)] pt-14 pb-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
          <div id="business-facts">
            <h2 className="text-2xl sm:text-3xl text-[var(--graphite)] mb-6">
              Business Facts
            </h2>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 rounded-[24px] bg-[var(--fog)] border border-[var(--cloud)] p-6 sm:p-8 text-sm">
              {BUSINESS_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="min-w-0 pb-3 border-b border-[var(--cloud)] last:border-b-0 md:[&:nth-last-child(2)]:border-b-0"
                >
                  <dt className="text-xs font-semibold text-[var(--slate)] mb-1">
                    {fact.label}
                  </dt>
                  <dd className="text-[var(--graphite)] font-medium leading-relaxed break-words">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[var(--cloud)] text-sm">
            <div className="space-y-2">
              <p className="font-display font-extrabold text-lg text-[var(--graphite)]">
                {BUSINESS.name}
              </p>
              <p className="text-[var(--slate)]">{BUSINESS.address}</p>
              <p className="font-mono-tabular font-semibold text-[var(--graphite)]">
                <a href={BUSINESS.phoneHref} className="hover:text-[var(--cobalt)]">
                  {BUSINESS.phone}
                </a>
              </p>
              <p className="text-xs text-[var(--slate)]">{BUSINESS.hours}</p>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[var(--graphite)] mb-3">
                Services
              </h3>
              <ul className="space-y-1.5 text-[var(--slate)]">
                <li><a href="#services" className="hover:text-[var(--graphite)]">Emergency Towing</a></li>
                <li><a href="#services" className="hover:text-[var(--graphite)]">Flatbed &amp; Wheel-Lift</a></li>
                <li><a href="#services" className="hover:text-[var(--graphite)]">Heavy-Duty &amp; Motorcycle</a></li>
                <li><a href="#services" className="hover:text-[var(--graphite)]">Jump Start, Tire, Lockout &amp; Fuel</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[var(--graphite)] mb-3">
                Service Areas
              </h3>
              <ul className="space-y-1.5 text-[var(--slate)]">
                {BUSINESS.areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-sm text-[var(--graphite)] mb-3">
                Helpful Links
              </h3>
              <ul className="space-y-1.5 text-[var(--slate)]">
                <li><a href="#pricing" className="hover:text-[var(--graphite)]">Tow Pricing Guide</a></li>
                <li><a href="#truck-types" className="hover:text-[var(--graphite)]">Flatbed vs. Wheel-Lift</a></li>
                <li><a href="#safety-guide" className="hover:text-[var(--graphite)]">Breakdown Safety Guide</a></li>
                <li><a href="#faq" className="hover:text-[var(--graphite)]">FAQs</a></li>
                <li><a href="#business-facts" className="hover:text-[var(--graphite)]">Privacy &amp; Terms (Sample)</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--cloud)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--slate)]">
            <p>
              © {new Date().getFullYear()} {BUSINESS.name} · License: {BUSINESS.licenseNumber}
            </p>
            <p className="font-mono-tabular">Last updated: {BUSINESS.lastUpdated}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
