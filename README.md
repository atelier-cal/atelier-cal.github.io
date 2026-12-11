# atelier-cal.github.io

## Site content policy — 22 October 2026

- Catalogues and price PDFs are sent personally on request. Do not publish PDF catalogues or direct download links in this repository's deployed files.
- `Catalogue.html` and the four translated `catalogue.html` pages contain request forms with required email and telephone fields. Keep them `noindex, follow` and out of the sitemap.
- The Pearl 15 mm budget offer remains at `#offre-petit-budget`. Legacy Pearl product pages redirect there. On the French homepage, the approved plastic alternative follows the bronze models at `#version-plastique`.
- All prices are written without thousands separators (for example, `2590 € HT`).

## Prices and offer scope — 27 October 2026

- The `3260 € HT` promotion (previously `3530 € HT`) applies only to the motorised Signature Bee machine and its bronze roller pair.
- New Collection and other engraved/custom shapes are displayed from `3530 € HT`, according to shape and engraving complexity. Do not show them as included in the Bee promotion.
- Standard bronze machines remain at `2930 € HT`; the existing Pearl budget offer is unchanged.
- The Bee offer uses the complete-machine photograph and the close-up from `DSC00090.JPG`.

## Approved plastic version — 6 December 2026

- The French homepage presents the plastic alternative after the bronze models and links to `machine-plastique.html`.
- Price for this model: `1790 € HT`, motorised machine with one roller pair; additional plastic roller pairs `300 € HT`. Shipping is calculated on order.
- Keep “même concept”, less noble materials, small producers and small batches explicit. Bronze remains recommended for release, recipe versatility, low wear and engraving.
- Plastic supports essential shapes without engraving. The illustrated candies reuse the existing Pastille, Hexagon, Oval and Pearl visuals, framed without rollers or dimension labels.
- Keep the required email and French mobile fields in the enquiry form. Do not deploy preview notices or the preview form blocker.

## Bronze budget price — 7 December 2026

- Present the Pearl 15 mm machine as the bronze budget offer at `2590 € HT`, with a motor and one pair of bronze rollers, on all five homepages.
- This current price has no announced expiry date. Keep the homepage card and quote selection independent of the ended October campaign clock; do not substitute a current-price enquiry placeholder.

## Approved custom-frame presentation — 7 December 2026

- All five homepages include the approved custom-project section at `#projet-sur-mesure`, with the original 15-second machining montage, user-controlled playback and no autoplay.
- `sur-mesure.html` in each language presents custom roller machines for professionals, including larger frames according to their requirements. Describe the process as enquiry, callback and a tailored quotation; do not assign a standard roller price to a custom frame.
- Keep the required name, email, phone and project-description fields. The French mobile number uses the existing +33 6 / +33 7 format. Enquiries use the site's existing Formspree endpoint.
- Preserve existing homepage images, hero, prices and other offers. Preview notices and form blockers must never be deployed.

## Approved quote configurator — 11 December 2026

- The approved configurator is available in French, English, Italian, Spanish and German at `devis.html`, then `configurateur-devis.html?version=bronze` or `?version=plastique`. Homepage desktop/mobile quote links and main machine quote buttons use it.
- One motorised machine with one roller pair included; compatible extra pairs can be added. Buttons say “Choisir cette machine” / “Retirer cette machine”. Keep the reviewed photographs and dimensions.
- The current machine discounts use FETES2026 until 31 December 2026 at 23:59 Paris time. The configurator switches Pearl 2590 to 2930 EUR, standard bronze 2930 to 3260 EUR and Bee 3260 to 3860 EUR at the cutoff. Plastic remains 1790 EUR. Extra custom pair 2580 EUR; 5% off eligible extra bronze pairs from two extra bronze pairs; plastic pairs stay at 300 EUR each without a quantity discount. FedEx shipping includes theft and damage insurance: mainland France 75 EUR instead of 150 EUR (50% covered) during FETES2026, then 150 EUR. All foreign destinations are 150 EUR per order. Do not invent a foreign reference price or percentage discount.
- Live submission uses the existing free Formspree form. Send the full readable quote text with customer information, reference, date, selections, discounts, shipping and manufacturing conditions. No files or automatic client email. Customers can download the locally generated PDF and email photos separately with the reference.
- Submission requires review and confirmation; errors retain the current data. No automatic retry. This is a quote request requiring Atelier Cal confirmation, not a binding order or electronic signature. Never publish bank details or example/customer quotes.
- The approved end-to-end test was received in Formspree and the IONOS inbox on 10 December. Quote PDF rendering, single-machine selection, extra-pair discounts and year-end pricing were checked before publication.

