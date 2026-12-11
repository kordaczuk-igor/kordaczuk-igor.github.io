# kordaczuk-igor.github.io

Portfolio of Igor Kordaczuk, full-stack TypeScript developer: <https://kordaczuk-igor.github.io/>

Case studies:

- [EazyBoosting](https://kordaczuk-igor.github.io/eazyboosting/): reverse marketplace on MedusaJS 2 + Next.js with Stripe, PayPal and Stripe Connect payouts (live in production)
- [LAiW](https://kordaczuk-igor.github.io/laiw/): legal-document store with OpenAI structured outputs, DOCX and PDF generation
- [AcademyPoint](https://kordaczuk-igor.github.io/academy-point/): billing system for a tutoring school, recurring orders and online payments
- [Cap-Man](https://kordaczuk-igor.github.io/cap-man/): academic Java project about multithreading

## How it is built

Plain HTML, one stylesheet and one small script. No build step: GitHub Pages serves the files as they are.

```
index.html            home page
<project>/index.html  case studies (eazyboosting, laiw, academy-point, cap-man)
404.html              not-found page (root-absolute paths, GitHub Pages serves it for any missing URL)
style.css             design tokens, light and dark theme, all components
site.js               theme toggle, copy e-mail, table-of-contents highlight
assets/               original screenshots, videos and diagrams
assets/img/           optimized WebP images and 1200x630 Open Graph images
```

Fonts (Bricolage Grotesque, Geist, Geist Mono) load from Bunny Fonts, a GDPR-friendly mirror of Google Fonts.

## Run locally

```powershell
python -m http.server 8765
```

Then open <http://localhost:8765/>.

## Adding a video to a case study

1. Compress the recording and grab a poster frame:

   ```powershell
   ffmpeg -i raw.mp4 -vf "scale=1600:-2,fps=30" -c:v libx264 -crf 28 -preset slow -an -movflags +faststart assets/EB_Checkout.mp4
   ffmpeg -ss 00:00:03 -i assets/EB_Checkout.mp4 -frames:v 1 -q:v 3 assets/EB_Checkout.jpg
   ```

2. In `eazyboosting/index.html` the planned clips are already in place as HTML comments. Uncomment the matching block.
