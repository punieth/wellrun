# Rehearsal: WellrunWorkflow
Gold: `subscriptions` (kept the 720×440 stage with left-straddling satellite card + right/bottom-bleeding window + two-shop loop reset via `a.snap`; replaced the single-letter square marks with a Lucide icon and plain shop wordmark, replaced checkout fields with a WhatsApp enquiry message + slot pill, and mapped Wellrun's brand tokens `#174BE8`, `#C9F36A`, `#17212D`, `#F5F7FC`, `DM Sans Variable`).
Beats: 1. WhatsApp enquiry opens (`Rohan Mehta · 11:00 AM`) → 2. Button spins and `11:00 AM` pill lifts from slot into newly opened queue row while `Synced today` rolls `11 → 12` and button confirms `Synced` → 3. Second enquiry (`Priya Nair · 3:00 PM`) syncs (`12 → 13`) → 4. Crossfade to `Glow Salon` (`Meera Kapoor · 4:00 PM`, `8 → 9`) while `CoolAir Repairs` resets out of sight → 5. Seamless loop back. Loop ~15.8s.
Captured: playground wide loop (`720×440`, 16 frames @ 1000ms), playground phone loop (`390px` viewport / `358×356` compact, 14 frames @ 1200ms), `--states` (12 frames @ 500ms), `--reduced` poster, and live Astro site (`http://127.0.0.1:5176/`) at desktop and `390px`.
Gate: `rehearsal passed (necessary, not sufficient: references/verify.md and the fresh eye in review.md still stand)` on playground wide loop, phone loop, `--states`, and live host wide & phone stills (`no-issues-detected`, `complete`).
Film:
- `half-pixel glyph` (`13px` SVG inside `22×22` badge & `14px` SVG inside `17px` span) → fixed to `14px` SVG inside `22×22` and `18px` height on `.wr-done`.
- `layout: main.wr-main leaves 2px below its last child` → increased `.wr-window` height to `492px` so filler rows bleed past the window/stage edge.
- `fly size` (`70×21` from `90×17` button) → moved `from` measurement to the matching `.wr-pill--slot` pill (`slot-${sc}`) so takeoff and landing pills match identically.
- `framing:` on compact (`310×446` narrower than tall) → adjusted compact stage to `358×356` (`346×344` visible window, wider than tall) and tightened row/stat spacing so both landed rows sit cleanly above the WhatsApp card.
- `loose stack:` on `.wr-card__name` → `.wr-card__msg` → removed extra padded box on `.wr-card__msg` and set `4px` gap (`3px` compact).
- `vanishes with no exit` / `appears with no entrance` on `ss-fly` / `wr-pill` handoff and `same-box content change` on `Chart` / `Window` URL → expected per `Fly` handoff and scene switch, visually verified on contact sheets.
Review: Switched Astro mount from `client:visible` to `client:only="react"` to eliminate SSR hydration mismatch between wide/compact layouts; restarted stale `astro dev` cache to resolve 504 on optimized dependencies.
Assumptions: Copy represents illustrative example shops (`CoolAir Repairs`, `Glow Salon`) rather than live customer accounts.
Unresolved: None.
Not checked: Live interactive playback timing in a physical mobile browser over the Quick Tunnel (verified via headless Chrome captures and `curl` 200 check).
