# Analysis and design prompt requirements

## Analyse the borrowed references
Go section by section, from the first screen to the footer. Give concrete, measurable observations, not adjectives. Cover only the dimensions the direction record borrows from each reference; skip the rest.

1. Layout: columns, max width, gutters, hero composition, section order and rhythm, alignment, where the eye goes first.
2. Typography: name each typeface (or the closest Google Font), weights, px sizes for display / h1 / h2 / body / label, line height, letter spacing, case.
3. Color: hex values for background, surface, text, muted text, accent; their proportion (e.g. 70/20/10); how color marks the primary action.
4. Shape: radius, borders, dividers, shadows and elevation, icon style.
5. Density and whitespace: section padding, spacing scale, how much content per screen.
6. Imagery: photo / illustration / 3D style, subjects, cropping, lighting, color grading, how text sits on images.
7. Motion: what animates on load, scroll, hover and press; duration in ms; easing; scroll-linked effects. From a static screenshot, infer and label it "inferred".
8. Components: every notable modern component (sticky nav, bento grid, marquee, tabs, accordion, cards, carousel, pricing table, sticky CTA bar, etc.) and their states.

Finish with "The 3 decisions that make this direction work": the few choices that carry most of the visual quality.

## 設計提示詞要求
Write one prompt in English. All on-page copy stays in Traditional Chinese and comes from the content brief. The prompt must:

- Open with a short art direction: mood, the borrowed visual language, and why it suits this audience and brand tone.
- Describe the page section by section in the brief's order, preserving the selected layout and sectionPlan. For each section give the layout, the exact copy from the brief (unknown numbers or dates written as 待確認), the imagery to generate or place (subject, composition, lighting, palette), and the components with hover / pressed / focus states. Distinguish actually observed reference visuals from text-only research and creative recommendations.
- Give concrete values for typography, color roles (hex), spacing, radius and shadows. Values from the approved direction record and the draft DESIGN.md guide the entire design. Embed the system specification or attach its actual file. Keep the chosen tokens consistent across all pages. If the draft is unavailable, establish concrete system rules before generating the screens.
- Describe motion: triggers, durations, easing, and a prefers-reduced-motion fallback.
- When ASSETS is present, place its confirmed files in the matching sections and preserve the requested subject, composition and proportions. For unfinished media, show a clearly labeled placeholder and keep the missing specification. If scroll-linked storytelling is chosen, specify start/end states, key stop points, matching copy and mobile/static behavior.
- Carry the confirmed acceptance conditions into the handoff. Describe the trigger, expected outcome and observable test of each primary interaction.
- Ask for two frames: desktop 1440 px and mobile 390 px. On mobile the primary action must be visible on the first screen.
- List what to avoid, taken from the direction record.
- Borrow methods, not content: no logos, product names, copy or photos from the references.
- Respect the constraints. Brand assets override the references.
- End with the deliverable requirements from `references/deliverable.md`, verbatim.
