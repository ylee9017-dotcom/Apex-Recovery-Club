# Images Manifest

Visual direction: bright, high-key natural overcast daylight photography, cool slate tones with subtle cobalt blue (`#2A4BFF`) accents, tidy compositions, shallow depth of field. **No text, no logos, no license plates, no watermarks.** Real company photos always come first—never caption AI/stock imagery as "our truck" or "our team."

| Filename | Slot | Dimensions & Budget | Real Photo vs AI-OK | Status | Alt Text (70–125 chars) |
| --- | --- | --- | --- | --- | --- |
| `og_roadside_towing_1797625542563.jpg` | Open Graph / Social Share Card | `1200×630` (< 300 KB) | AI-OK (replace with real branded fleet shot when available) | Generated in `/src/assets/images/` | Clean flatbed tow truck moving along a wide city boulevard under bright overcast daylight with cool slate and cobalt tones |
| `service_flatbed_loading_1797625543900.jpg` | Flatbed Towing Showcase | `1200×900` / 4:3 (< 100 KB WebP) | AI-OK for generic illustration; real truck preferred | Generated in `/src/assets/images/` | Silver sedan secured with blue straps on a clean aluminum flatbed tow truck parked beside a wide urban avenue |
| `service_jump_start_1797625544005.jpg` | Jump Start & Battery Card | `1200×900` / 4:3 (< 100 KB WebP) | AI-OK | Generated in `/src/assets/images/` | Coiled heavy-duty jumper cables placed beside the open hood of a dark gray SUV parked safely along a quiet street |
| `service_tire_change_1797625544405.jpg` | Flat Tire Change Card | `1200×900` / 4:3 (< 100 KB WebP) | AI-OK | Generated in `/src/assets/images/` | Blue hydraulic floor jack and organized roadside tool case next to a silver sedan tire on a wide paved shoulder |
| `service_motorcycle_tow_1797625543878.jpg` | Motorcycle Towing Showcase | `1200×900` / 4:3 (< 100 KB WebP) | AI-OK for generic illustration; real tie-down shot preferred | Generated in `/src/assets/images/` | Dark gray street motorcycle strapped upright in a front wheel chock on a metal flatbed platform with blue tie-downs |
| `survival_highway_shoulder_1797625544865.jpg` | Highway Safety Guide / Video Thumb | `1200×900` / 4:3 (< 100 KB WebP) | AI-OK | Generated in `/src/assets/images/` | Blue passenger sedan parked completely behind the white line on a paved highway shoulder with orange warning triangles nearby |
| `crew-driver-portrait.webp` | Crew Section Portrait | `600×600` / 1:1 (< 50 KB WebP) | **Real company photo only** (never AI) | Placeholder box rendered | `[DRIVER FIRST NAME], tow truck operator for [BUSINESS NAME] standing beside a service truck in daylight` |
| `roadside-lockout-fuel.webp` | Optional Lockout / Fuel Slot | `800×600` / 4:3 (< 100 KB WebP) | Real photo preferred; AI-OK for generic scene | Not placed yet (swap in when ready) | Organized roadside assistance kit with safety vest and non-destructive entry tools beside a locked passenger sedan door |

> **Note:** The hero map is a stylized **inline SVG** (under 12 KB), keeping LCP strictly text/SVG with zero photo download delay.

## AI Prompts Used / Recommended Per Slot

1. **`og_roadside_towing` (1200×630)**:
   > Modern clean flatbed tow truck driving smoothly along a wide urban boulevard, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 16:9, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

2. **`service_flatbed_loading` (1200×800 / 4:3)**:
   > Silver modern sedan neatly loaded onto a clean aluminum flatbed tow truck parked safely on a wide city avenue, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

3. **`service_jump_start` (1200×800 / 4:3)**:
   > Close-up commercial photograph of clean jumper cables neatly laid beside the open engine bay of a modern dark gray SUV parked on a calm suburban street, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

4. **`service_tire_change` (1200×800 / 4:3)**:
   > Clean automotive roadside service equipment and a sturdy floor jack positioned beside the front wheel of a silver sedan on a wide paved shoulder, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

5. **`service_motorcycle_tow` (1200×800 / 4:3)**:
   > Modern street motorcycle securely strapped upright with cobalt blue tie-down straps onto a clean metal flatbed carrier platform, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

6. **`survival_highway_shoulder` (1200×800 / 4:3)**:
   > Modern passenger sedan parked completely outside the white line on a wide clean highway shoulder with orange reflective warning triangles set neatly behind it in the distance, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

7. **`crew-driver-portrait.webp` (600×600)**:
   > **Real photo only.** Take a well-lit outdoor overcast daylight portrait of each licensed operator in uniform in front of your clean tow truck. Compress to WebP under 50 KB.

8. **`roadside-lockout-fuel.webp` (800×600 / 4:3)**:
   > Clean roadside assistance tools and high-visibility vest arranged neatly beside a modern sedan parked off the roadway, bright natural daylight, clean modern commercial photography, cool tones with subtle cobalt blue accents, ultra realistic, 4:3, no text, no logos, no license plates, no watermark, correct vehicle proportions. Avoid: distorted wheels, extra limbs, gibberish text.

## Conversion Checklist Before Launch
- Convert generated JPG assets to **WebP** with JPG fallback (`<picture>` or CDN auto-format) to stay under the 100 KB / 50 KB size budgets.
- Replace AI illustration photos with **real local truck, crew, and roadside job photos** as soon as available (blur all customer license plates and faces).
- Add `loading="lazy" decoding="async"` on all below-the-fold images (already wired in components).
