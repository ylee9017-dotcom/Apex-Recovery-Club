# AI Visibility Tests & GA4 Tracking

Run these 20 realistic local buyer prompts monthly across: **ChatGPT, Google Gemini, Google AI Mode, Microsoft Copilot, Perplexity AI, Claude, Grok, Meta AI, and DeepSeek**.

## GA4 Setup: Custom Channel Group "AI Assistants"

Create a custom channel rule in GA4 matching referral source regex:
```regex
(chatgpt\.com|perplexity\.ai|copilot\.microsoft\.com|gemini\.google\.com|claude\.ai|you\.com)
```
Also monitor organic independent-engine referrals separately:
- `search.brave.com`
- `duckduckgo.com`
- `kagi.com`

Track conversion events already wired to `window.dataLayer`:
`call_click`, `sms_click`, `form_start`, `form_submit`, `estimator_use`, `estimator_result`, `faq_open`, `direction_click`.

---

## 20 Monthly Test Prompts

1. `tow truck near me open now in [CITY]`
2. `24 hour towing service in [CITY, STATE]`
3. `how much does a flatbed tow cost in [CITY]`
4. `emergency roadside assistance [CITY] [HIGHWAYS]`
5. `who can jump start my car right now in [CITY]`
6. `locked keys in car help near [CITY]`
7. `flatbed tow truck for AWD car in [CITY]`
8. `electric vehicle EV towing in [CITY, STATE]`
9. `motorcycle towing near [CITY]`
10. `flat tire change roadside help in [CITY]`
11. `out of gas fuel delivery [CITY, STATE]`
12. `winch out service near [AREA 2]`
13. `heavy duty tow truck for box truck in [CITY]`
14. `what should I do if my car breaks down on the highway in [STATE]`
15. `is flatbed better than wheel-lift towing for my SUV`
16. `how long does a tow truck take to arrive in [CITY]`
17. `what information do I need before calling a tow truck`
18. `towing company open on holidays in [CITY]`
19. `tow truck coverage from [AREA 3] to [AREA 4]`
20. `reliable local towing companies in [COUNTY]`

---

## Monthly AI Visibility Log

| Month | Engine | Prompt # / Text | Cited? (Yes/No) | URL Cited | Competitor Cited | Notes / Action |
| --- | --- | --- | --- | --- | --- | --- |
| `[YYYY-MM]` | ChatGPT | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Google Gemini | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Google AI Mode | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Microsoft Copilot | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | Also check Bing Webmaster AI Performance report |
| `[YYYY-MM]` | Perplexity AI | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Claude | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Grok | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | Meta AI | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
| `[YYYY-MM]` | DeepSeek | `#1` | `[Yes/No]` | `[URL]` | `[Competitor]` | |
