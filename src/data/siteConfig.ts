export interface RatesConfig {
  hookup: number | null;
  perMile: number | null;
  afterHours: number | null;
  winch: number | null;
  heavyMultiplier: number | null;
}

/**
 * SINGLE PRICING CONFIGURATION OBJECT.
 * Leave values as `null` until real company rates are confirmed.
 * When any needed rate is null, the estimator displays NO invented price
 * and prompts the driver to call dispatch for an exact quote.
 */
export const RATES: RatesConfig = {
  hookup: null,
  perMile: null,
  afterHours: null,
  winch: null,
  heavyMultiplier: null,
};

/**
 * SAMPLE / DEMO BUSINESS DATA — all contact numbers, addresses, and local
 * entities below are intentionally obvious placeholder values (e.g. 123-456-7890).
 * Replace with real verified details before publishing live.
 */
export const BUSINESS = {
  name: 'Apex Recovery Club',
  phone: '123-456-7890',
  phoneHref: 'tel:1234567890',
  callTrackingPlaceholder: '098-765-4321',
  sms: '123-456-7890',
  smsHref: 'sms:1234567890?body=I%20need%20a%20tow%20at%3A%20',
  cityState: 'Sample City, XX',
  city: 'Sample City',
  state: 'XX',
  county: 'Example County',
  address: '1234 Example Ave, Sample City, XX 00000',
  serviceAreaShort: 'Sample City, North Town, South Side, East District, West Village, Central Plaza',
  areas: ['Sample City', 'North Town', 'South Side', 'East District', 'West Village', 'Central Plaza'],
  hours: 'Open 24/7, 365 days a year',
  licensedInsured: 'Licensed and insured: Yes (Sample #0000)',
  typicalArrival: '30',
  payments: 'Cards, Cash, Tap-to-Pay (Sample)',
  licenseNumber: 'TOW-0000000',
  yearStarted: '2000',
  truckCount: '5 (Sample)',
  lastUpdated: '2026-12-18',
  formEndpoint: 'https://example.invalid/dispatch-form',
  googleReviewUrl: 'https://example.test/review-apex-recovery',
  googleProfileUrl: 'https://example.test/gbp-apex-recovery',
  stateDotMoveOverUrl: 'https://example.test/state-dot-move-over',
  websiteUrl: 'https://example-apex-recovery.test/',
  highways: 'Route 00 & Interstate 99',
  landmarks: 'Sample Mall & Example Park',
  neighborhoods: 'Demo Heights & Placeholder District',
} as const;

export const GENERATED_IMAGES = {
  og: {
    src: '/src/assets/images/og_roadside_towing_1797625542563.jpg',
    alt: 'Clean flatbed tow truck moving along a wide city boulevard under bright overcast daylight with cool slate and cobalt tones',
    width: 1200,
    height: 630,
  },
  flatbed: {
    src: '/src/assets/images/service_flatbed_loading_1797625543900.jpg',
    alt: 'Silver sedan secured with blue straps on a clean aluminum flatbed tow truck parked beside a wide urban avenue',
    width: 1200,
    height: 900,
  },
  jumpStart: {
    src: '/src/assets/images/service_jump_start_1797625544005.jpg',
    alt: 'Coiled heavy-duty jumper cables placed beside the open hood of a dark gray SUV parked safely along a quiet street',
    width: 1200,
    height: 900,
  },
  tireChange: {
    src: '/src/assets/images/service_tire_change_1797625544405.jpg',
    alt: 'Blue hydraulic floor jack and organized roadside tool case next to a silver sedan tire on a wide paved shoulder',
    width: 1200,
    height: 900,
  },
  motorcycle: {
    src: '/src/assets/images/service_motorcycle_tow_1797625543878.jpg',
    alt: 'Dark gray street motorcycle strapped upright in a front wheel chock on a metal flatbed platform with blue tie-downs',
    width: 1200,
    height: 900,
  },
  highwayShoulder: {
    src: '/src/assets/images/survival_highway_shoulder_1797625544865.jpg',
    alt: 'Blue passenger sedan parked completely behind the white line on a paved highway shoulder with orange warning triangles nearby',
    width: 1200,
    height: 900,
  },
} as const;

export const SERVICE_CHIPS = [
  { id: 'emergency-towing', label: 'Tow' },
  { id: 'jump-start', label: 'Jump Start' },
  { id: 'flat-tire', label: 'Flat Tire' },
  { id: 'lockout', label: 'Lockout' },
  { id: 'fuel-delivery', label: 'Fuel' },
  { id: 'winch-out', label: 'Winch-Out' },
] as const;

