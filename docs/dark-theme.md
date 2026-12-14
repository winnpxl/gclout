# Gclout dark theme

Adapted from the supplied GitHub design reference for a working admin interface.

- Canvas and navigation: #0d1117. Cards and dialogs: #151a22.
- Dividers: #30363d. Strong control edges: #484f58.
- Headings: #f0f3f6. Supporting text: #a4aea6. Links and active navigation: #a2daff.
- Keep the existing blue filled actions, component radii, typography and spacing.
- Use subdued tinted fills with brighter semantic text for status badges. Never use light pastel backgrounds in dark mode.
- Use existing surface and neutral utilities instead of literal white fills. White remains literal for action labels and switch thumbs.
- Violet light is a faint, localized accent in Settings navigation; do not add marketing glows behind tables or body text.
- Charts must use theme-aware axes, gridlines and tooltips.
- Keep navigation immediate, preserve reduced-motion support, and do not animate a full-page theme repaint.
- Light mode remains independent. All dark overrides are scoped to the root data-theme attribute.

Check Settings tabs, Users tables, dialogs, forms, charts and mobile navigation in both explicit dark mode and system mode when changing these tokens.
