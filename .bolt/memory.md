# Project memory

## Product intent & audience

- Fashion portfolio site: visitors see a pure image-led gallery grid (name, price, short description) with an "Order via WhatsApp" button per item opening WhatsApp in a new tab with pre-filled message.
- Owner manages everything via an Arabic admin dashboard (shield icon after login): products (add/edit/delete images, names, prices, descriptions, hide/show, reorder), store personal info (name, logo, phone, WhatsApp, address, hours), contact links, trilingual site texts, and colors/fonts with live preview.
- Audience: fashion store owner (admin) and shoppers ordering via WhatsApp.

## Brand personality & voice

- Elegant, modern, refined fashion aesthetic; admin copy in Arabic with plain-language labels and confirmation feedback.

## Visual design & UX direction

- Palette: berry/rose primary (#E11D48), golden orange secondary, headlines in Playfair Display.
- Background changed to a light elegant pink (#FDEEF2) per user request — soft, modern look harmonizing with berry buttons/headings.
- Homepage is a pure gallery: no large hero image (removed), title then product grid directly; newsletter/"Join us" section fully removed from site and dashboard.
- Tailwind + React hooks + lucide-react only (per `.bolt/prompt`).

## Decisions, constraints & rationale

- Products in Supabase DB with images in cloud storage; changes go live immediately, no rebuild.
- Google OAuth button added but needs Supabase-side provider configuration + owner email designation; email/password login remains available until then.
- Seeded 6 example fashion products; owner edits/deletes via dashboard.
- Cleanup passes done: removed unused code, old demo data, newsletter code/styles; build passes with no diagnostics errors.
- Existing CMS infrastructure (trilingual content, appearance theming, brand settings) carries over; content reads public, writes admin-only.

## Open questions & assumptions

- Full Google OAuth activation pending user's Supabase/Google Cloud setup.
- Whether trilingual support remains needed post-pivot — not confirmed.
- Currency and WhatsApp number source (presumably brand settings) not specified; no order flow beyond WhatsApp link.
- Exact grid layout/density and whether product detail pages are wanted — not confirmed.
- User may later want to adjust the pink shade or gallery styling.