export type VehicleType = 'car' | 'suv' | 'motorcycle' | 'heavy';

export const VEHICLE_OPTIONS: ReadonlyArray<{ id: VehicleType; label: string }> = [
  { id: 'car', label: 'Car' },
  { id: 'suv', label: 'SUV' },
  { id: 'motorcycle', label: 'Motorcycle' },
  { id: 'heavy', label: 'Heavy-Duty' },
];

export const PROOF_ITEMS = [
  '24/7 Dispatch',
  'Licensed & Insured (#TOW-0000000)',
  '30 Min Typical Arrival (Sample)',
  'Quote Confirmed Before Hook-Up',
] as const;

export interface ServiceTile {
  id: string;
  title: string;
  description: string;
  callLabel: string;
  iconKey:
    | 'truck'
    | 'layers'
    | 'shield'
    | 'bike'
    | 'battery'
    | 'circleDot'
    | 'key'
    | 'fuel';
}

export const SERVICE_TILES: ReadonlyArray<ServiceTile> = [
  {
    id: 'emergency-towing',
    title: 'Emergency Towing in Sample City',
    description:
      'Stalled in a turn lane, driveway, or along Route 00 & Interstate 99? Dispatch routes the nearest available tow truck in Sample City for safe local or long-distance transport.',
    callLabel: 'Call for emergency tow',
    iconKey: 'truck',
  },
  {
    id: 'flatbed-towing',
    title: 'Flatbed Towing Near Me',
    description:
      'All four wheels ride off the pavement on a tilted steel or aluminum bed. Preferred for AWD, electric vehicles, low-clearance cars, and collision damage.',
    callLabel: 'Call for flatbed tow',
    iconKey: 'layers',
  },
  {
    id: 'heavy-duty-towing',
    title: 'Heavy-Duty Tow Truck Sample City',
    description:
      'Commercial vans, box trucks, dual-rear-wheel pickups, and fleet vehicles moved safely by properly rated wreckers when standard passenger equipment is not enough.',
    callLabel: 'Call for heavy-duty',
    iconKey: 'shield',
  },
  {
    id: 'motorcycle-towing',
    title: 'Motorcycle Tow Sample City',
    description:
      'Bikes ride upright using a front wheel chock and soft frame-safe tie-down straps so bodywork, forks, and exhaust stay protected during loading and transit.',
    callLabel: 'Call for motorcycle tow',
    iconKey: 'bike',
  },
  {
    id: 'jump-start',
    title: 'Jump Start & Battery Service',
    description:
      'Car will not start in a parking garage or curb spot? We bring commercial jump packs with polarity protection to test starting power and get you moving again.',
    callLabel: 'Call for jump start',
    iconKey: 'battery',
  },
  {
    id: 'flat-tire',
    title: 'Flat Tire Change Help',
    description:
      'Swap a punctured tire onto your vehicle’s serviceable spare safely away from live traffic. If you lack a spare or wheel lock key, we can tow to your shop.',
    callLabel: 'Call for tire change',
    iconKey: 'circleDot',
  },
  {
    id: 'lockout',
    title: 'Locked Keys in Car Sample City',
    description:
      'Non-destructive automotive entry tools unlock passenger doors without prying weatherstripping or scratching paint. Photo ID and proof of ownership required.',
    callLabel: 'Call for lockout help',
    iconKey: 'key',
  },
  {
    id: 'fuel-delivery',
    title: 'Fuel Delivery & Winch-Out',
    description:
      'Run dry near an exit or slide off into mud or a ditch? Dispatch sends emergency gasoline or diesel delivery plus winch-out recovery when safe traction is lost.',
    callLabel: 'Call for fuel or winch',
    iconKey: 'fuel',
  },
];

export const PROCESS_STEPS = [
  {
    number: '1',
    title: 'Request',
    detail: 'Call 123-456-7890, text your location, or send the short dispatch form above.',
  },
  {
    number: '2',
    title: 'Dispatch confirms',
    detail: 'We verify your exact spot, vehicle type, truck match, and rate before sending a truck.',
  },
  {
    number: '3',
    title: 'Driver on the way',
    detail: 'A truck heads to your pin with arrival updates. Typical arrival in Sample City is 30 min (sample).',
  },
  {
    number: '4',
    title: 'Back on the road',
    detail: 'On-scene fix or careful transport to your repair shop, dealership, or home driveway.',
  },
] as const;

