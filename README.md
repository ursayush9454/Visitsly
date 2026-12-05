# Visitsly — Marketing Website

Static website for Visitsly (AI real estate CRM and WhatsApp sales automation, UAE & India). No build step.

```
/                                  index.html  Home
/real-estate-crm/                  Real estate CRM (UAE)
/real-estate-whatsapp-automation/  WhatsApp automation
/real-estate-lead-management/      Lead management & scoring
/automatic-site-visit-booking/     Site visit booking
/real-estate-sales-automation/     Sales automation hub
/crm-for-real-estate-brokers/      Brokers & agencies
/crm-for-property-developers/      Developers & off-plan
/pricing/                          Pricing (AED)
/india/                            India hub (INR)
/blog/                             Blog index + articles
/demo/  /contact/  /privacy/  /terms/   (folder/index.html, clean URLs)
robots.txt  sitemap.xml  favicon.ico  og-image.png
assets/css/saas.css                Design layer used by the original pages
assets/css/pages.css               Shared styles for the landing pages and blog
assets/js/site.js                  Menu + dormant analytics hook
assets/img/                        Logo, favicons
```

Run locally from the project root: `python3 -m http.server 8000` and open http://localhost:8000
(Links are root-relative, so serve from the project root; opening files directly via file:// will not resolve them.)

"Signup for free" buttons go to https://visitsly.com/login. Analytics: no GA4 tag is installed; see IMPLEMENTATION-REPORT.txt.
