import {
  Truck,
  Layers,
  Shield,
  Bike,
  BatteryCharging,
  CircleDot,
  KeyRound,
  Fuel,
  Phone,
} from 'lucide-react';
import { BUSINESS, SERVICE_TILES, type ServiceTile } from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

const ICON_MAP: Record<ServiceTile['iconKey'], React.ComponentType<{ className?: string }>> = {
  truck: Truck,
  layers: Layers,
  shield: Shield,
  bike: Bike,
  battery: BatteryCharging,
  circleDot: CircleDot,
  key: KeyRound,
  fuel: Fuel,
};

export function ServicesSection() {
  return (
    <>
      {/* Section 3: Quick Answer Card (quotable verbatim, 40-60 words) */}
      <section className="py-10 sm:py-12 bg-white border-y border-[var(--cloud)]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="rounded-[24px] bg-[var(--fog)] border border-[var(--cloud)] p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--graphite)] mb-3">
              What Is {BUSINESS.name}?
            </h2>
            <p className="text-base sm:text-lg text-[var(--graphite)] leading-relaxed">
              {BUSINESS.name} is a 24/7 towing and roadside assistance provider serving{' '}
              {BUSINESS.serviceAreaShort}. We handle emergency towing, flatbed transport,
              wheel-lift, heavy-duty, and motorcycle towing alongside jump starts, flat tire
              changes, car lockouts, fuel delivery, and winch-outs. Call {BUSINESS.phone} or text{' '}
              {BUSINESS.sms} anytime for dispatch confirmation and typical{' '}
              {BUSINESS.typicalArrival}-minute arrival.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: 8 Service Tiles app grid */}
      <section id="services" className="py-14 sm:py-20 bg-[var(--fog)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
                Towing &amp; Roadside Services in {BUSINESS.city}
              </h2>
              <p className="text-base text-[var(--slate)] leading-relaxed">
                Select what happened so dispatch matches the right truck and rigging on the first call.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              onClick={() => pushDataLayerEvent('call_click', { source: 'services_header' })}
              className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white font-semibold text-sm h-12 px-6 whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS.phone}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
            {SERVICE_TILES.map((service) => {
              const Icon = ICON_MAP[service.iconKey];
              return (
                <article
                  key={service.id}
                  className="flex flex-col justify-between rounded-[20px] bg-white border border-[var(--cloud)] p-5 sm:p-6 roadside-shadow"
                >
                  <div>
                    <div className="w-12 h-12 rounded-[14px] bg-[var(--cobalt-soft)] text-[var(--cobalt)] flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--graphite)] leading-snug mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[var(--slate)] leading-relaxed mb-5">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={BUSINESS.phoneHref}
                    onClick={() =>
                      pushDataLayerEvent('call_click', {
                        source: 'service_tile',
                        service: service.id,
                      })
                    }
                    className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--fog)] hover:bg-[var(--cobalt)] text-[var(--cobalt)] hover:text-white border border-[var(--cloud)] hover:border-[var(--cobalt)] text-xs font-semibold h-10 px-4 whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{service.callLabel}</span>
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