export const PRICING_FACTORS = [
  {
    factor: 'Base hook-up & truck type',
    why: 'Covers loading gear, operator time, and dispatching a wheel-lift, flatbed, or heavy-duty unit matched to your vehicle.',
  },
  {
    factor: 'Loaded mileage',
    why: 'Distance from pickup location to drop-off shop, home, or yard is measured along the actual driving route.',
  },
  {
    factor: 'Time of day & holidays',
    why: 'Overnight, weekend, and major holiday dispatches carry different crew staffing and operating costs.',
  },
  {
    factor: 'Vehicle weight & drivetrain',
    why: 'AWD, electric vehicles, box trucks, and motorcycles need specific tie-downs, dollies, or higher-GVWR equipment.',
  },
  {
    factor: 'Winch-out or recovery difficulty',
    why: 'Vehicles off the shoulder, stuck in mud or snow, missing wheels, or inside tight garages require extra rigging.',
  },
  {
    factor: 'Wait time or gate access',
    why: 'Extended scene holds, accident cleanup, or blocked parking decks add operator time on site.',
  },
] as const;

export const TRUCK_COMPARISON = [
  {
    feature: 'How the vehicle rides',
    flatbed: 'All four tires lifted fully off the pavement on a tilted carrier bed.',
    wheelLift: 'Hydraulic yoke lifts either the front or rear axle; opposite wheels roll.',
    bestFor: 'AWD, 4WD, EVs, low-clearance, damaged, and long-distance towing.',
    avoidWhen: 'Very low underground garage ceilings prevent raising the bed.',
  },
  {
    feature: 'Ground clearance needed',
    flatbed: 'Extended ramps reduce scrape risk on sports cars and splitters.',
    wheelLift: 'Works well in tight curb spots and low-clearance parking decks.',
    bestFor: 'Wheel-lift excels in tight city alleys and covered garages.',
    avoidWhen: 'Do not drag non-rolling axles on a wheel-lift without dollies.',
  },
  {
    feature: 'Drivetrain protection',
    flatbed: 'Zero rolling friction on transmission, differential, or EV motors.',
    wheelLift: 'Safe for 2WD cars towed by drive wheels, or AWD with wheel dollies.',
    bestFor: 'Flatbed is the default choice for electric and all-wheel-drive vehicles.',
    avoidWhen: 'Avoid flat-dragging EVs or locked-transmission vehicles.',
  },
  {
    feature: 'Accident & tire damage',
    flatbed: 'Handles bent wheels, deployed airbags, and locked brakes safely.',
    wheelLift: 'Limited if steering, suspension, or rear axle cannot roll straight.',
    bestFor: 'Flatbed for crash recovery, missing wheels, or seized brakes.',
    avoidWhen: 'Avoid wheel-lift when opposite tires are flat or shredded.',
  },
] as const;

export const VEHICLE_RECOMMENDATIONS = [
  { label: 'AWD / 4WD vehicles', recommendation: 'Use a flatbed tow (or full four-wheel dollies) so driveline components never turn at different speeds.' },
  { label: 'Electric vehicles (EVs)', recommendation: 'Always choose a flatbed. Most EV makers prohibit towing with drive wheels spinning because regen motors stay energized.' },
  { label: 'Low-clearance cars', recommendation: 'Request a flatbed with long approach ramps or race boards and note your front bumper height when calling.' },
  { label: 'Collision-damaged cars', recommendation: 'A flatbed prevents loose trim, bent suspension arms, or broken steering links from touching the road.' },
] as const;

export const COVERAGE_AREAS = [
  {
    area: 'Sample City',
    arrival: '25 min',
    corridors: 'Route 00 & Sample Mall — Downtown and Demo Heights',
  },
  {
    area: 'North Town',
    arrival: '30 min',
    corridors: 'Interstate 99 Exit 00 near North Demo Park',
  },
  {
    area: 'South Side',
    arrival: '35 min',
    corridors: 'Route 00 South & residential sample loop',
  },
  {
    area: 'East District',
    arrival: '30 min',
    corridors: 'Example Parkway & East commercial zone',
  },
  {
    area: 'West Village',
    arrival: '40 min',
    corridors: 'Interstate 99 West & outer sample beltway',
  },
  {
    area: 'Central Plaza',
    arrival: '20 min',
    corridors: '1234 Example Ave corridor & Example County center',
  },
] as const;