## Plastic shapes correction — 11 December 2026

- Plastic machines and extra pairs offer Pastille ronde, Hexagone, Pastille ovale, Perle and Pastille triangulaire. Rectangle is no longer offered. The product page and enquiry choices follow the same list. Bronze shapes and all prices are unchanged.

## Mobile quote access and cookie choices — 11 December 2026

- All five homepages have a prominent mobile quote link with a translated New label below the sticky header. Desktop quote links also lead to the localised configurator.
- Cookie choices open automatically as a modal on the first visit, with both acceptance and refusal available. Either choice closes the modal and restores navigation. The floating management badge is replaced by a footer button. The privacy notice remains readable before consent.
- The choice lasts six months without resetting its timestamp on each visit. Analytics loads only after acceptance, and changing a choice updates analytics consent even if its script has already loaded. All five language scripts share this behavior.
- The 5% extra-pair discount applies to bronze only, including custom bronze pairs. Plastic has no quantity discount in the cards, basket or generated quote. Checked: plastic machine 1790 EUR + two pairs 600 EUR + France shipping 75 EUR = 2465 EUR.
- Mobile checks at 390 px and 320 px: readable quote access, cookie modal dismissal for both choices, retained choice on reload and no floating cookie badge.

## Heart roller — 11 December 2026

- Cœur appears first in the bronze configurator, keeping both Square shapes available. Standard bronze machine package: 2930 EUR during FETES2026, 3260 EUR afterward; extra standard bronze pair: 1980 EUR. Dimensions confirmed by the user: 19 × 17 mm, thickness 9.5 mm.
- The original supplied roller PNG is unchanged; CSS rotates it horizontally. A button switches to the archived exact V5 tip-4-mm CAD face preview, clearly identified as 3D rather than a finished-candy photograph. The internal tip measurement is not displayed as the overall thickness.

## Christmas welcome — 11 December 2026

- All five homepages show a festive welcome dialog, after the cookie choice, until 31 December 2026 at 23:59 Paris time. The campaign has a fixed cutoff at 2027-01-01T00:00:00+01:00.
- The dialog links to the online quote builder and the business email, and can be dismissed with OK, the close button or Escape. Dismissal is remembered for the tab session across languages; there is no repeat popup during navigation.
- Each language version links to its localised quote builder. The builder, preview, PDF and submission messages are translated together.


## Localised quotes and shipping — 11 December 2026

- Regenerate EN, IT, ES and DE pages and scripts with `python tools/build-quote-locales.py` after editing the shared French quote files or `tools/quote-translations.tsv`. Do not edit the generated assets directly. Shared calculation logic keeps prices and discounts consistent across all five languages.
- Keep prices ungrouped in every language and use a decimal comma. Dates follow the selected language and Paris time.
- A language selector is available throughout the quote builder. Changing language with a selection prompts the customer before restarting the quote in the new language.
- Foreign customers may provide an EU VAT number or tax identifier if they have one. It is included in the quote preview, PDF, readable submission and Formspree fields, together with the quote language. It does not automatically grant a VAT exemption; Atelier Cal checks the tax treatment before confirming the quote.
- Verified all five pricing engines, every available shape and matching extra pair, bronze-only extra-pair discount, shipping before/after the year-end cutoff, translated PDF generation and submission payloads without sending test emails. Mobile German quote flow and French shipping display checked in-browser; all five PDFs visually checked.
