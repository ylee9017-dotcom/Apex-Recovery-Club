import {
  Check,
  X,
  AlertTriangle,
  ClipboardList,
  PlayCircle,
} from 'lucide-react';
import {
  BUSINESS,
  DISPATCH_CHECKLIST,
  GENERATED_IMAGES,
  SURVIVAL_DO,
  SURVIVAL_DONT,
  VIDEO_TRANSCRIPT,
} from '../data/siteConfig';

export function SurvivalVideoSection() {
  return (
    <section id="safety-guide" className="py-14 sm:py-20 bg-white border-t border-[var(--cloud)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-12">
        <div>
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl sm:text-4xl text-[var(--graphite)] mb-3">
              What to Do When Your Car Breaks Down on the Road
            </h2>
            <p className="text-base sm:text-lg text-[var(--slate)] leading-relaxed">
              Your safety comes before the vehicle. Follow these steps while you wait for a
              confirmed tow truck in {BUSINESS.cityState}.
            </p>
          </div>

          {/* DO / DON'T cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="rounded-[24px] bg-[var(--fog)] border border-[var(--cloud)] p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[var(--graphite)] mb-4">
                DO this right away
              </h3>
              <ul className="space-y-3 text-sm text-[var(--graphite)] leading-relaxed">
                {SURVIVAL_DO.map((step) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--lime)] text-[var(--graphite)] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] bg-[var(--fog)] border border-[var(--cloud)] p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[var(--graphite)] mb-4">
                DON&apos;T take these risks
              </h3>
              <ul className="space-y-3 text-sm text-[var(--graphite)] leading-relaxed">
                {SURVIVAL_DONT.map((step) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--graphite)] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Checklist + Amber Safety Callout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-[24px] bg-white border border-[var(--cloud)] p-6 sm:p-7 roadside-shadow">
              <div className="flex items-center gap-2.5 mb-4">
                <ClipboardList className="w-5 h-5 text-[var(--cobalt)]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[var(--graphite)]">
                  Information dispatch will ask for
                </h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--slate)] leading-relaxed">
                {DISPATCH_CHECKLIST.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-[var(--fog)] px-4 py-3 text-[var(--graphite)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-[var(--amber)] text-[var(--graphite)] p-6 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-display text-lg font-bold">
                  <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Highway Safety &amp; Move Over Law</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  If you are in an active traffic lane, injured, smelling fuel, or seeing smoke,
                  call 911 first. State Move Over laws require drivers to slow down or change lanes
                  for stopped emergency and towing vehicles on the shoulder.
                </p>
              </div>
              <p className="text-xs font-mono-tabular font-semibold pt-3 border-t border-[var(--graphite)]/20 break-words">
                Official {BUSINESS.state} reference: {BUSINESS.stateDotMoveOverUrl}
              </p>
            </div>
          </div>
        </div>

        {/* Section F: Highway safety video slot + full transcript */}
        <div
          id="safety-video"
          className="rounded-[28px] bg-[var(--fog)] border border-[var(--cloud)] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-2xl font-bold text-[var(--graphite)]">
                Video Guide: What to Do When Your Car Breaks Down on the Highway
              </h3>
              <figure className="relative rounded-[20px] overflow-hidden border border-[var(--cloud)] bg-white">
                <img
                  src={GENERATED_IMAGES.highwayShoulder.src}
                  alt={GENERATED_IMAGES.highwayShoulder.alt}
                  width={GENERATED_IMAGES.highwayShoulder.width}
                  height={GENERATED_IMAGES.highwayShoulder.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/90 via-[#0E1116]/40 to-transparent flex flex-col justify-end p-3.5 sm:p-5 text-white">
                  <div className="flex items-start sm:items-center gap-2 mb-1">
                    <PlayCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--lime)] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                    <span className="font-mono-tabular text-[11px] sm:text-xs font-semibold break-all leading-snug">
                      60–90 sec YouTube embed slot · example.test/youtube-sample-video
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-white/90 leading-snug">
                    Embed the published YouTube video here and enable VideoObject schema only after the video is live.
                  </p>
                </div>
              </figure>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h4 className="font-display text-lg font-bold text-[var(--graphite)]">
                Full video transcript
              </h4>
              <ol className="space-y-3 text-sm text-[var(--graphite)] leading-relaxed">
                {VIDEO_TRANSCRIPT.map((line) => (
                  <li
                    key={line.time}
                    className="flex items-start gap-3 rounded-2xl bg-white border border-[var(--cloud)] px-4 py-3"
                  >
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--cobalt)] shrink-0 pt-0.5">
                      {line.time}
                    </span>
                    <span>{line.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
