# Ditya Tours & Travels

Static business website for **Ditya Tours & Travels** — reliable, comfortable, and affordable taxi services across **Kachchh (Kutch), Rann Utsav, and Gujarat**.

- **Phone / WhatsApp:** `+91 70164 83748`
- **Hosting:** Netlify (zero-build static deployment)
- **Inquiry Capture:** Netlify Forms (`cab-inquiry`) + direct WhatsApp / Click-to-Call CTAs

## Project Structure

- `index.html` — SEO-optimized landing page with Services, Rann Utsav & Kachchh Tours, Popular Routes, Real Fleet Showcase, FAQ, JSON-LD Structured Data (`TaxiService` & `FAQPage`), and Netlify Forms booking inquiry form.
- `thank-you.html` — Form submission confirmation page.
- `404.html` — Custom 404 page.
- `css/styles.css` — Responsive design system and mobile sticky Call/WhatsApp bar.
- `js/main.js` — Mobile menu toggle, route/vehicle quick-fill into the inquiry form, FAQ accordion, and WhatsApp pre-filled inquiry helper.
- `images/` — Business logo (`logo.jpeg`), real fleet photos (`1.jpeg`–`12.jpeg`), and Kutch/Rann Utsav destination photography (`rann-utsav-hero.jpg`, `road-to-heaven-kutch.jpg`, `mandvi-kutch.jpg`).
- `netlify.toml` — Static publish directory (`.`), cache headers, and security headers.
- `robots.txt` & `sitemap.xml` — Search engine crawling and indexing configuration.

## Deploying to Netlify

1. Push this repository to GitHub/GitLab/Bitbucket (or drag-and-drop the folder in Netlify).
2. In Netlify, create a new site from Git with **Build command** left blank and **Publish directory** set to `.` (automatically picked up from `netlify.toml`).
3. **Verify Netlify Forms:** After the first deploy, open **Site configuration > Forms** (or **Forms** tab) in the Netlify dashboard to confirm `cab-inquiry` is detected.
4. **Enable Email / Webhook Notifications:** In Netlify **Forms > Form notifications**, add an email notification so every new taxi inquiry is emailed to you immediately.
5. **Update Domain URLs (if using a custom domain or custom Netlify subdomain):** Replace `https://ditya-tours-and-travels.netlify.app` in `index.html`, `robots.txt`, and `sitemap.xml` with your live site URL, then submit `sitemap.xml` in Google Search Console.
