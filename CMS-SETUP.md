# TGC Technology Website Manager

This version includes a no-code admin portal at `/admin/` powered by Decap CMS. Decap provides a web editor for content, image uploads, news posts, services, logos, social links and color settings.

## What you can change from the portal

- Company name, phone, email, WhatsApp and location
- Main logo, footer logo and favicon
- Facebook, Instagram, TikTok and LinkedIn links
- Primary/secondary/background/text colors
- News section text and background image
- Problem-section background image
- Service titles, descriptions, bullet points and service images
- News posts, categories, dates, descriptions and images
- Publish/unpublish news items

## One-time connection

The admin portal needs a Git repository because it saves changes to the website content. In `admin/config.yml`, replace:

`YOUR_GITHUB_USERNAME/YOUR_TGC_WEBSITE_REPOSITORY`

with the GitHub repository containing this website, and set `site_url` to your real website address. Your hosting should rebuild/deploy when changes are pushed to the repository.

For production authentication, configure the GitHub OAuth endpoint used by your hosting/provider. Do not put a GitHub password or personal access token into the website files.

Once connected, you visit:

`https://YOUR-DOMAIN.example/admin/`

log in, and use the editor instead of changing code.
