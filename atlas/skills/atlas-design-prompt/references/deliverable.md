# After the screens: design system and deliverables

Design the desktop and mobile screens first. Then, in this same conversation, write the design system for this website as DESIGN.md, extracted from the screens you just designed, and package the deliverables.

## Rules
1. Measure, don't invent. Every value comes from the finished screens. If a value cannot be read exactly, use the nearest consistent value and mark it 待確認 in the prose.
2. Follow the Stitch DESIGN.md spec (https://github.com/google-labs-code/design.md/blob/main/docs/spec.md, version alpha). YAML front matter between --- lines:
   - version: alpha, name, description
   - colors: must include primary. Also background, surface, on-primary, on-surface, muted, border, and secondary / tertiary / success / warning / error when used. Hex values.
   - typography: display, h1, h2, h3, body, body-sm, label. Each has fontFamily, fontSize, fontWeight, lineHeight, letterSpacing.
   - rounded: sm, md, lg, full.
   - spacing: the spacing scale used on the screens, plus container max width and gutters.
   - motion: fast, base, slow, each with duration (ms) and timingFunction.
   - components: button-primary, button-primary-hover, button-primary-pressed, button-primary-disabled, button-secondary, card, input, input-focus, nav, plus any component the screens use. Reference tokens like "{colors.primary}" instead of repeating values.
3. Then these ## sections, in this order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts.
   - Overview: the mood and the 3 decisions that make this design work.
   - Voice & Content Strategy: from the brand tone in the brief.
   - Components: variants and states (hover, pressed, focus-visible, disabled, loading), touch targets of at least 44 px, mobile differences.
   - Do's and Don'ts: concrete rules that keep future pages on-style.
4. Accessibility: list every text / background pair with its contrast ratio. Fix pairs below WCAG AA (4.5:1, or 3:1 for large text) and note what changed.
5. If you can run commands, validate with `npx @google/design.md lint DESIGN.md` and fix the errors.
6. Write the prose in Traditional Chinese. Keep token keys in English.

## Deliverable folder (export as one ZIP)
Keep the file names and relative paths the tool generates.
- README.md at the root: system name, product, version, maintainer, entry points and features still to build. Mark unknowns as 待確認.
- DESIGN.md at the root, as above, linking to the matching screens, components or files.
- HANDOFF.md with the confirmed page scope, primary action and acceptance conditions from the brief. For each actual interaction list section, trigger, initial/final state, duration or scroll stops, mobile and reduced-motion behavior, and the observable test. Keep pending decisions marked. Include ASSETS.md when provided, mapping each planned asset to its actual file or pending status.
- Screenshots of the final desktop and mobile screens, previews and source of the components actually used, brand assets and their licences. CSS tokens if available. If the team imports Figma Variables, also generate DTCG JSON from the same values.
- Docs, component variants, CSS variables and screens must all describe the same version. Claude Code will read README.md and DESIGN.md first.