export const REVIEW_PLACEHOLDERS = [
  {
    quote: 'Sample review #1 (demo text only): Called 123-456-7890 on Route 00 Exit 0. Dispatch confirmed the truck details before heading over and loaded the sedan carefully.',
    author: 'Alex D. (Sample)',
    area: 'Sample City',
  },
  {
    quote: 'Sample review #2 (demo text only): Needed a flatbed tow for an AWD SUV near Example Park. Clear communication from first text message to drop-off.',
    author: 'Jordan P. (Sample)',
    area: 'North Town',
  },
  {
    quote: 'Sample review #3 (demo text only): Quick jump start in the Sample Mall garage after dark. Friendly operator checked the battery terminals before leaving.',
    author: 'Taylor M. (Sample)',
    area: 'South Side',
  },
] as const;

export const SURVIVAL_DO = [
  'Turn on your four-way hazard lights as soon as you notice trouble or lose speed.',
  'Signal early and coast as far onto the right shoulder or nearest safe exit as your car will roll.',
  'On highways, stay inside your vehicle with your seatbelt fastened if you cannot step well behind a guardrail.',
  'Set reflective warning triangles behind your vehicle on the shoulder only when traffic gaps make it clearly safe.',
  'Share your exact road, direction of travel, nearest exit or mile marker, and visible landmarks with dispatch.',
  'Keep your keys, photo ID, and proof of ownership or insurance handy before the truck arrives.',
] as const;

export const SURVIVAL_DONT = [
  'Do not stand behind, beside, or directly between moving traffic and your parked vehicle.',
  'Do not attempt tire changes, jumping, or hood checks on the traffic side of a live highway lane.',
  'Do not accept hook-ups from unmarked tow trucks that show up uninvited without a confirmed quote.',
  'Do not walk across interstate lanes to look for a gas station or cell signal.',
  'Do not unlock doors or place hands near the wheel if your car sits on an unguarded narrow bridge.',
] as const;

export const DISPATCH_CHECKLIST = [
  'Exact street address, cross street, highway mile marker, or direction of travel',
  'Vehicle year, make, model, color, and whether it is AWD, EV, or modified',
  'What happened (no-start, flat tire, accident, stuck in mud, keys locked inside)',
  'Safe clearance check (parking garage height, curb, locked wheels, steep driveway)',
  'Preferred drop-off destination address or repair shop name',
  'Callback mobile number so dispatch and the driver can reach you',
] as const;

export const FAQ_ITEMS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: 'How quickly can I get a tow truck in Sample City?',
    answer:
      'Typical sample arrival in Sample City is 30 minutes once dispatch confirms your pickup pin and matches a truck. Real travel time depends on traffic along Route 00 & Interstate 99, weather, time of day, and how far your breakdown is from the nearest open truck. Dispatch gives you a realistic window when you call.',
  },
  {
    question: 'How much does towing cost per mile in Sample City?',
    answer:
      'Final towing pricing depends on hook-up fee, loaded mileage, truck type, time of day, and whether winch-out recovery is needed. Because rates vary by vehicle and distance, dispatch confirms the exact cost before a truck hooks up to your vehicle. Call 123-456-7890 for a direct quote for your route.',
  },
  {
    question: 'Is a flatbed safer for AWD, electric, and low-clearance cars?',
    answer:
      'Yes. A flatbed carries all four wheels off the pavement, which prevents drivetrain stress on all-wheel-drive vehicles and protects electric vehicle motors from spinning while powered down. Extended ramps also help low-clearance sedans and sports cars load with less risk of scraping front bumpers or underbody panels.',
  },
  {
    question: 'Can you tow at night, on weekends, and on holidays?',
    answer:
      'Yes. Apex Recovery Club operates 24 hours a day, 7 days a week, including late nights, weekends, and holidays across Sample City, XX and nearby areas. After-hours or holiday dispatch availability and pricing are confirmed upfront when you call 123-456-7890 or text your location to 123-456-7890.',
  },
  {
    question: 'What should I do if my car breaks down on the highway?',
    answer:
      'Turn on hazard lights immediately, steer onto the widest safe shoulder away from live lanes, and stay buckled inside your vehicle unless you can stand safely behind a guardrail. Call 123-456-7890 with your highway name, direction, and nearest exit. Never step into traffic to change a tire.',
  },
  {
    question: 'Do you work with insurance, auto club, and roadside assistance plans?',
    answer:
      'Most customers pay directly at service using cards, cash, or tap-to-pay (sample) and receive an itemized receipt you can submit to your insurance carrier or auto club for reimbursement, depending on your policy terms. Confirm your plan’s reimbursement rules with your insurer before dispatching, and ask dispatch for itemized billing details.',
  },
  {
    question: 'Can you tow a motorcycle, SUV, or box truck?',
    answer:
      'Yes, equipment is matched to the vehicle. We handle passenger cars, SUVs, motorcycles transported upright in wheel chocks with soft straps, and heavy-duty vehicles such as box trucks or commercial vans when properly rated trucks are available. Share your exact year, make, model, and curb weight when calling.',
  },
  {
    question: 'Do you offer jump starts, tire changes, lockouts, and fuel delivery?',
    answer:
      'Yes. Alongside emergency and flatbed towing, roadside service covers battery jump starts, flat tire swaps onto a serviceable spare, non-destructive car lockouts, emergency fuel delivery, and winch-out recovery. If a mechanical issue prevents a safe roadside fix, the same dispatch team can arrange a tow.',
  },
  {
    question: 'What information does the dispatcher need from me?',
    answer:
      'Share your exact location (address, exit, mile marker, or shared GPS pin), vehicle year, make, model, drivetrain, what happened, and where the vehicle needs to go. Also mention low garage ceilings, missing keys, flat tires, or locked wheels so the driver brings the right truck and rigging.',
  },
  {
    question: 'Which areas near Sample City do you cover?',
    answer:
      'Primary coverage centers on Sample City, XX and Example County, extending into North Town, South Side, East District, West Village, and Central Plaza, plus major corridors along Route 00 & Interstate 99. Long-distance towing outside the immediate metro area can also be arranged by calling 123-456-7890 to check truck scheduling and mileage pricing.',
  },
];

