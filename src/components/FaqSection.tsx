import { Phone, Plus } from 'lucide-react';
import { BUSINESS, FAQ_ITEMS } from '../data/siteConfig';
import { pushDataLayerEvent } from '../utils/towLogic';

export function FaqSection() {
  return (
    <section id="faq" className="py-14 sm:py-20 bg-[var(--fog)] border-t border-[var(--cloud)]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
            Towing &amp; Roadside Assistance FAQs
          </h2>
          <p className="text-base text-[var(--slate)] leading-relaxed">
            Straight answers on arrival times, pricing factors, flatbed safety, insurance
            receipts, and coverage around {BUSINESS.cityState}.
          </p>
        </div>

        <div className="space-y-3 mb-10">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              className="faq-item rounded-[20px] bg-white border border-[var(--cloud)] roadside-shadow overflow-hidden"
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open) {
                  pushDataLayerEvent('faq_open', {
                    index: idx + 1,
                    question: item.question,
                  });
                }
              }}
            >
              <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 cursor-pointer font-display text-base sm:text-lg font-bold text-[var(--graphite)] leading-snug">
                <span>{item.question}</span>
                <span className="faq-plus w-8 h-8 rounded-full bg-[var(--fog)] text-[var(--cobalt)] flex items-center justify-center shrink-0">
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </span>
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[var(--slate)] leading-relaxed border-t border-[var(--cloud)]/70">
                {item.answer}
              </div>
            </details>
          ))}
        </div>

        <div className="rounded-[24px] bg-white border border-[var(--cloud)] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 roadside-shadow">
          <div>
            <h3 className="font-display text-xl font-bold text-[var(--graphite)] mb-1">
              Need help right now in {BUSINESS.city}?
            </h3>
            <p className="text-sm text-[var(--slate)]">
              Call 24/7 dispatch for a truck match and confirmed quote before hook-up.
            </p>
          </div>
          <a
            href={BUSINESS.phoneHref}
            onClick={() => pushDataLayerEvent('call_click', { source: 'after_faq' })}
            className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)] text-white font-semibold text-sm sm:text-base h-14 px-7 whitespace-nowrap shrink-0"
          >
            <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular">Call {BUSINESS.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
