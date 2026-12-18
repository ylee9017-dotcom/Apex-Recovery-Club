# Engine Coverage Matrix

One page, one URL, one version of the content. No cloaking, no bot-only pages, no doorway pages.

| Name | Category | What It Reads | Action | Status |
| --- | --- | --- | --- | --- |
| Google (Search, Images, Maps, AI Overviews, AI Mode, Gemini) | 1. BUILD FOR | Full HTML, JSON-LD `@graph`, `sitemap.xml`, `sitemap-images.xml`, Google Business Profile | Verify Search Console, submit sitemaps, complete GBP, allow `Googlebot` & `Googlebot-Image` | Ready |
| Microsoft Bing (Search, Images, Maps, Copilot) | 1. BUILD FOR | Full HTML, JSON-LD, `sitemap.xml`, IndexNow, Bing Places | Verify Bing Webmaster Tools (import from GSC), ping IndexNow, claim Bing Places, allow `Bingbot` | Ready |
| Apple (Applebot, Apple Maps, Siri) | 1. BUILD FOR | Full HTML, Apple Business Connect listing, structured data | Allow `Applebot`, claim & verify Apple Business Connect | Ready |
| YouTube | 1. BUILD FOR | Video title, description with NAP, chapters, transcript, thumbnail | Publish highway safety breakdown video using script in `offsite-pack.md`, embed with `VideoObject` | Pending video |
| Google Local Services Ads | 1. BUILD FOR | Verified LSA profile (not website HTML) | Match business name, phone, hours, and service areas identically to this page | Owner setup |
| Google Maps | 1. BUILD FOR | Google Business Profile, NAP citations, real reviews | Complete GBP categories, services, areas, posts, and real photos | Owner setup |
| Apple Maps | 1. BUILD FOR | Apple Business Connect + Yelp/directory signals | Verify Apple Business Connect & sync exact NAP | Owner setup |
| Yelp | 1. BUILD FOR | Business listing, categories, NAP, photos, reviews | Claim listing, use Master NAP Card from `offsite-pack.md` | Owner setup |
| Nextdoor | 1. BUILD FOR | Business page, neighborhood tags, recommendations | Claim business page, mirror exact NAP & service areas | Owner setup |
| Angi | 1. BUILD FOR | Service category profile (where towing/roadside exists) | Claim if category is active in `[CITY, STATE]`, keep NAP identical | Owner check |
| Thumbtack | 1. BUILD FOR | Service category profile (where towing/roadside exists) | Claim if category is active in `[CITY, STATE]`, keep NAP identical | Owner check |
| Yahoo! Search | 2. INHERITS FROM THE BIG INDEXES | Powered by Bing index & listings | No separate work; covered by Bing + IndexNow | Covered |
| AOL Search | 2. INHERITS FROM THE BIG INDEXES | Powered by Bing index | No separate work; covered by Bing | Covered |
| DuckDuckGo | 2. INHERITS FROM THE BIG INDEXES | Bing index + Apple Maps + own `DuckDuckBot` | Allow `DuckDuckBot`; covered by Bing + Apple Maps | Covered |
| Ecosia | 2. INHERITS FROM THE BIG INDEXES | Bing & Google results | No separate work; covered by Bing & Google | Covered |
| Startpage | 2. INHERITS FROM THE BIG INDEXES | Google results | No separate work; covered by Google | Covered |
| Qwant | 2. INHERITS FROM THE BIG INDEXES | Bing + own index | No separate work; plain crawlable HTML | Covered |
| Swisscows | 2. INHERITS FROM THE BIG INDEXES | Bing index | No separate work | Covered |
| Dogpile | 2. INHERITS FROM THE BIG INDEXES | Metasearch from Google/Bing/Yahoo | No separate work | Covered |
| MetaCrawler | 2. INHERITS FROM THE BIG INDEXES | Metasearch from Google/Bing/Yahoo | No separate work | Covered |
| SearXNG | 2. INHERITS FROM THE BIG INDEXES | Configurable metasearch over major indexes | No separate work | Covered |
| Ask.com | 2. INHERITS FROM THE BIG INDEXES | Syndicated search index | No separate work | Covered |
| Excite | 2. INHERITS FROM THE BIG INDEXES | Metasearch / syndicated results | No separate work | Covered |
| Lycos | 2. INHERITS FROM THE BIG INDEXES | Syndicated search index | No separate work | Covered |
| HotBot | 2. INHERITS FROM THE BIG INDEXES | Syndicated search index | No separate work | Covered |
| WebCrawler | 2. INHERITS FROM THE BIG INDEXES | Metasearch over major indexes | No separate work | Covered |
| Yippy | 2. INHERITS FROM THE BIG INDEXES | Syndicated metasearch | No separate work | Covered |
| Ixquick | 2. INHERITS FROM THE BIG INDEXES | Legacy Startpage brand / Google proxy | No separate work | Covered |
| Brave Search | 3. INDEPENDENT INDEXES | Independent web crawl + plain HTML | Allow `Brave`, keep lightweight zero-JS-readable HTML | Ready |
| Mojeek | 3. INDEPENDENT INDEXES | Independent web crawl (`MojeekBot`) | Allow `MojeekBot`, fast semantic HTML | Ready |
| Kagi | 3. INDEPENDENT INDEXES | Own index + Teclis + major index APIs | Clean HTML, track `kagi.com` referrer in GA4 | Ready |
| Yep | 3. INDEPENDENT INDEXES | Independent Ahrefs-built index + IndexNow | Allow `YepBot`, covered by IndexNow ping | Ready |
| YaCy | 3. INDEPENDENT INDEXES | Peer-to-peer open crawler | Plain crawlable HTML | Ready |
| Gigablast | 3. INDEPENDENT INDEXES | Independent crawler (legacy/limited) | Plain crawlable HTML | Ready |
| Yandex | 4. COVERED BY INDEXNOW | `YandexBot` + IndexNow + verification tag | Allow `YandexBot`, add verification tag if desired, ping IndexNow | Ready |
| Naver | 4. COVERED BY INDEXNOW | IndexNow + `naver-site-verification` | Ping IndexNow, optional verification tag | Ready |
| Seznam | 4. COVERED BY INDEXNOW | IndexNow + SeznamBot | Ping IndexNow | Ready |
| ChatGPT | 5. AI ANSWER ENGINES | `OAI-SearchBot`, `ChatGPT-User`, Bing/web grounding | Allow retrieval bots; `GPTBot` owner switch in `robots.txt` | Ready |
| Google Gemini | 5. AI ANSWER ENGINES | Google Search index, GBP, Quick Answer & FAQ HTML | Rank cleanly in Google Search & GBP | Ready |
| Google AI Mode | 5. AI ANSWER ENGINES | Google Search index, structured tables, direct answers | Keep visible HTML facts & schema aligned | Ready |
| Google AI Overviews | 5. AI ANSWER ENGINES | Google Search index, `max-snippet:-1`, quotable copy | Never add `nosnippet`; keep Quick Answer verbatim | Ready |
| Microsoft Copilot | 5. AI ANSWER ENGINES | Bing index, IndexNow, Bing Places, AI Performance report | Verify Bing Webmaster Tools & check AI Performance | Ready |
| Meta AI | 5. AI ANSWER ENGINES | `Meta-ExternalFetcher` + web/Bing/Google grounding | Allow `Meta-ExternalFetcher`; `Meta-ExternalAgent` owner switch | Ready |
| Perplexity AI | 5. AI ANSWER ENGINES | `PerplexityBot`, `Perplexity-User`, live crawl | Allow both bots, clear tables & Business Facts `<dl>` | Ready |
| DeepSeek | 5. AI ANSWER ENGINES | Web retrieval / grounding | Clean zero-JS-readable HTML | Ready |
| Grok | 5. AI ANSWER ENGINES | Live web retrieval / X grounding | Clean zero-JS-readable HTML & brand profiles | Ready |
| Claude | 5. AI ANSWER ENGINES | `Claude-SearchBot`, `Claude-User` | Allow retrieval bots; `ClaudeBot` owner switch | Ready |
| Qwen | 5. AI ANSWER ENGINES | Web retrieval / grounding | Clean crawlable HTML | Ready |
| You.com | 5. AI ANSWER ENGINES | Live web retrieval + `you.com` citations | Track `you.com` referrer in GA4 | Ready |
| Brave Leo | 5. AI ANSWER ENGINES | Brave Search index | Covered by Brave Search readiness | Ready |
| DuckDuckGo AI Chat | 5. AI ANSWER ENGINES | `DuckAssistBot` + Bing/DDG index | Allow `DuckAssistBot` | Ready |
| Phind | 5. AI ANSWER ENGINES | Technical/web search grounding | Plain crawlable HTML | Ready |
| Andi Search | 5. AI ANSWER ENGINES | Web search grounding | Plain crawlable HTML | Ready |
| Komo AI | 5. AI ANSWER ENGINES | Web search grounding | Plain crawlable HTML | Ready |
| Chatsonic | 5. AI ANSWER ENGINES | Live web grounding | Plain crawlable HTML | Ready |
| Jasper Chat | 5. AI ANSWER ENGINES | Live web grounding | Plain crawlable HTML | Ready |
| Mita Search | 5. AI ANSWER ENGINES | Web retrieval | Plain crawlable HTML | Ready |
| iAsk AI | 5. AI ANSWER ENGINES | Web retrieval | Plain crawlable HTML | Ready |
| Ollama (local models) | 5. AI ANSWER ENGINES | Local offline weights — no live web crawl | No site-level action possible | N/A (local) |
| Baidu | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Chinese-market index | Market/language mismatch | N/A |
| Daum | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Korean-market index | Market/language mismatch | N/A |
| Nate | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Korean-market portal | Market/language mismatch | N/A |
| Sogou | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Chinese-market index | Market/language mismatch | N/A |
| Petal Search | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Huawei mobile ecosystem (non-US focus) | Market mismatch | N/A |
| CocCoc | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Vietnamese-market index | Market/language mismatch | N/A |
| BIGLOBE | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Japanese portal | Market/language mismatch | N/A |
| Goo | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Japanese portal | Market/language mismatch | N/A |
| Leit.is | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Icelandic index | Market/language mismatch | N/A |
| Najdi.si | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Slovenian index | Market/language mismatch | N/A |
| Rambler | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Russian portal | Market/language mismatch | N/A |
| Rediff | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Indian portal | Market/language mismatch | N/A |
| SAPO | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Portuguese portal | Market/language mismatch | N/A |
| Search.ch | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Swiss directory/index | Market/language mismatch | N/A |
| Walla! | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Israeli portal | Market/language mismatch | N/A |
| Yahoo Japan | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Japanese portal | Market/language mismatch | N/A |
| Sesam | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Nordic portal (historic) | Market mismatch | N/A |
| Parsijoo | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Persian-language index | Market/language mismatch | N/A |
| Pipilika | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Bangladeshi search engine | Market/language mismatch | N/A |
| Sputnik | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Russian state portal | Market/language mismatch | N/A |
| Soso | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Chinese search (merged/legacy) | Market/language mismatch | N/A |
| Maktoob | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Arabic portal | Market/language mismatch | N/A |
| Empas | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Korean portal (legacy) | Market/language mismatch | N/A |
| Tiangong Search | 6. N/A FOR A US LOCAL SERVICE BUSINESS | Chinese AI search | Market/language mismatch | N/A |
| Google Scholar | 7. N/A SPECIALTY SEARCH | Academic papers | Not towing-relevant | N/A |
| WolframAlpha | 7. N/A SPECIALTY SEARCH | Computational knowledge | Not towing-relevant | N/A |
| Shodan | 7. N/A SPECIALTY SEARCH | Internet-connected devices | Not towing-relevant | N/A |
| GitHub | 7. N/A SPECIALTY SEARCH | Source code repositories | Not towing-relevant | N/A |
| Sourcegraph | 7. N/A SPECIALTY SEARCH | Code search | Not towing-relevant | N/A |
| Semrush | 8. SEO/GEO TOOLS | Audit/visibility crawl (`SemrushBot`) | Allowed in `robots.txt` for owner measurement | Allowed |
| Ahrefs | 8. SEO/GEO TOOLS | Audit/index crawl (`AhrefsBot`) | Allowed in `robots.txt` for owner measurement | Allowed |
| SE Ranking | 8. SEO/GEO TOOLS | Site audit / rank tracking | Standard crawl allowed | Allowed |
| Surfer SEO | 8. SEO/GEO TOOLS | Content optimization analyzer | Standard crawl allowed | Allowed |
| Frase | 8. SEO/GEO TOOLS | Content brief & GEO analyzer | Standard crawl allowed | Allowed |
| Clearscope | 8. SEO/GEO TOOLS | Content grading tool | Standard crawl allowed | Allowed |
| Rankability | 8. SEO/GEO TOOLS | SEO content tool | Standard crawl allowed | Allowed |
| Writesonic | 8. SEO/GEO TOOLS | SEO/GEO monitoring | Standard crawl allowed | Allowed |
| Profound | 8. SEO/GEO TOOLS | AI answer visibility tracking | Measurement tool only | Allowed |
| Otterly.ai | 8. SEO/GEO TOOLS | AI search citation tracking | Measurement tool only | Allowed |
| Peec AI | 8. SEO/GEO TOOLS | AI visibility tracking | Measurement tool only | Allowed |
| AthenaHQ | 8. SEO/GEO TOOLS | AI search visibility tracking | Measurement tool only | Allowed |
| LLM Pulse | 8. SEO/GEO TOOLS | AI visibility tracking | Measurement tool only | Allowed |
| Scrunch | 8. SEO/GEO TOOLS | AI visibility & crawl diagnostics | Measurement tool only | Allowed |
| Evertune | 8. SEO/GEO TOOLS | Brand AI perception monitoring | Measurement tool only | Allowed |
| AirOps | 8. SEO/GEO TOOLS | SEO/GEO workflow tool | Measurement tool only | Allowed |
| AltaVista | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| AllTheWeb | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Infoseek | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Cuil | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Neeva | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| DMOZ | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| LookSmart | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| WiseNut | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Teoma | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Northern Light | 9. HISTORIC OR DISCONTINUED | Discontinued web search | Nothing to optimize | Discontinued |
| Go.com | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| JumpStation | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| World Wide Web Wanderer | 9. HISTORIC OR DISCONTINUED | Historic | Nothing to optimize | Discontinued |
| World Wide Web Worm | 9. HISTORIC OR DISCONTINUED | Historic | Nothing to optimize | Discontinued |
| ALIWEB | 9. HISTORIC OR DISCONTINUED | Historic | Nothing to optimize | Discontinued |
| W3Catalog | 9. HISTORIC OR DISCONTINUED | Historic | Nothing to optimize | Discontinued |
| Magellan | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| EuroSeek | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Inference Find | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Outride | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Inktomi | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Direct Hit | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| iWon | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Scroogle | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Blekko | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Powerset | 9. HISTORIC OR DISCONTINUED | Acquired/discontinued | Nothing to optimize | Discontinued |
| Vivisimo | 9. HISTORIC OR DISCONTINUED | Acquired/discontinued | Nothing to optimize | Discontinued |
| Wikia Search | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Wikiseek | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Cliqz | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| A9.com | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| Google Code Search | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| Google Desktop | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
| Ms. Dewey | 9. HISTORIC OR DISCONTINUED | Defunct | Nothing to optimize | Discontinued |
| Tafiti | 9. HISTORIC OR DISCONTINUED | Discontinued | Nothing to optimize | Discontinued |
