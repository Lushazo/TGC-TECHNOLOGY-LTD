# TGC Technology LTD — One Page Website

This is the one-page version of the TGC main website.

Sections:
1. Home / Hero
2. Why TGC
3. Seven Solutions
4. Customer pain points
5. About TGC
6. Contact Us
7. Footer

The navigation scrolls to sections on the same page.

Future changes:
- Business details, social links, photographs and the seven services are in `site-config.js`.
- Main layout/functionality is in `one-page.js`.
- Design is in `styles.css`.
- Replace stock Unsplash photographs with TGC's own real photographs when available.
- The contact form currently uses `mailto:` and should later be connected to a secure backend when merchant accounts/backend services are integrated.


## WhatsApp quick button
A floating "Chat on WhatsApp" button is now visible at the bottom-right of every screen.
The destination number is controlled by `company.whatsapp` in `site-config.js`.
Replace the placeholder number with TGC's real WhatsApp business number before launch.


## Smart personal-question handover
Personal/account-specific questions trigger a privacy-safe handover. The visitor must agree before a phone/WhatsApp number is requested. The number is then used to prepare a WhatsApp message for the TGC team and, when `company.adminLeadEndpoint` is configured, the lead is POSTed to the secure admin backend.

Do not collect passwords, OTPs, card numbers, banking PINs, or other highly sensitive information in chat.


## Visible chatbot
The website now has a clearly visible blue **Ask TGC Tech** floating button above the WhatsApp button. It opens the customer assistant without leaving the page.


This repair preserves the previous page renderer, CSS and image configuration. Only the broken chatbot injection was replaced with a valid DOM-based implementation.


### Service 07 updated
Creative, Design, Printing & Media now includes:
- Professional Photography
- Videography
- Graphic/Creative Design
- Printing
- 2D Design
- 3D Design
