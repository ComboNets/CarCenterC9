# Project Notes

## Current focus

- Improve the annotated production readiness issues from the browser review.
- Keep the page customer-facing, not developer-facing.
- Preserve the JSON-driven inventory setup.

## Completed in latest pass

- Rebuilt the contact section into a full production-style contact area with phone, WhatsApp, address, hours, quote form, map embed, and richer footer.
- Added the provided Google Maps short link `https://maps.app.goo.gl/zhhKLKCzBP3X8QtJ9` to the address card and footer address.
- Resolved the short link to the exact place coordinates and updated the embedded map preview to `https://maps.google.com/maps?q=-25.3789274,-55.7137248&z=17&output=embed`.
- Updated contact details from the official Chevrolet/TEMA sucursales listing for CAR CENTER E.A.S: phone `0971222800`, secondary `0984407634`, email `carcentercampo9@hotmail.com`, address `Ruta 2 Km 212 Dr. Jose Gaspar Rodriguez de Francia`, and sales hours `Lun-Vie 08:00-18:00`, `Sab 08:00-12:00`.
- Changed form submissions and vehicle inquiry CTAs to open WhatsApp with a prefilled message.
- Replaced the internal SEO/conversion explanation with customer-facing buying reassurance.
- Redesigned the contact section as a strong dark CTA block with contact buttons and useful business details.
- Made the brand strip interactive; brand buttons now filter the inventory and highlight the active brand.
- Added subtle card lift, image polish, and CTA shimmer on hover/focus.
- Removed customer-visible implementation notes from the inventory heading and contact section.
- Replaced two unreliable example vehicle image URLs that were rendering as broken cards.

## Still missing before production

- Confirm whether the official phone, address, and hours should be used as-is on the final live site.
- Real Google Business Profile embed URL if the owner wants the exact place card instead of the current address-query embed.
- Final domain URL for canonical/production SEO.
- Real vehicle photos and final vehicle stock.
- Privacy/legal text if the form sends to a CRM or WhatsApp API later.

## Verification log

- Initial build loaded at `http://localhost:8123`.
- Inventory JSON rendered 6 vehicles.
- Search/filter reset flow worked.
- No browser console errors were found in the initial check.
- Latest browser check: brand shortcut filter changed Chevrolet inventory to 1 card, reset restored 6 cards, and no console errors were found.
- Visual checks captured desktop/mobile hero, inventory, trust, and contact sections after the revisions.
- Contact rebuild check: page rendered 3 contact cards, 1 Google Maps iframe, 1 contact form, 6 inventory cards, and no browser console errors.
