# SupremeCuts Hairdressing: Website Build Document
**Mobile hair salon, Winnipeg, Manitoba. Pia Dimaggio Harb.**

Everything needed to build the site: design system, page specs, all copy, confirmed pricing, the booking-to-email setup, and a complete ready-to-paste prompt for Replit or Base44 at the bottom.

---

## 1. Design system

### Brand personality
Warm, welcoming, experienced, joyful. A trusted stylist who has been part of Winnipeg families for four decades. Vibrant and colourful, never blocky.

### Colour palette
| Token | Hex | Use |
|---|---|---|
| Ivory | `#FFF9F4` | Page background |
| Blush | `#FDEDE9` | Soft section washes, gradients |
| Rose | `#FBE0DA` | Borders, decorative shapes |
| SupremeCuts Red | `#E30613` | Primary buttons, links, accents (matches logo) |
| Berry | `#43101E` | Headlines, dark bands, footer |
| Warm Ink | `#5A2733` | Body text |
| Soft Gold | `#E8A93D` | Small highlights |

Backgrounds always flow via gradients (blush to ivory), never abrupt colour blocks.

### Typography
- **Headings:** Fraunces (Google Fonts), weights 400 to 600, italics for one emphasized word in headlines.
- **Body / UI:** Nunito Sans (Google Fonts), weights 400/700/800.

### Shape language (the "no hard lines" rule)
- Every transition between differently coloured sections uses a curved SVG wave divider. No straight edges anywhere.
- Buttons are full pills (border-radius 999px). Cards use 24 to 32px radius with soft diffuse shadows (`0 18px 45px rgba(67,16,30,.10)`).
- The About photo sits inside an organic blob mask (uneven border-radius), never a rectangle.
- Signature motif: thick, rounded, flowing SVG "ribbon" curves in soft rose tones (like flowing strands of hair) behind the hero and CTA bands, echoing the wave in the round logo.

