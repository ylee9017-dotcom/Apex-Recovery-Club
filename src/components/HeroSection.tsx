import { useEffect, useState } from 'react';
import { Phone, MessageSquare, ShieldCheck, Clock, FileText, Radio } from 'lucide-react';
import { BUSINESS, PROOF_ITEMS } from '../data/siteConfig';
import {
  DEFAULT_HERO_SUBHEAD,
  getHeroSubheadFromSearch,
  pushDataLayerEvent,
} from '../utils/towLogic';
import { BookingForm } from './BookingForm';

export function HeroSection() {
  const [heroSubhead, setHeroSubhead] = useState(DEFAULT_HERO_SUBHEAD);
  const [ringProgress, setRingProgress] = useState(0);

  useEffect(() => {
    const match = getHeroSubheadFromSearch(window.location.search);
    setHeroSubhead(match.subhead);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRingProgress(72);
      return;
    }

    const timer = window.setTimeout(() => setRingProgress(72), 180);
    return () => window.clearTimeout(timer);
  }, []);

  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference * (1 - ringProgress / 100);

  const proofIcons = [Radio, ShieldCheck, Clock, FileText];

  return (
    <section
      id="top"
      className="relative bg-[var(--fog)] pt-6 pb-10 sm:pt-10 sm:pb-14 overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: Headline, copy, direct CTAs, ETA ring */}
          <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
            {/* Static ETA ring signature chip */}
            <div className="inline-flex items-center gap-3 rounded-full bg-[var(--lime)] text-[var(--graphite)] pl-2 pr-4 py-1.5">
              <svg
                width="52"
                height="52"
                viewBox="0 0 52 52"
                aria-hidden="true"
                className="w-9 h-9 -rotate-90 shrink-0"
              >
                <circle
                  cx="26"
                  cy="26"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(14,17,22,0.16)"
                  strokeWidth="5"
                />
                <circle
                  cx="26"
                  cy="26"
                  r={ringRadius}
                  fill="none"
                  stroke="#0E1116"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={dashOffset}
                  className="eta-ring-progress"
                  style={{ transition: 'stroke-dashoffset 700ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </svg>
              <span className="font-mono-tabular text-xs sm:text-sm font-semibold leading-tight">
                {BUSINESS.typicalArrival} min typical arrival
              </span>
            </div>

            <h1 className="text-[var(--graphite)]">
              24/7 Tow Truck &amp; Roadside Help in {BUSINESS.cityState}
            </h1>

            <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed max-w-[54ch]">
              {heroSubhead}
            </p>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-1">
              <a
                href={BUSINESS.phoneHref}
                onClick={() => pushDataLayerEvent('call_click', { source: 'hero_primary' })}
                className="btn-press inline-flex items-center justify-center gap-2.5 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white font-semibold text-sm sm:text-base h-14 px-6 sm:px-7 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-mono-tabular">Call {BUSINESS.phone}</span>
              </a>
              <a
                href={BUSINESS.smsHref}
                onClick={() => pushDataLayerEvent('sms_click', { source: 'hero_secondary' })}
                className="btn-press inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[var(--cloud)]/60 text-[var(--graphite)] border border-[var(--cloud)] font-semibold text-sm sm:text-base h-14 px-6 sm:px-7 whitespace-nowrap"
              >
                <MessageSquare className="w-5 h-5 text-[var(--cobalt)] shrink-0" aria-hidden="true" />
                <span>Text Us Your Location</span>
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[var(--slate)] leading-relaxed">
              Serving {BUSINESS.serviceAreaShort} · {BUSINESS.licensedInsured}
            </p>
          </div>

          {/* Right column: Map-first SVG canvas + floating booking sheet */}
          <div className="lg:col-span-6 min-w-0 relative" id="request-help">
            {/* Stylized inline SVG city map (<12KB), NOT a live tracker */}
            <div className="relative rounded-[28px] overflow-hidden border border-[var(--cloud)] bg-[#EAEEF5] p-3 sm:p-4 roadside-shadow space-y-3">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center rounded-full bg-white/95 border border-[var(--cloud)] px-3 py-1 text-[11px] font-semibold text-[var(--graphite)] shadow-sm">
                  <span className="font-mono-tabular">Illustrative route · Not a live tracker</span>
                </span>
                <span className="hidden sm:inline text-[11px] font-medium text-[var(--slate)] whitespace-nowrap">
                  Dispatch preview
                </span>
              </div>

              <svg
                viewBox="0 0 600 320"
                className="w-full h-[160px] min-[420px]:h-[180px] sm:h-[210px] lg:h-[195px] rounded-[20px] block bg-[#F3F5F9]"
                role="img"
                aria-labelledby="hero-map-title hero-map-desc"
              >
                <title id="hero-map-title">Illustrative roadside route map</title>
                <desc id="hero-map-desc">
                  Stylized city street grid showing an illustrative dashed route between a tow truck pin and your pickup pin. Not a live GPS tracker.
                </desc>
                {/* City blocks */}
                <g fill="#E6EAF1">
                  <rect x="24" y="20" width="96" height="62" rx="10" />
                  <rect x="148" y="20" width="112" height="62" rx="10" />
                  <rect x="292" y="20" width="136" height="62" rx="10" />
                  <rect x="460" y="20" width="116" height="62" rx="10" />
                  <rect x="24" y="112" width="116" height="82" rx="10" />
                  <rect x="172" y="112" width="108" height="82" rx="10" />
                  <rect x="312" y="112" width="116" height="82" rx="10" />
                  <rect x="460" y="112" width="116" height="82" rx="10" />
                  <rect x="24" y="222" width="142" height="78" rx="10" />
                  <rect x="196" y="222" width="128" height="78" rx="10" />
                  <rect x="356" y="222" width="102" height="78" rx="10" />
                  <rect x="486" y="222" width="90" height="78" rx="10" />
                </g>
                {/* Arterials / roads */}
                <g fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round">
                  <path d="M 0 98 L 600 98" />
                  <path d="M 0 208 L 600 208" />
                  <path d="M 134 0 L 134 320" />
                  <path d="M 278 0 L 278 320" />
                  <path d="M 444 0 L 444 320" />
                </g>
                {/* Highway accent corridor */}
                <path
                  d="M 0 264 Q 210 198 390 98 T 600 54"
                  fill="none"
                  stroke="#DCE3F8"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Dashed route line */}
                <path
                  d="M 134 208 L 278 208 L 278 98 L 444 98"
                  fill="none"
                  stroke="#2A4BFF"
                  strokeWidth="5"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Tow truck pin */}
                <g transform="translate(134 208)">
                  <circle r="24" fill="#2A4BFF" fillOpacity="0.16" />
                  <circle r="14" fill="#0E1116" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x="-6" y="-4" width="12" height="8" rx="2" fill="#C8FF3D" />
                </g>
                {/* Label: Tow truck */}
                <g transform="translate(88 242)">
                  <rect width="92" height="24" rx="12" fill="#0E1116" />
                  <text
                    x="46"
                    y="15.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    Tow Truck
                  </text>
                </g>
                {/* "You" pickup pin */}
                <g transform="translate(444 98)">
                  <circle r="26" fill="#2A4BFF" fillOpacity="0.18" />
                  <circle r="14" fill="#2A4BFF" stroke="#FFFFFF" strokeWidth="3" />
                  <circle r="5" fill="#FFFFFF" />
                </g>
                {/* Label: You */}
                <g transform="translate(418 48)">
                  <rect width="52" height="24" rx="12" fill="#2A4BFF" />
                  <text
                    x="26"
                    y="15.5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    You
                  </text>
                </g>
              </svg>

              {/* Floating white booking sheet beneath the route preview */}
              <div className="relative z-10">
                <BookingForm
                  idPrefix="hero-booking"
                  theme="light"
                  showGrabber
                  heading="Request Roadside Help"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Proof Bar beneath Hero */}
        <div
          aria-label="Service highlights"
          className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3"
        >
          {PROOF_ITEMS.map((item, idx) => {
            const Icon = proofIcons[idx];
            return (
              <div
                key={item}
                className="flex items-center gap-2.5 rounded-2xl xl:rounded-full bg-white border border-[var(--cloud)] px-4 py-3 text-xs sm:text-sm font-semibold text-[var(--graphite)] roadside-shadow"
              >
                <Icon className="w-4 h-4 text-[var(--cobalt)] shrink-0" aria-hidden="true" />
                <span className="leading-snug">{item}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
