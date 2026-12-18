import { MapPin, ExternalLink, MessageCircle } from 'lucide-react';
import {
  BUSINESS,
  COVERAGE_AREAS,
  REVIEW_PLACEHOLDERS,
} from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

export function CoverageReviewsSection() {
  return (
    <>
      {/* Section 9: Coverage & Local Entities */}
      <section id="areas" className="py-14 sm:py-20 bg-white border-t border-[var(--cloud)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
                Towing Service Areas Near {BUSINESS.city}
              </h2>
              <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
                Dispatch serves {BUSINESS.cityState}, {BUSINESS.county}, and neighboring
                communities along {BUSINESS.highways}, with roadside coverage near{' '}
                {BUSINESS.landmarks}.
              </p>
            </div>
            <a
              href={`#business-facts`}
              onClick={() => pushDataLayerEvent('direction_click', { source: 'coverage_review_link' })}
              className="btn-press inline-flex items-center gap-2 rounded-full bg-[var(--fog)] hover:bg-[var(--cloud)] text-[var(--graphite)] border border-[var(--cloud)] text-sm font-semibold h-11 px-5 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <span>Review us on Google</span>
              <ExternalLink className="w-4 h-4 text-[var(--cobalt)]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Embedded Google Map placeholder */}
            <div className="lg:col-span-5 min-w-0 rounded-[24px] bg-[var(--fog)] border-2 border-dashed border-[var(--cobalt)]/50 p-5 sm:p-6 flex flex-col justify-between min-h-[260px]">
              <div className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-white border border-[var(--cloud)] flex items-center justify-center text-[var(--cobalt)]">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--graphite)]">
                  Google Map Embed Slot
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  Paste your verified Google Business Profile map iframe here after confirming
                  your address or service-area pin for {BUSINESS.cityState}. Keep lazy loading
                  enabled so page speed stays fast.
                </p>
              </div>
              <div className="pt-5 border-t border-[var(--cloud)]/80 text-xs space-y-1">
                <p className="font-mono-tabular font-semibold text-[var(--graphite)] break-words">
                  Service base: {BUSINESS.address}
                </p>
                <p className="text-[var(--slate)] break-all">
                  Google Business Profile URL: {BUSINESS.googleProfileUrl}
                </p>
              </div>
            </div>

            {/* Service areas table */}
            <div className="lg:col-span-7 min-w-0 rounded-[24px] bg-white border border-[var(--cloud)] roadside-shadow overflow-hidden">
              <p className="sm:hidden px-4 py-2 text-[11px] font-medium text-[var(--slate)] bg-[var(--fog)] border-b border-[var(--cloud)]">
                Swipe sideways to view all areas →
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[460px]">
                  <thead className="bg-[var(--fog)] border-b border-[var(--cloud)] text-xs font-semibold text-[var(--slate)]">
                    <tr>
                      <th scope="col" className="py-3.5 px-5">
                        Service area
                      </th>
                      <th scope="col" className="py-3.5 px-5 whitespace-nowrap">
                        Typical arrival
                      </th>
                      <th scope="col" className="py-3.5 px-5">
                        Highways &amp; landmarks
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--cloud)] text-sm">
                    {COVERAGE_AREAS.map((row) => (
                      <tr key={row.area}>
                        <th
                          scope="row"
                          className="py-3.5 px-5 font-semibold text-[var(--graphite)] whitespace-nowrap"
                        >
                          {row.area}
                        </th>
                        <td className="py-3.5 px-5 font-mono-tabular text-[var(--graphite)] whitespace-nowrap">
                          {row.arrival}
                        </td>
                        <td className="py-3.5 px-5 text-[var(--slate)] leading-relaxed">
                          {row.corridors}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Reviews styled as soft message-bubble cards (no fake stars) */}
      <section id="reviews" className="py-14 sm:py-18 bg-[var(--fog)] border-t border-[var(--cloud)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-2">
                Customer Notes From {BUSINESS.city}
              </h2>
              <p className="text-sm sm:text-base text-[var(--slate)]">
                Placeholder cards for verified reviews only. No ratings or stars are fabricated.
              </p>
            </div>
            <p className="text-xs font-mono-tabular text-[var(--slate)] break-all">
              Review link: {BUSINESS.googleReviewUrl}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEW_PLACEHOLDERS.map((item, idx) => (
              <figure
                key={idx}
                className="flex flex-col justify-between gap-4 md:last:col-span-2 lg:last:col-span-1"
              >
                <blockquote className="relative rounded-[24px] rounded-bl-md bg-white border border-[var(--cloud)] p-6 roadside-shadow text-sm sm:text-base text-[var(--graphite)] leading-relaxed">
                  <MessageCircle
                    className="w-5 h-5 text-[var(--cobalt)] mb-3"
                    aria-hidden="true"
                  />
                  {item.quote}
                </blockquote>
                <figcaption className="px-2 text-xs text-[var(--slate)]">
                  <span className="font-semibold text-[var(--graphite)]">{item.author}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{item.area}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
