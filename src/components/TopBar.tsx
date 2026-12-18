import { useEffect, useState } from 'react';
import { Phone, MessageSquare, Navigation, Menu, X } from 'lucide-react';
import { BUSINESS } from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#truck-types', label: 'Flatbed vs Wheel-Lift' },
  { href: '#areas', label: 'Coverage' },
  { href: '#faq', label: 'FAQs' },
];

export function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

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
      <div className="bg-[var(--graphite)] text-white text-xs sm:text-sm py-2 px-3 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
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
      <header className="sticky top-0 z-40 h-[52px] sm:h-14 bg-white/95 backdrop-blur-md border-b border-[var(--cloud)]">
        <div className="max-w-[1200px] h-full mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-5">
          <a
            href="#top"
            className="font-display font-extrabold text-[15px] sm:text-xl tracking-tight text-[var(--graphite)] whitespace-nowrap min-w-0 truncate"
          >
            {BUSINESS.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[var(--slate)]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--graphite)] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              onClick={() => handleCall('top_bar')}
              className="btn-press inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 h-9 sm:h-10 whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>
                <span className="hidden min-[420px]:inline">Call </span>
                <span className="font-mono-tabular">{BUSINESS.phone}</span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[var(--cloud)] bg-[var(--fog)] text-[var(--graphite)] hover:bg-[var(--cloud)]/70 transition-colors shrink-0 cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Portrait slide-down navigation drawer */}
        {menuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile and tablet navigation"
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-[var(--cloud)] shadow-[0_14px_30px_rgba(14,17,22,0.12)] px-4 sm:px-6 py-4"
          >
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--graphite)] hover:bg-[var(--fog)] transition-colors"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-[var(--cobalt)]">→</span>
                </a>
              ))}
              <a
                href={BUSINESS.smsHref}
                onClick={() => {
                  handleSms('mobile_nav_drawer');
                  setMenuOpen(false);
                }}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--cobalt)] bg-[var(--cobalt-soft)] hover:bg-[var(--cobalt)]/15 transition-colors"
              >
                <span>Text Us Your Location</span>
                <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Sticky mobile bottom action bar: 48px tap targets, safe-area padding */}
      <nav
        aria-label="Quick roadside actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/96 backdrop-blur-md border-t border-[var(--cloud)] px-3 pt-1.5 pb-safe shadow-[0_-6px_24px_rgba(14,17,22,0.08)]"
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
