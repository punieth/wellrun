# Creative Before/After Storytelling Strategy — Wellrun (`aftershop-website`)

Synthesized from web research on interactive Before/After web craft, narrative landing page pacing, and Indian local-SMB trust patterns.

## 1. Core Narrative Thesis
Instead of stacking six disconnected SaaS sections, treat the page as **one visceral Before → After contrast anchored in an ordinary busy Tuesday**—skipping abstract "AI transformation" future-vision pitches (which April Dunford's *Sales Pitch* notes trigger "no decision" among busy buyers; see [Will Patrick notes](https://www.willpatrick.co.uk/notes/sales-pitch-april-dunford/)).

## 2. Web Craft Benchmarks & Mechanics
- **[Linear](https://linear.app/) ([Moda Teardown](https://moda.app/blog/saas-landing-page)):** Carries one realistic item across the entire scroll (*Situation → Action → Change → Evidence*) instead of shallow feature grids.
- **[Sunsama](https://www.sunsama.com/) & [Dia Browser](https://www.diabrowser.com/):** Anchors the product in a chronological workday arc (*morning chaos → mid-day flow → closing on time*).
- **[Granola](https://www.granola.ai/):** Demonstrates value via live raw-input-to-clean-output transformation rather than static dashboard screenshots.
- **[Basecamp — Night & Day](https://basecamp.com/before-and-after):** Uses blunt, sensory contrast (*sticky notes, tool clouds, email wind tunnels*) vs. calm clarity.
- **[Wise](https://wise.com/in/send-money/):** Puts testable interactive proof right near the top of the page.
- **[Stageshow](https://benji.org/stageshow) & 2026 Calm UX ([Sanjay Dey](https://www.sanjaydey.com/ux-ui-design-trends-2026-biggest/)):** Keep interactions crisp (`100–200ms` transitions), honor `prefers-reduced-motion`, avoid shrunk multi-widget dashboards, and ensure internally consistent timestamps and ₹ figures (avoiding [Linear's mockup timestamp contradictions](https://typenorm.com/articles/linear-ux-teardown)).

## 3. Chosen Implementation Concept
- **Interactive "Tuesday at 5:42 PM — Without Wellrun ↔ With Wellrun" Scene Flip:** A tactile toggle right below the Hero that lets the business owner physically flip a chaotic 5:42 PM counter (unread WhatsApp messages, scribbled pending-payment slip, floor desk interruptions, 9:45 PM shutters half-down) into one calm, synced operational ledger (8:15 PM shutters down, 7:00 PM owner brief, zero owner pings).
- **Copywriting Guardrails:** Pass the Outsider Test & Weekday Scene Test ([BlakSheep Creative](https://blaksheepcreative.com/digital-marketing/content-marketing/copywriting/before-after-bridge/)), run a Specificity Sweep at a 6th-grade reading level ([Copyhackers](https://copyhackers.com/how-to-be-specific/)), use sensory physical words ([Enchanting Marketing](https://www.enchantingmarketing.com/sensory-words/)), and design mobile-first for `390px` screens ([First Spark Digital](https://firstsparkdigital.com/landing-page-examples)).
- **No Resume / "Senior Software Engineer" Copy:** Replace corporate/engineering credentials in `StartConversation.astro` with plain accountability (*no sales handoffs; if a spreadsheet is enough, we'll tell you straight*) and a concrete 25-minute Shop-Floor Diagnostic agenda.