export const BUSINESS_FACTS: ReadonlyArray<{ label: string; value: string }> = [
  { label: 'Trading name', value: BUSINESS.name },
  { label: 'Phone (24/7, sample)', value: `${BUSINESS.phone} (Call-tracking sample: ${BUSINESS.callTrackingPlaceholder})` },
  { label: 'SMS location line (sample)', value: BUSINESS.sms },
  { label: 'Address (sample)', value: BUSINESS.address },
  { label: 'Service area (sample)', value: BUSINESS.serviceAreaShort },
  { label: 'Hours', value: BUSINESS.hours },
  { label: 'Primary services', value: 'Emergency towing, flatbed towing, wheel-lift towing, heavy-duty towing, motorcycle towing, jump starts, flat tire change, car lockout, fuel delivery, winch-out recovery' },
  { label: 'Payment methods', value: BUSINESS.payments },
  { label: 'License & insurance (sample)', value: `${BUSINESS.licensedInsured} | License: ${BUSINESS.licenseNumber}` },
  { label: 'Vehicle types handled', value: 'Sedans, coupes, SUVs, pickup trucks, AWD/4WD, EVs, motorcycles, low-clearance vehicles, commercial vans & box trucks' },
  { label: 'Equipment & fleet (sample)', value: 'Flatbed 10-ton & Wheel-Lift 4-ton | Fleet size: 5 (Sample)' },
  { label: 'Driver training (sample)', value: 'Sample Tow Operator Certification #0000' },
  { label: 'Year started (sample)', value: BUSINESS.yearStarted },
  { label: 'Google Business Profile (sample URL)', value: BUSINESS.googleProfileUrl },
];

export const VIDEO_TRANSCRIPT = [
  {
    time: '0:00',
    text: 'If your car loses power or blows a tire on the highway, your first job is getting clear of moving lanes. Turn on your hazard lights right away and signal toward the right shoulder.',
  },
  {
    time: '0:16',
    text: 'Roll as far outside the white fog line as safely possible, away from curves and blind hill crests. Turn your front wheels slightly away from traffic and set your parking brake.',
  },
  {
    time: '0:32',
    text: 'Do not step into traffic to inspect tires or open the hood. If a guardrail gives you space well off the road, exit carefully on the passenger side. Otherwise, stay buckled inside with your hazards on.',
  },
  {
    time: '0:49',
    text: 'Only place reflective warning triangles behind the vehicle along the shoulder if you have a wide, clear gap in traffic. Never walk into an active lane.',
  },
  {
    time: '1:02',
    text: 'When you call 123-456-7890 or text 123-456-7890, tell dispatch your highway, direction of travel, nearest exit or mile marker, vehicle make and model, and whether it is AWD or electric so we send the right truck.',
  },
  {
    time: '1:18',
    text: 'Wait for a marked truck you requested—never accept a hook-up from an unmarked vehicle that shows up uninvited. Stay safe, and remember your state’s Move Over law protects responders on the shoulder.',
  },
] as const;

export const RECENT_JOB_WRITEUP = {
  title: 'Sample Dispatch Log (Demo Entry)',
  summary:
    '12/18/2026 — Route 00 Exit 0 near Sample City (demo data): Demo passenger sedan loaded onto a 10-ton flatbed carrier and transported safely to 1234 Example Ave repair bay.',
};
