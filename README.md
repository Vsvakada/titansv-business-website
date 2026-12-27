# TitanSV LLC website

A lightweight static website for Cloudflare Pages. No build framework, paid dependency, server, or API token is required for this initial version.

## Files
- `index.html`: homepage and service overview
- `styles.css`: responsive styling
- `script.js`: mobile navigation and email-based inquiry form
- `privacy.html`, `terms.html`: starter privacy notice and disclosures
- `assets/favicon.svg`: site icon

## Upload to GitHub
1. Open `https://github.com/Vsvakada/titansv-business-website`.
2. Select **Add file → Upload files**.
3. Upload the contents of this ZIP (the files and folders inside it, not the ZIP file itself).
4. Commit website changes to the `website-redesign` branch for review. Do not merge into `main` until the preview is approved.

## Deploy with Cloudflare Pages
1. In the correct Cloudflare account, open **Workers & Pages → Create application → Pages → Connect to Git**.
2. Select `Vsvakada/titansv-business-website` and branch `website-redesign` for a separate preview deployment.
3. Choose **None** for framework preset.
4. Leave build command blank if allowed. If the form requires a command, use `exit 0`.
5. Set build output directory to `.` (a single dot, meaning repository root).
6. Deploy and test the generated `*.pages.dev` URL.

Do not use `npx wrangler deploy` for this static Pages project. Do not change domain DNS, merge into `main`, or remove the old live site until the preview is tested and explicitly approved.

## Contact form
The form posts to `functions/api/lead.js`, which emails each lead through Resend.
1. Create a Resend account and verify titansv.com (it gives you DNS records to add).
2. In Cloudflare Pages settings add `RESEND_API_KEY` (secret), `LEAD_FROM` (e.g. `TitanSV Website <leads@titansv.com>`) and `LEAD_TO`.
3. Redeploy, submit a test lead and confirm it arrives.

Deploy from Git (functions do not run from a dashboard drag-and-drop upload). Keep the `functions` folder at the repository root.

## Before going live
- Verify business contact details and all licensing statements.
- Confirm current pricing and scope for estate-planning packages before publishing a price.
- Test the form, mobile layout, privacy and terms pages.
- Add verified Telugu and Hindi translations before advertising multilingual support. The current page lists those languages as contact languages but is written in English.
- Obtain appropriate legal/compliance review for insurance, financial services, privacy and state-specific disclosures.
