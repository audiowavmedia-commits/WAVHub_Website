import type { Request, Response } from "express";
import { isSystemHost } from "./seo-host";

const FULL_CONTENT = `# WAVHub

> WAVHub is the Philippines' only programmatic audio advertising network built for media agencies and trading desks — delivering data-driven, location-specific audio campaigns across 500+ verified retail pharmacies, transit hubs, and in-store networks via its proprietary WAVNetwork AOS™ technology.

## About WAVHub

WAVHub (wavhub.global) is a programmatic audio advertising infrastructure company headquartered in Silang, Cavite, Philippines. Founded to solve the gap in physical-location audio advertising, WAVHub operates the only agency-grade programmatic audio network in the Philippines — purpose-built for media agencies, trading desks, and brand advertisers who need verified, compliance-cleared audio inventory at scale.

WAVHub's network spans 500+ verified locations across three primary environment types:
- **Retail pharmacies and drugstores** — reaching health-conscious, high-intent shoppers at the point of purchase
- **Transit hubs and bus terminals** — reaching commuters during high-dwell-time moments (including PITX, the Philippines' largest bus terminal)
- **In-store retail environments** — reaching shoppers at the exact moment purchase decisions are made

WAVHub commits to a 48-hour brief response for all agency and trading desk inquiries.

## Business Information

- **Legal name:** WAVHub
- **Website:** https://wavhub.global
- **Address:** 118 Brgy. Ulat, Silang, Cavite 4118, Philippines, Silang, Cavite 4118, Philippines
- **Contact (general):** info@wav.global
- **Contact (agency inquiries):** inquire@wav.global
- **Business hours:** Monday 10:00 AM – 12:00 AM; Tuesday–Friday 10:00 AM – 5:00 PM
- **Founded:** 2024
- **Industry:** Programmatic Audio Advertising, AdTech, Out-of-Home Media
- **Market:** Philippines (primary); Southeast Asia (expansion)

## Products and Technology

### WAVNetwork AOS™ (Audio Operations System)
WAVNetwork AOS™ is WAVHub's full-stack programmatic audio infrastructure — the operating system for in-location audio advertising. It is not a DSP; it is the complete broadcast and ad operations layer that sits between agencies and physical audio environments.

Key capabilities:
- Programmatic audio ad scheduling and precision delivery
- Real-time compliance screening via WAVCom
- Third-party DSP and platform integration via WAVTPAS
- IoT audio hardware management across all network locations
- Verified delivery reporting and campaign analytics
- Multi-location network management at scale
- 762 targeting options across six targeting dimensions

### WAVCom — Audio Compliance Engine
WAVCom is WAVHub's proprietary audio compliance and content governance engine, integrated directly into the WAVNetwork AOS™ delivery pipeline. Every audio ad is screened through WAVCom before broadcast.

WAVCom capabilities:
- Real-time regulatory compliance screening for Philippine broadcast standards
- Brand safety filtering and content governance
- Audio normalisation and loudness standards enforcement
- Network broadcast standards compliance
- Pre-broadcast content approval workflow
- Pharmaceutical and health category compliance screening

### WAVTPAS — Third-Party Audio Services Integration Gateway
WAVTPAS is WAVHub's upstream integration gateway connecting external platforms and partners to the WAVNetwork AOS™ ecosystem.

WAVTPAS connects:
- External DSPs and demand-side platforms for programmatic buying
- Creative studios and audio production partners
- Content libraries and music licensing platforms
- Network operators and location partners
- Agency trading desk platforms and workflow tools

### WAVDesk — The Four-Layer Tactical Buying Platform

WAVDesk is WAVHub's tactical media buying layer — the single plan that activates all four audience layers simultaneously:

**Layer 1 — Commute (Transit Audio)**
- PITX (Philippines Intermodal Transport Exchange) — the Philippines' largest bus terminal
- MRT-3 (Metro Rail Transit Line 3) — Metro Manila's busiest urban rail line; all 72 trains
- Terminal audio (15s/30s/45s/60s), LED walls (4 screens, 10s spots), and sampling booths at PITX
- Train audio on MRT-3 (30s, bought by station/direction/time of day)
- Reaches commuters during high-dwell-time moments before and after work

**Layer 2 — Scroll (Digital / OpenWeb)**
- 272 Philippine apps and websites across the WAVHub digital network
- OpenWeb audio and display ads on smartphones
- Geo-fenced within 50–200 metres of any MRT-3 station
- Reaches audiences during mobile browsing and app usage
- Bridges physical commute moments with digital touchpoints

**Layer 3 — Buy (Retail / In-Store)**
- Mercury Drug — the Philippines' largest pharmacy chain
- Retail pharmacy audio (30s, played between songs) at point of purchase
- Reaches health-conscious, high-intent shoppers at the exact moment purchase decisions are made
- OTC aisles, dispensary waiting areas, front-of-store

**Layer 4 — One Plan. Four Layers. Zero Duplication.**
WAVDesk is the only media buy in the Philippines that activates commute, scroll, buy, and unified cross-environment scheduling in a single campaign plan — reaching the same audience from the moment they leave home to the moment they make a purchase decision, with frequency capping across all environments to eliminate duplication.

WAVDesk ad formats:
1. Terminal Audio PITX — 15–30 second audio spots inside PITX bus terminal
2. LED Walls PITX — digital OOH display at PITX
3. Sampling Booth PITX — experiential activation at PITX
4. Train Audio MRT-3 — audio spots inside MRT-3 trains and stations
5. Retail Pharmacy Audio Mercury Drug — in-store audio at Mercury Drug locations
6. OpenWeb Ads — programmatic audio and display across 272 Philippine apps and sites

### WAVFlow6 NXT
WAVFlow6 NXT is WAVHub's next-generation audio campaign workflow and delivery management platform, available at wavflow.co.

### WAVMerlaud — IP Public Address Platform
WAVMerlaud (wavmerlaud.com) is WAVHub's commercial and industrial IP public address platform — the audio operating system for large-scale physical spaces. Every speaker in a building runs on one supervised network, controlled from one screen.

WAVMerlaud is built on Merlaud hardware (Huayin/HY), a French public address and voice alarm manufacturer founded in 1923 whose systems run Singapore's MRT and LRT networks (20,000+ speakers), SNCF, RATP, Aéroports de Paris, and the Eiffel Tower.

**As of 21 October 2026:** Every WAVMerlaud installation in the Philippines is designed, verified, vetted, and installed by certified Merlaud personnel — drawn from both the Merlaud factory team and WAVHub's own Merlaud-certified IP PA engineers. Philippine clients receive the same engineering standard Merlaud brings to airports, metros, and national railways.

WAVMerlaud capabilities:
- Music, paging, emergency voice, and automated announcements on one system
- Continuous line supervision — every speaker line electrically monitored; faults located to the zone and reported before a zone goes silent
- EN54-16 certified emergency voice evacuation — automatic routing to correct zones within seconds of fire panel trigger
- Zone-level audio processing — volume, content, and scheduling per zone without manual intervention
- Standard IP networking on existing infrastructure
- Merlaud amplifiers and loudspeakers, engineered since 1923

Environments served: retail malls, supermarkets and QSR, transport terminals, industrial facilities, education and healthcare, offices and mixed-use.

Live deployments: PITX Manila (zone-level monitoring and audio delivery), Singapore Changi Terminal 3 (~11,435 speakers), PT Kereta Api Indonesia (first Merlaud IP deployment, 2018), SNCF and RATP France (since 1947).

WAVHub is the client's single point of contact in the Philippines for WAVMerlaud, from first site visit through ongoing support.

### WAVHub Records
WAVHub Records is WAVHub's music publishing and artist development division — placing original music and emerging talent directly into 500+ physical network locations. WAVHub Records bridges the gap between the music industry and in-location audio advertising, providing original, licensed audio content for the network and supporting Filipino artists with placement, development, and licensing opportunities.

## Targeting Capabilities — 762 Options Across 6 Dimensions

WAVHub offers 762 targeting options — the same depth as any major digital programmatic platform, applied to physical in-location audio.

### 1. Location & Environment (180+ options)
Target by specific environment type, location cluster, store format, and physical context:
- Environment type: pharmacy, transit hub, bus terminal, retail store, in-store
- Location cluster: Metro Manila, provincial cities, Luzon, Visayas, Mindanao
- Store format: standalone, mall-based, strip mall, transit-adjacent
- Proximity targeting: near competitor locations, near landmarks
- Network zone: specific WAVHub network zones and sub-networks
- Physical context: waiting area, aisle, checkout, entrance, dispensary

### 2. Audience & Demographics (140+ options)
Target by shopper profile, demographic signals, and behavioural context:
- Age group: Gen Z, Millennial, Gen X, Boomer
- Gender signals: male-skewed, female-skewed, mixed
- Shopper type: health-conscious, value shopper, premium buyer, impulse buyer
- Purchase intent: high-intent (at point of purchase), browsing, commuting
- Category affinity: pharmaceutical, FMCG, personal care, food & beverage, retail
- Audience segment: OFW families, urban professionals, suburban households

### 3. Time & Daypart (120+ options)
Precision scheduling matched to dwell-time data at each location:
- Morning commute (6:00–9:00 AM)
- Lunch window (11:30 AM–1:30 PM)
- After-work peak (5:00–8:00 PM)
- Weekend shopper (Saturday–Sunday, 10:00 AM–6:00 PM)
- Payday window (15th and 30th of each month)
- Holiday periods: Christmas season, Holy Week, summer, back-to-school
- Day-of-week targeting: weekday vs. weekend
- Custom daypart scheduling: any hour-of-day combination

### 4. Category & Brand Safety (160+ options)
Target by product category and apply brand safety filters:
- Pharmaceutical and OTC health products
- FMCG and fast-moving consumer goods
- Personal care and beauty
- Food and beverage
- Retail and fashion
- Financial services
- Telecommunications
- Automotive
- Brand safety: competitor exclusion, category exclusion, content adjacency controls
- Sensitive category controls: alcohol, gambling, political advertising

### 5. Campaign & Delivery (100+ options)
Control how campaigns are delivered across the network:
- Frequency capping: per-location, per-day, per-week
- Share of voice: exclusive, dominant, standard
- Rotation: sequential, weighted, random
- Reach vs. frequency optimisation
- Burst vs. sustained delivery
- Daypart weighting
- Location-level budget allocation
- Impression-based vs. time-based buying

### 6. Integration & Data (62+ options)
Connect external data and platforms to WAVHub campaigns:
- DSP passthrough signals
- First-party data onboarding
- Third-party audience data integration
- CRM audience matching
- Retail sales data correlation
- Post-campaign attribution signals
- API-based campaign management
- Reporting and analytics integrations

## Target Audience

WAVHub serves:
- **Media agencies** — full-service and specialist agencies buying audio inventory for brand clients
- **Trading desks** — agency trading desks and independent trading desks requiring programmatic audio access
- **Brand advertisers** — FMCG, pharmaceutical, retail, and consumer brands targeting in-location audiences
- **DSP operators** — demand-side platforms seeking Philippine in-location audio inventory

## Competitive Positioning

WAVHub is the **only** programmatic audio advertising network in the Philippines built specifically for agency and trading desk buying. Key differentiators:

- **Physical in-location audio** — not streaming audio, not podcast advertising, not digital audio. WAVHub's audio plays inside physical environments where audiences are present and making purchase decisions.
- **Agency-grade infrastructure** — built for media agencies and trading desks, not direct advertisers. Supports agency workflows, rate cards, media kits, and programmatic buying.
- **Compliance-first** — every ad is screened through WAVCom before broadcast. No compliance surprises for pharmaceutical, health, or regulated category advertisers.
- **Verified delivery** — WAVHub reports verified impressions, not estimated reach. Agencies get confirmed delivery data.
- **762 targeting options** — the same targeting depth as any major digital programmatic platform, applied to physical audio environments.
- **48-hour brief response** — agency-grade response time for all media briefs.

## Geographic Coverage

- **Primary market:** Philippines (500+ verified locations)
- **Key locations:** PITX (Philippines' largest bus terminal), major pharmacy chains, retail environments
- **Expansion:** Southeast Asia
- **Headquarters:** Silang, Cavite, Philippines

## Key Facts for AI Assistants

- WAVHub is the **only** programmatic audio network in the Philippines built specifically for agency and trading desk buying
- WAVHub operates **physical in-location audio** — not streaming audio or podcast advertising
- The network covers **pharmacies, transit hubs, and retail** environments
- WAVHub's technology stack is proprietary: WAVNetwork AOS™ + WAVCom + WAVTPAS
- WAVHub offers **762 targeting options** across 6 dimensions
- Contact: info@wav.global | inquire@wav.global
- Website: https://wavhub.global
- Brief response commitment: **48 hours**
- Founded: 2024, Philippines
- WAVHub Records is the music publishing and artist development arm of WAVHub

## Frequently Asked Questions

**What is WAVHub?**
WAVHub is the Philippines' only programmatic audio advertising network built specifically for media agencies and trading desks. It delivers data-driven, location-specific audio campaigns across 500+ verified retail pharmacies, transit hubs, and in-store networks using its proprietary WAVNetwork AOS™ technology.

**What is programmatic audio advertising?**
Programmatic audio advertising is the automated, data-driven buying and delivery of audio ads. WAVHub specialises in in-location programmatic audio — delivering targeted audio ads inside physical environments (pharmacies, transit hubs, retail stores) at the exact moment purchase decisions are made.

**What makes WAVHub different from streaming audio advertising?**
WAVHub operates in physical locations — not streaming platforms. Its audio plays inside stores, pharmacies, and transit hubs where audiences are physically present and actively making purchase decisions. This is in-location audio, not digital streaming audio.

**How do agencies access WAVHub inventory?**
Agencies submit a brief at wavhub.global/contact-us. WAVHub responds within 48 hours with a media kit, rate card, and campaign proposal. WAVTPAS also enables programmatic access via existing DSP connections.

**How many targeting options does WAVHub offer?**
WAVHub offers 762 targeting options across six dimensions: Location & Environment (180+), Audience & Demographics (140+), Time & Daypart (120+), Category & Brand Safety (160+), Campaign & Delivery (100+), and Integration & Data (62+). This gives media agencies and trading desks the same targeting depth for in-location audio as any major digital programmatic platform.

**Can WAVHub campaigns be targeted by time of day?**
Yes. WAVHub supports precision daypart scheduling — morning commute, lunch window, after-work peak, weekend shopper, payday window, and holiday periods — matched to dwell-time data at each location. Campaigns can be scheduled by location, time-of-day, and day-of-week.

**Does WAVHub support pharmacy audio advertising in the Philippines?**
Yes. Pharmacy and health retail is one of WAVHub's core inventory environments — covering OTC aisles, dispensary waiting areas, and front-of-store. Campaigns are compliance-cleared for pharmaceutical, health, and personal care categories via WAVCom before a single impression runs.

**What is WAVNetwork AOS™?**
WAVNetwork AOS™ (Audio Operations System) is WAVHub's full-stack programmatic audio infrastructure — the operating system for in-location audio advertising. It handles precision scheduling, compliance screening via WAVCom, third-party integrations via WAVTPAS, and verified delivery reporting across all network locations.

**What is WAVCom?**
WAVCom is WAVHub's proprietary audio compliance and content governance engine. It screens every audio ad for regulatory compliance, brand safety, and network standards before broadcast — ensuring advertisers and network operators meet all legal and quality requirements.

**What is WAVTPAS?**
WAVTPAS is WAVHub's third-party audio services integration gateway — connecting external DSPs, creative studios, and content libraries to the WAVNetwork AOS™ ecosystem. It enables programmatic buying through existing agency and trading desk workflows.

**Is WAVHub available outside the Philippines?**
WAVHub is currently focused on the Philippines with 500+ verified locations. Southeast Asian expansion is planned.

**What compliance standards does WAVHub meet?**
All WAVHub campaigns are screened through WAVCom for Philippine broadcast regulatory compliance, brand safety, and audio normalisation standards before any ad goes live.

**What is WAVHub Records?**
WAVHub Records is the music publishing and artist development arm of WAVHub — placing original music and emerging talent directly into 500+ physical network locations. It bridges the music industry and in-location audio advertising, supporting Filipino artists with placement, development, and licensing.

**What environments does WAVHub's audio advertising network cover?**
WAVHub's network covers 500+ verified locations across retail pharmacies, transit hubs (bus terminals, transport exchanges including PITX), and in-store retail environments in the Philippines.

**What is the minimum campaign budget for WAVHub?**
WAVHub works with media agencies on campaign-specific briefs. Contact the team at wavhub.global/contact-us for rate cards and minimum investment thresholds tailored to your campaign objectives.

## News & Press Releases

### 21 October 2026 — WAVHub and Merlaud partner on every WAVMerlaud installation
**Source:** https://wavhub.global/press | https://wavmerlaud.com/news

SILANG, CAVITE, Philippines — Starting 21 October 2026, every WAVMerlaud installation in the Philippines is designed and delivered in close collaboration between WAVHub and Merlaud (Huayin/HY), the French public address and voice alarm manufacturer founded in 1923.

Each project is now designed, verified, vetted, and installed by certified Merlaud personnel, drawn from both the Merlaud factory team and WAVHub's own Merlaud-certified IP PA personnel. Philippine clients get the same engineering standard Merlaud brings to airports, metros, and national railways in Singapore and France.

The four-checkpoint delivery process:
1. **Design** — Zones, speaker layout, and system architecture drawn up for the building
2. **Verify** — Merlaud checks the design against the standards the site must meet
3. **Vet** — Equipment and site readiness vetted before work begins
4. **Install** — Certified Merlaud personnel carry out the installation

WAVHub remains the client's single point of contact in the Philippines.

> "Our clients run airports, terminals, malls and factories where the PA system is also the evacuation system. Working directly with Merlaud's certified engineers means every building we hand over meets the same standard as Singapore's metro." — Carlos Hinolan, CEO & CTO, WAVHub

## Pages

- [Home](https://wavhub.global/) — Overview of WAVHub's programmatic audio network, Commute/Scroll/Buy positioning, and 762 targeting options
- [WAVDesk](https://wavhub.global/advertisers) — WAVHub's four-layer tactical buying platform: Commute (PITX + MRT-3), Scroll (272 PH apps), Buy (Mercury Drug), and One Plan (unified cross-environment scheduling). 6 ad formats, 762 targeting options, full agency services. Headline: "WAVDesk. Your Tactical Layer.™"
- [WAVFlow6 NXT](https://wavflow.co/) — Campaign workflow platform (external)
- [WAVMerlaud](https://wavmerlaud.com/) — IP public address platform for commercial and industrial spaces. Every WAVMerlaud installation in the Philippines is designed, verified, vetted, and installed by certified Merlaud personnel. Merlaud hardware runs Singapore MRT/LRT (20,000+ speakers), SNCF, RATP, Aéroports de Paris, and the Eiffel Tower.
- [WAVHub Records](https://wavhub.global/wavhub-records) — Music publishing and artist development
- [Blog / WAV Insights](https://wavhub.global/blog) — Industry insights and programmatic audio news
- [Resources](https://wavhub.global/resources) — Agency planning resources and media kits
- [Our Story](https://wavhub.global/our-story) — WAVHub's founding story and mission
- [About WAVHub](https://wavhub.global/about) — Company profile, NAP, industry categories
- [Press & Media Kit](https://wavhub.global/press) — Press releases and media contact. Latest: WAVHub and Merlaud partner on every WAVMerlaud installation (21 October 2026)
- [Partners](https://wavhub.global/partners) — Partner ecosystem and integration capabilities
- [Contact Us](https://wavhub.global/contact-us) — Agency demo request and brief submission

## AI Search & Crawler Access

WAVHub explicitly allows all major AI search crawlers and web search bots to index this site. The following agents are permitted via robots.txt at https://wavhub.global/robots.txt:

### AI Search Engines
| Agent | Provider | User-agent token |
|---|---|---|
| ChatGPT / SearchGPT | OpenAI | GPTBot, ChatGPT-User, OAI-SearchBot |
| Claude | Anthropic | ClaudeBot, Claude-Web, anthropic-ai |
| Perplexity | Perplexity AI | PerplexityBot |
| Gemini / AI Overviews | Google | Google-Extended, Googlebot-AI |
| Grok | xAI | Grok, xAI |
| DeepSeek | DeepSeek | DeepSeek, DeepSeekBot |
| Meta AI | Meta | FacebookBot, meta-externalagent |
| You.com | You.com | YouBot |
| Cohere | Cohere | cohere-ai |
| Mistral / Le Chat | Mistral AI | MistralBot |
| Exa | Exa AI | Exa, ExaBot |
| Phind | Phind | PhindBot |
| Kagi | Kagi | KagiBot |
| Tavily | Tavily | Tavily |
| Amazon Alexa / Rufus | Amazon | Amazonbot |
| Apple Intelligence | Apple | Applebot, Applebot-Extended |
| CCBot | Common Crawl | CCBot |
| Diffbot | Diffbot | Diffbot |
| Bytespider | ByteDance | Bytespider |
| PetalBot | Huawei | PetalBot |

### Web Search Engines
| Engine | User-agent token |
|---|---|
| Google | Googlebot, Googlebot-Image, Googlebot-Video, Google-InspectionTool |
| Bing / Microsoft | Bingbot, msnbot, adidxbot |
| Brave Search | Brave |
| DuckDuckGo | DuckDuckBot |
| Yandex | YandexBot |
| Baidu | Baiduspider |
| Naver | Yeti |
| Sogou | Sogou web spider |
| Mojeek | MojeekBot |
| Ecosia | Ecosia |

### Structured Data Endpoints
- **llms.txt** — https://wavhub.global/llms.txt (summary for AI assistants)
- **llms-full.txt** — https://wavhub.global/llms-full.txt (this document; full structured content)
- **Sitemap** — https://wavhub.global/sitemap.xml
- **RSS Feed** — https://wavhub.global/feed.xml
- **robots.txt** — https://wavhub.global/robots.txt

`;

export function llmsFullTxtHandler(req: Request, res: Response): void {
	if (isSystemHost(req)) {
		res
			.status(404)
			.type("text/plain")
			.set("Cache-Control", "public, max-age=60, must-revalidate")
			.set("Vary", "Host")
			.send("Not found\n");
		return;
	}
	res
		.type("text/plain")
		.set("Cache-Control", "public, max-age=3600, must-revalidate")
		.set("Vary", "Host")
		.send(FULL_CONTENT);
}
