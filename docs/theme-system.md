# Gclout theme system

Both modes use the same layout, component geometry, typography and blue #2563eb actions. GitHub's product design reference informs neutral surfaces and hierarchy; its marketing layouts, green brand and mascots are not used.

| Role | Light | Dark |
| --- | --- | --- |
| App canvas and navigation | #ffffff | #0d1117 |
| Working surface / dialog | #ffffff | #151a22 |
| Card and table boundary | hsl(210 15% 96%) | #222831 |
| Interior divider | hsl(210 15% 97%) | #1d232b |
| Form control boundary | hsl(210 15% 96%) | #323b46 |
| Heading | #1f2328 | #f0f3f6 |
| Supporting text | #59636e | #a4aea6 |
| Filled action | #2563eb | #2563eb |

Use existing gray, surface and primary utilities so components adapt automatically. Favor fine shared borders and restrained shadows over floating card effects. White fields sit on white working surfaces; white navigation and soft neutral table headings separate tasks without new layouts. Preserve semantic status colors, visible focus, immediate route changes and reduced-motion support.

Charts use dedicated theme variables. Literal white remains available for action labels and switch thumbs. Dark overrides remain scoped to data-theme="dark"; the default palette serves both explicit light and initial rendering.

Borders use dedicated border-border, border-divider / divide-divider and border-control utilities. Keep them subtle without changing neutral backgrounds; blue focus and selected indicators retain their contrast.
