# Icons

Use @phosphor-icons/react for all interface icons. Import individual server-safe components from @phosphor-icons/react/dist/ssr/<Name> so server and client components share the same rendering and development builds avoid the full catalog.

- Preserve the existing icon sizes: 14–16px for compact actions, 18px for navigation, 20–24px where more emphasis is needed.
- Regular weight is the default. Navigation uses fill for its active section, with the existing blue selected treatment. Do not change layout or icon dimensions between states.
- Verified badges use SealCheck with fill weight. Use weight rather than CSS fill overrides to select a Phosphor variant.
- Keep icons on currentColor so light, dark, hover, disabled and selected colors follow their controls.
- Icon-only buttons need an accessible name on the button. Decorative navigation icons are hidden from assistive technology. Never convey selection by icon weight alone; retain aria-current and the selected background/text treatment.
- Match meaning: House for dashboard, Users for users, ChatCircleDots for messages, Feather for content, ChartPie for reports, GearSix for settings and Lifebuoy for help.
- Brand artwork is independent of the interface icon family.
