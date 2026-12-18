import { UserCheck } from 'lucide-react';
import {
  BUSINESS,
  GENERATED_IMAGES,
  TRUCK_COMPARISON,
  VEHICLE_RECOMMENDATIONS,
} from '../data/siteConfig';

export function TruckComparisonSection() {
  return (
    <section id="truck-types" className="py-14 sm:py-20 bg-[var(--fog)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
              Flatbed vs. Wheel-Lift Towing: Which Is Right for My Vehicle?
            </h2>
            <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
              The right tow truck depends on drivetrain, ground clearance, parking clearance, and
              whether all four wheels can roll safely. Compare both methods below.
            </p>
          </div>

          {/* Full visible HTML comparison table — never hidden behind a toggle */}
          <div className="rounded-[24px] bg-white border border-[var(--cloud)] roadside-shadow overflow-hidden mb-6">
            <p className="md:hidden px-4 py-2 text-[11px] font-medium text-[var(--slate)] bg-[var(--fog)] border-b border-[var(--cloud)]">
              Swipe sideways to compare columns →
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="bg-[var(--fog)] border-b border-[var(--cloud)] text-xs font-semibold text-[var(--slate)]">
                  <tr>
                    <th scope="col" className="py-4 px-5">
                      Comparison
                    </th>
                    <th scope="col" className="py-4 px-5 text-[var(--graphite)]">
                      Flatbed
                    </th>
                    <th scope="col" className="py-4 px-5 text-[var(--graphite)]">
                      Wheel-lift
                    </th>
                    <th scope="col" className="py-4 px-5">
                      Best for
                    </th>
                    <th scope="col" className="py-4 px-5">
                      Avoid when
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--cloud)] text-sm">
                  {TRUCK_COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <th
                        scope="row"
                        className="py-4 px-5 font-semibold text-[var(--graphite)] align-top whitespace-nowrap"
                      >
                        {row.feature}
                      </th>
                      <td className="py-4 px-5 text-[var(--slate)] leading-relaxed align-top">
                        {row.flatbed}
                      </td>
                      <td className="py-4 px-5 text-[var(--slate)] leading-relaxed align-top">
                        {row.wheelLift}
                      </td>
                      <td className="py-4 px-5 text-[var(--graphite)] leading-relaxed align-top">
                        {row.bestFor}
                      </td>
                      <td className="py-4 px-5 text-[var(--slate)] leading-relaxed align-top">
                        {row.avoidWhen}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* One-line recommendations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
            {VEHICLE_RECOMMENDATIONS.map((item) => (
              <div
                key={item.label}
                className="rounded-[20px] bg-white border border-[var(--cloud)] p-5"
              >
                <h3 className="font-display text-base font-bold text-[var(--graphite)] mb-1.5">
                  {item.label}
                </h3>
                <p className="text-sm text-[var(--slate)] leading-relaxed">
                  {item.recommendation}
                </p>
              </div>
            ))}
          </div>

          {/* Daylight flatbed & motorcycle imagery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <figure className="rounded-[24px] overflow-hidden border border-[var(--cloud)] bg-white roadside-shadow">
              <img
                src={GENERATED_IMAGES.flatbed.src}
                alt={GENERATED_IMAGES.flatbed.alt}
                width={GENERATED_IMAGES.flatbed.width}
                height={GENERATED_IMAGES.flatbed.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-5 py-3 text-xs text-[var(--slate)]">
                Illustrative flatbed transport: all four wheels ride off the road surface.
              </figcaption>
            </figure>
            <figure className="rounded-[24px] overflow-hidden border border-[var(--cloud)] bg-white roadside-shadow">
              <img
                src={GENERATED_IMAGES.motorcycle.src}
                alt={GENERATED_IMAGES.motorcycle.alt}
                width={GENERATED_IMAGES.motorcycle.width}
                height={GENERATED_IMAGES.motorcycle.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="px-5 py-3 text-xs text-[var(--slate)]">
                Illustrative motorcycle setup: upright wheel chock and soft frame-safe straps.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Section 8: Crew placeholder block (remove if no real info is supplied) */}
        <div
          id="crew"
          className="rounded-[28px] bg-white border border-[var(--cloud)] p-6 sm:p-8 roadside-shadow"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 min-w-0">
              <div
                className="rounded-[20px] bg-[var(--fog)] border-2 border-dashed border-[var(--cobalt)]/50 aspect-square max-w-[260px] sm:max-w-[300px] mx-auto lg:mx-0 flex flex-col items-center justify-center p-6 text-center"
                role="img"
                aria-label="Placeholder for verified team portrait photo, 600 by 600 pixels"
              >
                <UserCheck className="w-8 h-8 text-[var(--cobalt)] mb-3" aria-hidden="true" />
                <p className="font-mono-tabular text-xs font-semibold text-[var(--graphite)] mb-1 break-all">
                  crew-driver-portrait.webp
                </p>
                <p className="text-[11px] text-[var(--slate)]">
                  600 × 600 px · Real company photo only
                </p>
              </div>
            </div>
            <div className="lg:col-span-8 min-w-0 space-y-3">
              <h2 className="text-2xl sm:text-3xl text-[var(--graphite)]">
                Who Is Behind the Wheel?
              </h2>
              <p className="text-sm sm:text-base text-[var(--slate)] leading-relaxed">
                Sample crew block for preview purposes (Operator: Alex Demo, Cert #0000).
                Replace with real driver photos, years of towing experience, verified operator
                certifications, equipment specs, and insurance details before going live.
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[var(--cloud)] text-sm">
                <div>
                  <dt className="text-xs text-[var(--slate)]">Training / Licensing</dt>
                  <dd className="font-semibold text-[var(--graphite)] mt-0.5">
                    Sample Cert #0000
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--slate)]">Equipment List</dt>
                  <dd className="font-semibold text-[var(--graphite)] mt-0.5">
                    Flatbed 10-ton &amp; Wheel-Lift 4-ton (Sample)
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--slate)]">Insurance Status</dt>
                  <dd className="font-semibold text-[var(--graphite)] mt-0.5">
                    {BUSINESS.licensedInsured}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