### Icons: NO emojis anywhere
All icons are custom inline SVG line illustrations (caricature style, 1.8px rounded strokes) in brand colours. The set: scissors, comb, hair dryer, calendar, car, house, sparkle, heart, child, colour palette, phone, envelope, map pin, clock. On dark backgrounds icons render in a light rose (#FFB3A3).

### Logo placement
- **Nav (top left):** the round red badge logo, ~52px tall, links to Home.
- **Hero:** the full "supremecuts hairdressing" wordmark, large and centered at the top of the hero (up to ~560px wide) above the headline.
- **Footer:** wordmark inverted to white.
- **Booking sidebar:** round badge logo (confirmed).
- **Favicon:** round badge logo.

### Motion (subtle, polished)
Gentle fade-and-rise on section load, cards lift 6px on hover, primary button lifts with a deeper shadow. Respect `prefers-reduced-motion`. No gimmicks.

---

## 2. Page-by-page specification

### 2.1 Global
- Sticky frosted-glass nav: round logo left; links right: Home, About Pia, Services & Pricing, and "Book a Visit" as a red gradient pill.
- Footer (berry): white wordmark and tagline "Winnipeg's mobile hair salon. 42 years of experience, delivered to your door with love." Explore links. Contact with SVG icons: 204-795-9404 (tel: link), supremecuts@gmail.com (mailto: link), Winnipeg, Manitoba. Fine print: (c) SupremeCuts Hairdressing, Pia Dimaggio Harb.

### 2.2 Home
1. **Hero** (blush gradient, ribbon curves behind, centered): large wordmark logo at top; eyebrow pill with scissors icon "Mobile Hair Salon, Winnipeg"; H1 "Beautiful hair, right at *your door*" (italic red on "your door"); lede: "SupremeCuts brings 42 years of professional hairdressing to your home. Cuts, colour, and styling for women and children. No travel, no waiting rooms, just great hair in your own comfy chair."; buttons: **Book a home visit** (primary) and See services & pricing (soft).
2. **Trust strip** (berry band, curved edges), four items with SVG icons: 42 Years of experience / Women & children welcome / We come to you, all of Winnipeg / Salon quality, home comfort.
3. **How it works**: exactly one horizontal row of three cards (`grid-template-columns: repeat(3, 1fr)` on desktop, stacking to one column only on mobile; never a 2x2 layout):
   - 1 Request a visit: form with address and preferred day, confirmed by phone or email within 24 hours (calendar icon)
   - 2 Pia comes to you: brings professional tools, cape, and products; "all you need is a chair and a plug" (car icon)
   - 3 Enjoy your new look: perfect for busy moms, seniors, and wiggly kids (sparkle icon)
4. **CTA band** (red gradient, white ribbon swirl): "Ready for a fresh look?" with white Book button.

No reviews/testimonials section for now (to be added later with real client quotes).

### 2.3 About Pia
- Living-room photo in organic blob mask beside the story.
- Heading "Pia Dimaggio Harb"; italic red subheading "42 years behind the chair. Now the chair comes to you."
- Bio: picked up her shears more than four decades ago; after years of salon work she saw how many people struggled to get to appointments (new mothers, seniors, families with young children) so she brought the salon to them; today SupremeCuts serves homes across Winnipeg with cuts, colour, and styling for women and children of every age; her gentle, patient approach makes even nervous little ones smile.
- Icon chips: Precision cuts / Colour & highlights / Great with kids / Senior-friendly / Winnipeg based.
- "What clients love about Pia": one row of three cards: Warm & unhurried / Wonderful with kids / Comfort of home.
- CTA band.

### 2.4 Services & Pricing (CONFIRMED PRICES)
Intro: "Every visit includes consultation, professional tools & products, and tidy-up before Pia leaves. Prices in CAD." Dotted leader lines between service name and price.

**Women's Cuts & Styling**
| Service | Price |
|---|---|
| Haircut & Style | Starting at $60 |
| Wash, Cut & Blow-Dry | $60 |
| Trim & Tidy | $25 |
| Blow-Dry / Styling only | $35 |
| Senior's Package (increases upon additional items requested) | Starting at $40 |

**Colour & Perms**
| Service | Price |
|---|---|
| Roots Touch Up | $70 |
| Full Colour | Starting at $130 |
| Partial Highlights | $80 |
| Full Highlights | Starting at $150 |
| Perm | Starting at $125 |

**Children's Cuts** (starting at $25)
| Service | Price |
|---|---|
| Buzz Cut | $25 |
| Kids' Haircut | $35 |

**Travel & Driving Rate** (distinct dark berry card) [CONFIRM structure]
| Zone | Fee |
|---|---|
| Within Winnipeg city limits | $10 flat per visit |
| Outside city limits (Headingley, East St. Paul, Oakbank & area) | $10 + $0.75/km |
| Group visits (3+ services) | Travel free |

Key message: one flat travel fee per visit, not per person. Book the family together and split it.

### 2.5 Booking
Two columns: form (left) and sidebar (right, with the round logo).

**Form fields:** Name*, Phone*, Email, Neighbourhood/Address*, Service dropdown (Haircut & Style, Wash Cut & Blow-Dry, Trim & Tidy, Blow-Dry/Styling, Roots Touch Up, Full Colour, Partial Highlights, Full Highlights, Perm, Senior's Package, Kids' Buzz Cut, Kids' Haircut, Family/Group visit), How many people (1/2/3/4+), Preferred date, Preferred time (Morning 9-12 / Afternoon 12-4 / Evening 4-7 / Flexible), Notes ("Kids' ages, hair type, parking notes, accessibility...").
Submit: "Send booking request". Below: "This isn't a confirmed appointment yet. Pia will call or email you to lock in the time."

**Sidebar (icons, no emojis):** Call or text 204-795-9404 / Email supremecuts@gmail.com / Service area: Winnipeg & surrounding communities / Hours: Mon-Sat, by appointment [CONFIRM] / round badge logo.

---

## 3. Booking to email (supremecuts@gmail.com)

Use **FormSubmit.co**: free, no account, no backend, works on any static host so you keep full control of the code and domain.

```html
<form action="https://formsubmit.co/supremecuts@gmail.com" method="POST">
  <input type="hidden" name="_subject" value="New SupremeCuts booking request!">
  <input type="hidden" name="_template" value="table">
  <input type="hidden" name="_captcha" value="false">
  <input type="hidden" name="_next" value="https://YOURDOMAIN.com/thank-you.html">
  <input type="text" name="_honey" style="display:none">
  <!-- all booking fields with name="" attributes -->
</form>
```

The first submission triggers a one-time activation email to supremecuts@gmail.com; click it once and every request afterward arrives as a tidy table email. Alternatives with a dashboard: Web3Forms or Formspree. If building in Base44, its native email notification integration may be used instead, with FormSubmit kept as documented fallback. Make the phone a tel: link and the email a mailto: link site-wide.

**Domain plan:** static HTML/CSS/JS means you can export the code and host free on Netlify, Vercel, or GitHub Pages, then point supremecuts.ca (or similar) at it.

---

## 4. READY-TO-PASTE PROMPT for Replit / Base44

Copy everything between the lines. Upload the 3 image files (wordmark logo, round badge logo, photo of Pia in her living room) and tell the tool their filenames.

---

Build a complete 4-page marketing website for **SupremeCuts Hairdressing**, a mobile hair salon in Winnipeg, Manitoba run by Pia Dimaggio Harb (42 years of experience; cuts, colour, and styling for women and children; she travels to clients' homes). Build it as **static HTML, CSS, and vanilla JavaScript only**, no framework and no database, so the code can be exported and hosted on any domain. Files: index.html, about.html, services.html, booking.html, thank-you.html, styles.css, script.js. Fully responsive down to 360px, semantic HTML, visible keyboard focus states, and respect prefers-reduced-motion.

**QUALITY BAR.** The styling must be impeccable and hand-crafted, at the level of a professional design studio: a consistent spacing scale, a deliberate type scale, refined shadows, and polished hover and focus states. Use Google Fonts and carefully written custom CSS with CSS variables for every colour and radius token below. Do not use any emoji characters anywhere on the site. Do not use generic template copy or filler text; use exactly the copy specified here. Do not use em dashes anywhere in any text.

**DESIGN DIRECTION.** Vibrant, beautiful, colourful, warm, and flowing. Absolutely NO blocky layouts, NO hard straight edges between sections, NO abrupt colour transitions.
- Palette: ivory background #FFF9F4; blush washes #FDEDE9; rose accents #FBE0DA; primary brand red #E30613 (matches the logo) for buttons and accents; deep berry #43101E for headings, dark bands, and footer; body text #5A2733; soft gold #E8A93D for small highlights. Blend section backgrounds with gradients.
- Typography: "Fraunces" for all headings (weights 400 to 600; use italic red for one emphasized phrase in the main headline); "Nunito Sans" for body and UI (400/700/800).
- Shape language: EVERY transition between differently coloured sections uses a curved SVG wave divider, never a straight edge. Buttons are pill shaped (border-radius 999px). Cards have 24 to 32px radius and soft diffuse shadows like 0 18px 45px rgba(67,16,30,.10). The About photo sits inside an organic blob shape with uneven border-radius such as 48% 52% 45% 55% / 52% 46% 54% 48%.
- Signature motif: thick, rounded, flowing SVG ribbon curves in soft rose tones, like flowing strands of hair, floating behind the hero and behind CTA bands, echoing the wave in the round logo.
- Icons: create a small set of custom inline SVG line icons (rounded 1.8px strokes, caricature style, in the brand red, or light rose #FFB3A3 on dark backgrounds): scissors, comb, hair dryer, calendar, car, house, sparkle, heart, child, colour palette, phone, envelope, map pin, clock. Use these everywhere an icon is called for. Never use emoji.
- Motion: gentle fade and rise on section load, cards lift slightly on hover, primary buttons lift with a deeper shadow. Subtle and elegant.

**IMAGES PROVIDED:** (1) the red "supremecuts hairdressing" wordmark logo with scissors; (2) the round red badge logo; (3) a photo of Pia in her living room.
Logo placement: the round badge logo goes in the top left of the sticky nav (about 52px tall, links to home) and in the booking page sidebar, and is the favicon. The full wordmark logo is displayed large and centered at the very top of the home hero, up to about 560px wide, above the headline. In the footer the wordmark appears inverted to white. The living room photo is used only on the About page inside the organic blob mask.

**GLOBAL:** Sticky frosted-glass nav: round logo left; links right: Home, About Pia, Services & Pricing, and "Book a Visit" as a red gradient pill button. Footer in deep berry with a curved top edge: white wordmark, tagline "Winnipeg's mobile hair salon. 42 years of experience, delivered to your door with love.", explore links, and contact with the SVG phone, envelope, and pin icons: phone 204-795-9404 as a tap-to-call tel: link, email supremecuts@gmail.com as a mailto: link, and "Winnipeg, Manitoba". Fine print: (c) SupremeCuts Hairdressing, Pia Dimaggio Harb.

**HOME (index.html):**
1. Hero on a blush gradient with ribbon curves behind, centered layout: the large wordmark logo at the top; below it an eyebrow pill with the scissors icon reading "Mobile Hair Salon, Winnipeg"; H1 "Beautiful hair, right at your door" with "your door" in italic red; paragraph "SupremeCuts brings 42 years of professional hairdressing to your home. Cuts, colour, and styling for women and children. No travel, no waiting rooms, just great hair in your own comfy chair."; primary button "Book a home visit" linking to booking.html and soft button "See services & pricing" linking to services.html.
2. Berry trust strip with curved top and bottom edges, four items with SVG icons: "42, Years of experience" / "Women & children welcome" (heart) / "We come to you, all of Winnipeg" (car) / "Salon quality, home comfort" (house).
3. Section "Getting gorgeous is easy" with subtext "Three simple steps between you and your best hair day, without ever leaving home." Then exactly ONE horizontal row of THREE equal cards using grid-template-columns: repeat(3, 1fr) on desktop, collapsing to a single column only under 840px; it must never render as a 2 by 2 grid. Cards: "1 Request a visit" (calendar icon): "Fill in the quick booking form with your address and preferred day. Pia confirms by phone or email within 24 hours." / "2 Pia comes to you" (car icon): "She arrives with everything needed: professional tools, cape, and products. All you need is a chair and a plug." / "3 Enjoy your new look" (sparkle icon): "Relax in your own space while 42 years of skill work their magic. Perfect for busy moms, seniors, and wiggly kids."
4. Red gradient CTA band with a white ribbon swirl: "Ready for a fresh look?", "Booking takes less than a minute, and your salon chair is already waiting in your living room.", white button "Book your visit today" to booking.html.
Do NOT include any reviews or testimonials section.

**ABOUT (about.html):** Living room photo in the organic blob mask beside the story. Heading "Pia Dimaggio Harb", italic red subheading "42 years behind the chair. Now the chair comes to you." Paragraph 1: "Pia has been making people feel beautiful since she first picked up her shears more than four decades ago. After years of salon work, she saw how many people struggled to get to appointments: new mothers, seniors, and families with young children. So she decided to bring the salon to them." Paragraph 2: "Today, SupremeCuts serves homes across Winnipeg with professional cuts, colour, and styling for women and children of every age. Pia's gentle, patient approach makes even the most nervous little ones smile through their haircut." Icon chips: Precision cuts (scissors), Colour & highlights (palette), Great with kids (child), Senior-friendly (heart), Winnipeg based (pin). Then "What clients love about Pia" as one row of three cards: "Warm & unhurried": "Your appointment is never rushed. Pia listens first, cuts second." / "Wonderful with kids": "Fidgety toddlers and tender-headed teens, all handled with patience and humour." / "Comfort of home": "Ideal for anyone who finds salons tiring, stressful, or hard to get to." End with a CTA band "Come say hello" and button "Book with Pia".

**SERVICES & PRICING (services.html):** Intro: "Every visit includes consultation, professional tools & products, and tidy-up before Pia leaves. Prices in CAD." Groups styled as soft cards with dotted leader lines between service name and price.
- Women's Cuts & Styling (hair dryer icon): Haircut & Style, "Consultation, cut, and finish", Starting at $60; Wash, Cut & Blow-Dry, "The full refresh", $60; Trim & Tidy, "Quick maintenance between cuts", $25; Blow-Dry / Styling only, "For events and special days", $35; Senior's Package, "Gentle, unhurried appointments. Price increases with additional items requested", Starting at $40.
- Colour & Perms (palette icon): Roots Touch Up $70; Full Colour, Starting at $130; Partial Highlights $80; Full Highlights, Starting at $150; Perm, Starting at $125.
- Children's Cuts (child icon), note "Patient, playful haircuts. Starting at $25.": Buzz Cut $25; Kids' Haircut $35.
- Travel & Driving Rate in a distinct dark berry card (car icon): Within Winnipeg city limits, $10 flat per visit; Outside city limits (Headingley, East St. Paul, Oakbank & area), $10 + $0.75/km; Group visits with 3 or more services, travel free. Emphasize: "One flat travel fee per visit, not per person. Book the whole family together and split it!"
End with a CTA band "Found what you need?" and button "Request an appointment".

**BOOKING (booking.html):** Heading "Request your home visit", subtext "Fill this in and Pia will get back to you within 24 hours to confirm." Two columns: the form and a sidebar card. Sidebar "Prefer to talk?" with SVG icons: phone 204-795-9404, email supremecuts@gmail.com, service area "Winnipeg & surrounding communities", hours "Mon-Sat, by appointment", and the round badge logo at the bottom.
Form fields: Name (required), Phone (required), Email, Neighbourhood/Address (required), Service dropdown (Haircut & Style, Wash Cut & Blow-Dry, Trim & Tidy, Blow-Dry / Styling, Roots Touch Up, Full Colour, Partial Highlights, Full Highlights, Perm, Senior's Package, Kids' Buzz Cut, Kids' Haircut, Family / Group visit), How many people (1, 2, 3, 4+), Preferred date (date input), Preferred time (Morning 9-12, Afternoon 12-4, Evening 4-7, Flexible), Notes textarea with placeholder "Kids' ages, hair type, parking notes, accessibility...". Submit button "Send booking request". Below it: "This isn't a confirmed appointment yet. Pia will call or email you to lock in the time."
**Email delivery:** wire the form to send every submission to supremecuts@gmail.com using FormSubmit.co: form action="https://formsubmit.co/supremecuts@gmail.com" method="POST", hidden inputs _subject="New SupremeCuts booking request!", _template="table", _captcha="false", _next pointing to thank-you.html, and a hidden _honey honeypot field for spam. Give every visible field a proper name attribute so it appears in the email. If this platform has its own native email notification feature you may use that instead, but keep the FormSubmit markup as a documented fallback in a code comment. Create thank-you.html styled like the rest of the site: "Thank you! Your request is on its way to Pia. She'll be in touch within 24 hours." with a button back home.

**SEO & polish:** unique title and meta description per page (mention "mobile hair salon Winnipeg", "haircuts at home Winnipeg", "mobile hairdresser for seniors and kids Winnipeg"); Open Graph tags; LocalBusiness JSON-LD schema with the business name, phone, email, and Winnipeg service area; favicon generated from the round badge logo; descriptive alt text on all images.

---

*End of paste block.*

---

## 5. Launch checklist
1. [CONFIRM] the travel fee structure and hours with Pia.
2. Submit the booking form once after launch and click FormSubmit's one-time activation email in supremecuts@gmail.com.
3. Buy the domain (e.g., supremecuts.ca), export the code from Replit/Base44, host free on Netlify, Vercel, or GitHub Pages, and point the domain at it.
4. Create a free Google Business Profile (mobile hair salon, service-area business, Winnipeg) and link the site. This is where most local bookings will come from.
5. Later: collect 2 or 3 real client reviews and add a testimonials section.
