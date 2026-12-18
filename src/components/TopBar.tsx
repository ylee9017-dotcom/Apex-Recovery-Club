import { Phone, MessageSquare, Navigation } from 'lucide-react';
import { BUSINESS } from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

export function TopBar() {
  const handleCall = (source: string) => {
    pushDataLayerEvent('call_click', { source });
  };

  const handleSms = (source: string) => {
    pushDataLayerEvent('sms_click', { source });
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-[var(--cobalt)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Non-sticky compact announcement strip so mobile sticky total stays under 15% */}
      <div className="bg-[var(--graphite)] text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[var(--lime)] shrink-0"
              aria-hidden="true"
            />
            <span className="truncate font-medium">Open 24/7 — Dispatch online</span>
          </div>
          <a
            href={BUSINESS.phoneHref}
            onClick={() => handleCall('announcement_bar')}
            className="font-mono-tabular font-semibold text-[var(--lime)] hover:underline whitespace-nowrap shrink-0"
          >
            {BUSINESS.phone}
          </a>
        </div>
      </div>

      {/* Strict 3-zone sticky top navigation bar */}
      <header className="sticky top-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-[var(--cloud)]">
        <div className="max-w-[1200px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-8">
          <a
            href="#top"
            className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[var(--graphite)] whitespace-nowrap shrink-0 truncate"
          >
            {BUSINESS.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--slate)]"
          >
            <a
              href="#services"
              className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#pricing"
              className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#truck-types"
              className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
            >
              Flatbed vs Wheel-Lift
            </a>
            <a
              href="#areas"
              className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
            >
              Coverage
            </a>
            <a
              href="#faq"
              className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
            >
              FAQs
            </a>
          </nav>

          <a
            href={BUSINESS.phoneHref}
            onClick={() => handleCall('top_bar')}
            className="btn-press inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white text-xs sm:text-sm font-semibold px-3.5 sm:px-5 h-10 whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular">Call {BUSINESS.phone}</span>
          </a>
        </div>
      </header>

      {/* Sticky mobile bottom action bar: 48px+ tap targets, safe-area padding */}
      <nav
        aria-label="Quick roadside actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/96 backdrop-blur-md border-t border-[var(--cloud)] px-3 pt-2 pb-safe shadow-[0_-6px_24px_rgba(14,17,22,0.08)]"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={BUSINESS.phoneHref}
            onClick={() => handleCall('mobile_bottom_bar')}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--cobalt)] text-white font-semibold text-xs h-12 px-2 whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={BUSINESS.smsHref}
            onClick={() => handleSms('mobile_bottom_bar')}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--fog)] border border-[var(--cloud)] text-[var(--graphite)] font-semibold text-xs h-12 px-2 whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4 shrink-0 text-[var(--cobalt)]" aria-hidden="true" />
            <span>Text Pin</span>
          </a>
          <a
            href="#request-help"
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--graphite)] text-white font-semibold text-xs h-12 px-2 whitespace-nowrap"
          >
            <Navigation className="w-4 h-4 shrink-0 text-[var(--lime)]" aria-hidden="true" />
            <span>Request Help</span>
          </a>
        </div>
      </nav>
    </>
  );
}
