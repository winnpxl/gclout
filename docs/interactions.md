# Interaction audit

Shared popovers and dialogs live in `src/components/ui/Interactions.tsx`. They use the existing surface, border, control, gray and primary tokens and Phosphor icons in both themes. Radix manages keyboard focus, Escape, outside-click dismissal, portals and viewport collision handling. Routine popovers open immediately.

## Connected interactions

- Users: country, role and status filters; CSV exports of filtered rows.
- Role and verification requests: status filters, filtered exports and the existing review actions.
- Observers: state/accreditation filters, exports and row details/download menu.
- Settings: role details menu, team select-all and independent row selection, billing review/payment filters, selected-row exports and details menus.
- User billing: the same behavior; selection keys include the date because the supplied mock data repeats a display ID.
- Dashboard: available-country selector, statistics export and review/campaign details menus.
- Reports and user analytics: exports of the supplied report/analytics data. Country options reflect the available Nigeria dataset.
- Content: type/status filters combined with search, record menus, expanded text, event reminder state, appeal availability dialog and a route to Messages for author contact.
- Messages: read/unread filters, conversation summary popup and local attachment selection. Attachment metadata is stored with the preview conversation; no file upload service is configured.
- Help: category filter and article/category popups using the available titles/descriptions.
- Header: notifications derived from pending mock requests, with links to the corresponding queues and a read state.
- Composer: organization tag entry and the previously missing integrity-poll duration selector. Post controls stay disabled until a duration is selected.
- User profile: the email action opens the user's mail client.

Table select-all applies to all currently displayed rows, supports partial selection, and is disabled for empty results. Existing selection survives filtering and tab switches. Exports use selected visible rows when any are selected; otherwise they use all filtered rows. Pagination that advertised nonexistent mock pages has been replaced by truthful single-page summaries.

## Service boundaries

The app uses mock data and local state. AI generation, password recovery, warning delivery and citizen petition signing have no connected service here. Their previously inert controls now open a truthful explanation or a practical contact route, without fake delivery/success claims. Event reminders are local UI state, not scheduled notifications. Help data contains article titles and category summaries, not full article bodies.

Run `npm test` for table selection, filtering, keyboard dismissal, record dialog and CSV escaping checks. The preview browser host was unavailable for visual checks during this audit.

All export triggers now open a format dialog with CSV and PDF options. Both formats preserve the same filtered/selected dataset. PDFs use a locally hosted OFL-licensed Noto Sans font, repeated table headings, page numbers and automatic pagination; the PDF library loads only when PDF is selected.
