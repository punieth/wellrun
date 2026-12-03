# Web Design & Anti-AI-Slop Sources (Second Brain Compilation)

A curated index of all notes, workflows, tools, references, and essays from your second brain (`/Users/vajra/knowledge/second_brain`) on designing distinctive websites that avoid generic "AI slop."

External bookmarks and articles are linked directly to their original URLs alongside their local vault paths; personal notes and project reflections are explicitly marked as **Personal Note**.

---

## 1. Quick Reference: What to Avoid (The Anti-Slop Ban List)

Compiled across [Anti-AI UI Slop Tools and Agent Skills](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md), [Philipp Schmid's `gemini-frontend-design`](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12), [Prajwal Tomar's 5-Prompt Loop](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12), [Ronin's Skill-Free Workflow](https://x.com/deronin_/status/2127126970995470772?a=1Na_kRbQcY0gEFNoJSA&s=12), [Athrix's Font Thread](https://x.com/athrix_codes/status/2127262050686841286?a=SxKk0sJmfGwbJKA3qd8&s=12), and [Stageshow](https://benji.org/stageshow).

### Visual & Layout Clichés
- **Overused AI palettes:** Purple/indigo gradients, dark slate with neon purple, and beige paired with terracotta ([Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12), [Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12), [Anti-Slop Catalog](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md)).
- **Glassmorphism & glowing buttons:** Frosted glass cards, ambient glow buttons, and generic gradients ([no-slop-ui](https://github.com/LeoStehlik/no-slop-ui), [Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12)).
- **Cookie-cutter hero layouts:** 50/50 split boxes (big text left, image right) and hero sections with two side-by-side buttons ([Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12), [Ronin](https://x.com/deronin_/status/2127126970995470772?a=1Na_kRbQcY0gEFNoJSA&s=12)).
- **Template card patterns:** Generic 3-card feature grids, four stat cards in a row, card-with-icon-on-top layouts, oversized cards, and nested cards ([Anti-Slop Catalog](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md), [Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12), [Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12), [Ronin](https://x.com/deronin_/status/2127126970995470772?a=1Na_kRbQcY0gEFNoJSA&s=12)).
- **Decorative chrome clutter:** Pill badges and tiny uppercase "eyebrow kickers" sitting above every hero headline ([Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12)).
- **Boxed product mockups:** Shrinking an entire app window into a card like a pasted screenshot, or repeating window chrome in every tile of a bento grid ([Stageshow](https://benji.org/stageshow)).

### Typography Tells
- **Inter-everywhere & "vibecoded" pairings:** Defaulting blindly to Inter—or the newer Claude/AI signature of **Instrument Serif + Geist**—immediately signals a generic AI template ([Athrix replies](https://x.com/athrix_codes/status/2127262050686841286?a=SxKk0sJmfGwbJKA3qd8&s=12), [Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12)).
- **The single italicized word:** A serif headline with one italicized emphasis word ([Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12)).
- **Uncontrolled type scales:** Using more than 2 font families (or more than 1 in minimal systems), more than 3 body text sizes, or any text under `13px` above the fold ([Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12), [Ronin](https://x.com/deronin_/status/2127126970995470772?a=1Na_kRbQcY0gEFNoJSA&s=12)).

### Copy, Content & Demo Slop
- **Vague SaaS copy & fake proof:** Fake dashboards, fabricated metrics, unprovable claims like "industry-leading" on day one, and generic stock SVG icons instead of real photography/assets ([Anti-Slop Catalog](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md), [TasteSkill v2](https://x.com/lexnlin/status/2110122106537050584)).
- **Overstuffed or hollow UI demos:** Packing real text into every cell ("too much") or shipping unconvincing wireframes ("too little"). Keep only the words the story needs and use clean placeholder lines elsewhere ([Stageshow](https://benji.org/stageshow)).
- **Local context mismatch (Personal Note — Wellrun):** Avoid Western SaaS jargon, cluttered mobile metrics, fake luxury examples, and abstract copy with no real human presence, tangible first-meeting deliverable, or real before/after client story ([Wellrun Bet](file:///Users/vajra/knowledge/second_brain/03-tracking/bets/bet_wellrun_local_smb_ops.md), [Local SMB Dossier](file:///Users/vajra/knowledge/second_brain/03-tracking/bets/dossier_local_smb_journey_nov2026.md)).

### Process Anti-Patterns
- **Vague aesthetic prompting:** Telling an AI to "make it look good," "clean," or "modern" instead of giving concrete tokens, references, and explicit bans ([Tomar](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12), [Machina](https://x.com/exm7777/status/2127039133256478962?a=0iUiefJaHb5xRrOvCL0&s=12)).
- **Stacking overlapping skills:** Installing 5 frontend skills at once causes conflicting rules. Pick **one primary skill** plus a short custom `DESIGN.md` / `style.md` ([Anti-Slop Catalog](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md)).
- **Shipping blind (no browser inspection):** Text-only aesthetic prompts fail because models ship interfaces they never view. Always ground the agent in rendered desktop + mobile (`375px` / `390x844`) screenshots—or full contact sheets for motion ([TasteSkill v2](https://x.com/lexnlin/status/2110122106537050584), [Stageshow](https://benji.org/stageshow), [Schmid](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12)).

---

## 2. Actionable Anti-Slop Workflows & Playbooks

### 1. Skill-Free `style.md` + Screenshot Diff Loop — Ronin (`@DeRonin_`)
- **Original Source:** [I Finally Cracked Non-Slop Frontend with AI (Without a Single Skill)](https://x.com/deronin_/status/2127126970995470772?a=1Na_kRbQcY0gEFNoJSA&s=12)
- **Vault Note:** [i-finally-cracked-non-slop-frontend-with-ai.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-30/i-finally-cracked-non-slop-frontend-with-ai.md)
- **Core Workflow:**
  1. **Split Parts from Look:** Pull raw component mechanics from standard libraries (`ui.shadcn.com`, `beui.dev`, `rareui.com`), while picking 3 visual references yourself from `fontsinuse.com`, `are.na`, or `siteinspire.com` (replies also suggest real shipped sections via `crossframe.co/sites/sections` or a personal design DAM like `davide.im/abacus/`).
  2. **Write a 1-page `style.md`:** Write 5 lines per reference on how it handles **space, typography, and contrast**, plus an explicit **banned list** (one typeface only, one accent color, no card grids, no hero sections with two buttons).
  3. **Re-skin every default token first:** Before placing elements, replace every default `font`, `color`, `radius`, `shadow`, and `spacing` token.
  4. **Iterative Screenshot Diff:** Write layout spec in words -> build -> screenshot -> *"List 5 things in the screenshot that a default shadcn page also has, fix each one, and repeat until the list is empty."*

### 2. The 5-Prompt (+1) Design Taste Loop — Prajwal Tomar (`@PrajwalTomar_`)
- **Original Source:** [5 Prompts to Give Fable 5.2 Design Taste](https://x.com/prajwaltomar_/status/2124865857860059278?a=k1XsatdPru49u6JoD5A&s=12)
- **Vault Note:** [dont-tell-fable-52-make-it-look-good.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-23/dont-tell-fable-52-make-it-look-good.md)
- **Core Workflow:**
  1. **The Reference Hunter:** Find 10 real websites in the niche, screenshot them, break down layout/type/colors/spacing, and save rules into `DESIGN.md` before writing code.
  2. **The Three Mockups:** Generate 3 genuinely different mockups on one page (each tied to a different reference) and stop until you pick one.
  3. **Lock the Winner (`@SturlaLang` addition):** Once a mockup is chosen, write down its exact colors, type, spacing, and components as a permanent rule every future page must follow.
  4. **The AI-Look Ban:** Explicitly forbid Inter, purple gradients, glowing buttons, serif headline with one italicized word, and 4 stat cards in a row.
  5. **The Stranger Judge:** Open a brand-new chat with a screenshot, score it 1–10 against 3 admired sites, list every AI-looking flaw worst-first, and implement the top 3 fixes to reach a 9.
  6. **The Polish Pass:** Standardize components (`shadcn/ui`) and micro-animations (Magic UI), then audit every page at `375px` width for spacing, alignment, and hover states.

### 3. Hard Numeric Guardrails (`gemini-frontend-design`) — Philipp Schmid (`@_philschmid`) & Genevieve (`@genevieve__h`)
- **Original Source:** [Gemini 4 Neon Experimental Frontend Design Skill (X)](https://x.com/_philschmid/status/2125206633722601572?a=HiJTSkxfDsean_saVSc&s=12) · [GitHub Repo](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design)
- **Vault Note:** [we-built-an-experimental-frontend-skill-for-gemini-4-neon-to.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-25/we-built-an-experimental-frontend-skill-for-gemini-4-neon-to.md)
- **Core Rules:**
  - Full-bleed display typography (`clamp(3.5rem, 7.5vw, 8rem)`), banning 50/50 split hero boxes.
  - Max 2 font families, max 3 body text sizes, nothing under `13px` above the fold.
  - Subject-matched palette with explicit bans (beige + terracotta, dark slate + neon purple/gradients), no pill badges, no eyebrow kickers, no nested cards.
  - Generate custom imagery rather than stock graphics, and verify desktop + `390x844` mobile screenshots.
  - **Best combo (`@Davidwuuu92` note):** Pair Claude's plan-review-build process loop with Gemini's hard numeric checks and banned-pattern list.

### 4. Curated Art Direction & Headless Browser Loop (`TasteSkill v2`) — Leon Lin (`@LexnLin`)
- **Original Source:** [We rebuilt TasteSkill from scratch (X)](https://x.com/lexnlin/status/2110122106537050584) · [GitHub Repo](https://github.com/Leonxlnx/taste-skill)
- **Vault Note:** [we-rebuilt-tasteskill-from-scratch.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-07/we-rebuilt-tasteskill-from-scratch.md)
- **Core Pipeline:** Extract unique client traits from the brief -> narrow 20 researched design archetypes down to 3 and pick 1 -> source real photographs/maps with `CREDITS.md` attribution -> open the page in headless Chromium so the agent visually inspects rendered layout, spacing, and typography before delivery.

### 5. Animated Faux-UI Product Demos & Contact-Sheet Filming — Benji (`Stageshow`)
- **Original Source:** [Stageshow: Creating Better Faux UI Demos with Agents](https://benji.org/stageshow)
- **Vault Note:** [stageshow.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/foundonweb/2026-11-24/stageshow.md)
- **Core Rules:**
  - *"It reads as a real product, simplified to what the viewer needs, framed with intent, and every motion has a cause."*
  - **7-step pre-code flow:** Medium -> Look (real chrome, real icons, 1 accent or mono) -> Story (3–5 beats) -> Gold Examples -> Screen (essential strings + placeholder lines) -> Choreograph (overlapping beats, seamless loop) -> Rehearse.
  - **Bento grid rule:** Only 1/3 to 1/2 of tiles show UI, window chrome appears once, and identical tile types never sit adjacent.
  - **Contact-sheet verification:** Film the full animation sequence as a contact sheet rather than checking a single settled screenshot so mid-transition glitches are caught.

### 6. Forensic 7-Layer `style.json` Extraction — Machina (`@EXM7777`)
- **Original Source:** [How to Steal the Visual Style of Any Image](https://x.com/exm7777/status/2127039133256478962?a=0iUiefJaHb5xRrOvCL0&s=12)
- **Vault Note:** [how-to-steal-the-style-of-any-image-you-find-online.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-30/how-to-steal-the-style-of-any-image-you-find-online.md)
- **Core Idea:** Convert any visual reference into a structured 7-layer JSON (`medium`, `palette` with explicit `dominance_pct` and `banned_hues`, `lighting_and_atmosphere`, `composition_and_camera`, `materials_and_geometry`, `typography`, and `reproduction_guardrails` with `must_preserve` + `never_do`) to keep UI mockups and visual assets locked across runs.

---

## 3. Tools, Agent Skills & Design System Repos

From [Anti-AI UI Slop Tools and Agent Skills](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-02/Anti-AI_UI_Slop_Tools_and_Agent_Skills.md), [Tools & Hardware to Test](file:///Users/vajra/knowledge/second_brain/03-tracking/lists/tools.md), and X bookmarks:

| Tool / Resource | Original Link | What It Does | Best Use |
| :--- | :--- | :--- | :--- |
| **Impeccable** (Paul Bakaus) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 20+ commands (`/audit`, `/polish`, `/critique`) + deterministic slop detectors | Primary review, polish & blocking slop |
| **UI/UX Pro Max Skill** | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable DB of styles, palettes, fonts, UX guidelines + design-system generator | Quick design system guidance |
| **Awesome DESIGN.md** | [voltagent/awesome-design-md](https://github.com/voltagent/awesome-design-md) | Extracted `DESIGN.md` files from real brands (Stripe, Vercel, Linear, Notion, etc.) | Anchoring an agent to a real visual language |
| **Hallmark** (Nutlope) | [nutlope/hallmark](https://github.com/nutlope/hallmark) | Themes + browser linting that catches classic AI tells | Automated slop linting |
| **gemini-frontend-design** | [google-gemini/demolab](https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design) | Prescriptive numeric limits, banned clichés, custom image gen, `390x844` checks | Hard guardrails against template drift |
| **TasteSkill v2** (Leon Lin) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 20 design archetypes, real asset sourcing, closed-loop Chromium verification | End-to-end art direction + browser check |
| **Stageshow** (Benji) | [benji.org/stageshow](https://benji.org/stageshow) | React kit + contact-sheet filming for animated faux-UI product demos | Product showcase / interactive demos |
| **no-slop-ui** | [LeoStehlik/no-slop-ui](https://github.com/LeoStehlik/no-slop-ui) | Simple rules + checklist blocking glassmorphism, gradients, fake metrics, oversized cards | Lightweight ban-list reference |
| **suta** | [Guksu/suta](https://github.com/Guksu/suta) | Layout, color, and motion guidelines + 57 before/after patterns | Concrete pattern library |
| **anti-ai-detection** | [jethineddula-web/anti-ai-detection](https://github.com/jethineddula-web/anti-ai-detection) | Catalog of classic AI patterns + constraint files | Slop pattern audit |
| **Anti-AI-UI** | [Vanszs/Anti-AI-UI](https://github.com/Vanszs/Anti-AI-UI) | Steering skills focused on filtering slop | Lightweight steering |
| **avoid-ai-design** | [funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design) | Audits & rewrites AI frontends (including newer "tasteful" defaults) | Post-build rewrite/audit |
| **Kalaris Labs Comparison** | [Fixing AI UI slop with agent skills](https://kalarislabs.com/blog/fixing-ai-ui-slop-agent-skills) | Overview comparing the main anti-slop agent skills | Picking a primary skill |
| **SPACERED** | [spacered.studio](https://spacered.studio/) | Design Systems Studio reference | Design system visual benchmark |
| **Supermega Design — Teached** | [supermega.design/work/teached](https://supermega.design/work/teached) | UI/UX design case study reference | Clean UI craft benchmark |
| **Scroll-World Landing Pages** | [Peter Wang (`@the_cyw`)](https://x.com/the_cyw/status/2075033876930724339) | Claude Code + Higgsfield `scroll-world` skill for one-shot scroll-driven landing pages | Experimental scroll-driven concepts |
| **Concept -> Nano Banana -> Hero** | [SIDOKU (`@heysidoku`)](https://x.com/heysidoku/status/2086152970908086703) | Workflow for custom hero art from a strong concept via Nano Banana | Bespoke hero imagery |
| **SaaS Hero Designs (Fable 5)** | [Hassan (`@uixhassan`)](https://x.com/uixhassan/status/2074836467696972163) | Visual thread of SaaS hero section designs | Hero composition inspiration |

---

## 4. Typography Craft & Font Alternatives

- **The 6 Fonts Behind Clean Products (and Their AI Fatigue)** — Athrix (`@athrix_codes`)
  - **Original Source:** [X Thread](https://x.com/athrix_codes/status/2127262050686841286?a=SxKk0sJmfGwbJKA3qd8&s=12) · **Vault Note:** [the-6-fonts-behind-almost-every-clean-product-youve-seen-thi.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-30/the-6-fonts-behind-almost-every-clean-product-youve-seen-thi.md)
  - **The 6 Defaults:** Instrument Serif, General Sans, Geist, Satoshi, Cal Sans, Inter.
  - **Takeaway:** Treat these as a map of current defaults—especially **Instrument Serif + Geist**, which replies flag as the new tell of vibecoded sites. Suggested alternatives from the thread include **IBM Plex** (data-dense pages), **Route 159**, or browsing distinct foundries on `fontsinuse.com`.
- **Moving Off Inter** — Adam Zvada (`@adamzvada`)
  - **Original Source:** [X Post](https://x.com/adamzvada/status/1909214654838034821) · **Vault Note:** [1909214654838034821.md](file:///Users/vajra/knowledge/second_brain/01-sources/x-bookmarks/notes/unclear/280-319/1909214654838034821.md)
  - **Takeaway:** Switching from Inter to Helvetica Neue with tight tracking (`letter-spacing: -4%`) for sharper display polish.

---

## 5. Cool / Anti-Template Website Inspiration & Personal Notes

- **HUMAN.md ("Format as Thesis")** — Briana (Mazzio) May
  - **Original Source:** [human-md.ai](https://www.human-md.ai/) · **Vault Note:** [humanmd-briana-mazzio-may.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/foundonweb/2026-11-17/humanmd-briana-mazzio-may.md)
  - **Why it works:** Strips away polished SaaS templates entirely in favor of a raw `HUMAN.md` file format. Argues that because models average the internet, human taste comes from knowing rules cold and breaking them on purpose, pulling references from weird physical places, designing for emotional resonance over mere "correctness," and iterating actively rather than one-shotting.
- **Pixel Chennai (Playable Canvas as Landing Page)** — RC (`@rcdexta`)
  - **Original Source:** [X Post](https://x.com/rcdexta/status/2121765491790459245?a=oMWG9Dxouruh33jpNZA&s=12) · [pixelchennai.com](https://pixelchennai.com) · [isometriccities.com](https://isometriccities.com/) · **Vault Note:** [this-side-project-was-born-out-of-nostalgia.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-11-16/this-side-project-was-born-out-of-nostalgia.md)
  - **Why it works:** Replaces the traditional hero + feature grid + CTA stack with an immediate, zoomable isometric pixel-art map. Hyper-local geography creates instant personal recognition.
- **Anti-Chrome Web Design** — signüll (`@signulll`)
  - **Original Source:** [X Post](https://x.com/signulll/status/1912594041323020376) · **Vault Note:** [1912594041323020376.md](file:///Users/vajra/knowledge/second_brain/01-sources/x-bookmarks/notes/unclear/280-319/1912594041323020376.md)
  - **Principle:** Minimize the visual boundary between browser chrome and the website so the site feels direct and unmediated like a native app.
- **Alex Harri (Technical + Design Craft Site)** — Alex Harri Jónsson (`@alexharri_`)
  - **Original Source:** [X Post](https://x.com/alexharri_/status/2076800884244201839) · [alexharri.com](http://alexharri.com) · **Vault Note:** [2076800884244201839.md](file:///Users/vajra/knowledge/second_brain/01-sources/x-bookmarks/notes/ai-agent-systems/840-879/2076800884244201839.md)
  - **Why it works:** Clean, interactive engineering-meets-design personal site featuring custom WebGL shaders, crisp ASCII rendering, and MonoLisa typography.
- **Personal Note: Jayanagar 4th Block Tintin Poster Inspiration**
  - **Vault Note:** [Jayanagar_4th_Block_Tintin_Poster_Inspiration.md](file:///Users/vajra/knowledge/second_brain/00-inbox/human/2026-11-16/Jayanagar_4th_Block_Tintin_Poster_Inspiration.md)
  - **Takeaway:** Hergé / Tintin *ligne claire* aesthetic (crisp black ink outlines, flat cel-style fills, warm paper grain, zero gradients or AI-slop gloss) grounded in local Bengaluru specificity (bilingual street signs, flower stalls, warm ochre/cobalt palette) to signal hand-crafted warmth instead of generic SaaS templates.
- **Personal Note: Wellrun (`aftershop-website`) Site Critique & Standards**
  - **Vault Notes:** [bet_wellrun_local_smb_ops.md](file:///Users/vajra/knowledge/second_brain/03-tracking/bets/bet_wellrun_local_smb_ops.md) · [dossier_local_smb_journey_nov2026.md](file:///Users/vajra/knowledge/second_brain/03-tracking/bets/dossier_local_smb_journey_nov2026.md)
  - **Takeaway:** Keep interfaces crisp and believable for Indian local business owners; pair visual polish with real human presence, a concrete first-meeting deliverable, and a real before/after client story.

---

## 6. Foundational Craft, Taste & Why AI Slop Fails

### Practical Design Fundamentals
- **How Engineers Get Better at Design** — Ryo Lu (`@ryolu_`)
  - **Original Source:** [X Post](https://x.com/ryolu_/status/1952759102058242253) · **Vault Note:** [1952759102058242253.md](file:///Users/vajra/knowledge/second_brain/01-sources/x-bookmarks/notes/ai-agent-systems/120-159/1952759102058242253.md)
  - **Key Takeaways:** Design is systems thinking for humans and senses. Shift from edge cases to **feelings first**. Copy great designs pixel-by-pixel to learn fast, dismantle real design systems in code, and find your voice through tight constraints (*"pick one great typeface, limited color palette, and make 10 different layouts"*).
- **7 Habits of Effective Artists** — Andrew Price
  - **Original Source:** [YouTube Video](https://www.youtube.com/watch?v=vM39qhXle4g) · **Vault Note:** [andrew-price-7-habits-of-effective-artists.md](file:///Users/vajra/knowledge/second_brain/01-sources/antislop/andrew-price-7-habits-of-effective-artists.md)
  - **Key Takeaways:** Never work purely from memory—gather extensive references first, ship finished builds consistently, and actively seek brutal, specific critique.

### Why AI Slop Repels People & How to Codify Taste
- **Costly Signaling Theory & Why AI Slop Irks People** — Varun Mayya (`@waiting4_asi`)
  - **Original Source:** [X Post](https://x.com/waiting4_asi/status/2106863941515370998?s=12) · **Vault Note:** [varun-mayya-on-costly-signaling-theory-and-why-ai-slop-irks-people.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-10-05/varun-mayya-on-costly-signaling-theory-and-why-ai-slop-irks-people.md)
  - **Core Mechanism:** Authentic craft is a costly signal; zero-cost synthetic output triggers human cheater-detection because it mimics high effort without real investment or care.
- **What Makes Art "Thick" (and Why AI Slop Can't Fake It)** — Adam Mastroianni
  - **Original Source:** [Experimental History](https://www.experimental-history.com/p/i-like-em-thick) · **Vault Note:** [adam-mastroianni-what-makes-art-thick-and-why-ai-slop-cant-f.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/foundonweb/2026-08-21/adam-mastroianni-what-makes-art-thick-and-why-ai-slop-cant-f.md)
  - **Core Mechanism:** Avoid hollow "app-shaped" objects. "Thick" work rewards closer inspection because every detail has an underlying reason and discarded drafts behind it.
- **How to Get Rich with Taste When Everything Else Is Slop** — EXM (`@EXM7777`)
  - **Original Source:** [X Post](https://x.com/exm7777/status/2101323535486718080?s=12) · **Vault Note:** [exm-how-to-get-rich-with-taste-when-everything-else-is-slop.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/twitter/2026-09-20/exm-how-to-get-rich-with-taste-when-everything-else-is-slop.md)
  - **Core Mechanism:** Slop is smooth, plausible output nobody pushed back on. Codify taste into **written pre-generation rules** (what gets killed on sight) and treat untouched AI output as debt.
- **Notes on "Taste"** — Brie Wolfson
  - **Original Source:** [Are.na Editorial](https://www.are.na/editorial/notes-on-taste) · **Vault Note:** [brie-wolfson-notes-on-taste.md](file:///Users/vajra/knowledge/second_brain/01-sources/antislop/brie-wolfson-notes-on-taste.md)
  - **Core Mechanism:** Taste is trained discernment—noticing what is missing, what is superfluous, and what is balanced—built by deconstructing masterworks and ruthlessly editing.
- **Tastemakers, Market Makers, and Fakers**
  - **Original Source:** [Substack Essay](https://dearheadofmine.substack.com/p/cultivate-good-taste-please) · **Vault Note:** [tastemakers-market-makers-and-fakers-developing-real-judgmen.md](file:///Users/vajra/knowledge/second_brain/00-inbox/resources/foundonweb/2026-09-28/tastemakers-market-makers-and-fakers-developing-real-judgmen.md)
  - **Core Mechanism:** Build judgment by comparing many works—including ones you dislike—to understand *why* specific choices fail, rather than mimicking trendy "best-of" formulas.
- **Can You Learn Taste?** — Nivi (`@nivi`)
  - **Original Source:** [X Post](https://x.com/nivi/status/1930684524418970065) · **Vault Note:** [1930684524418970065.md](file:///Users/vajra/knowledge/second_brain/01-sources/x-bookmarks/notes/personal-growth-and-mindset/040-079/1930684524418970065.md)
  - **Core Mechanism:** Taste is judgment + care for the real people using the thing + intolerance for merely adequate solutions. Recommends Edward Tufte's books and Christopher Alexander's *A Pattern Language*.

### Foundational Books Referenced in Vault
Indexed in [Master Reading & Books Atlas (Section 4)](file:///Users/vajra/knowledge/second_brain/02-wiki/ov-synthesis/master_reading_and_books_atlas.md) and [Ryo Lu's Thread](https://x.com/ryolu_/status/1952759102058242253):
- ***Detail in Typography*** — Jost Hochuli (micro-typography, kerning, tracking, optical rhythm)
- ***Interaction of Color*** — Josef Albers (color relativity and dynamic perception)
- ***Grid Systems in Graphic Design*** — Josef Müller-Brockmann (Swiss grid structure, proportion, spatial rhythm)
- ***Don't Make Me Think*** — Steve Krug (web usability, scannability, zero cognitive friction)
- ***Thinking in Systems*** — Donella H. Meadows (systems thinking foundation)
- ***The Design of Everyday Things*** — Don Norman (user psychology and affordances)
- ***A Pattern Language*** — Christopher Alexander (human-centered spatial & structural patterns)
