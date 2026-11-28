# Lighthouse results (mobile)

Three consecutive runs against the live deployment, on 28 Nov 2026 between
21:33 and 21:34 UTC (29 Nov, 03:03–03:04 IST). Full reports are in this folder
(`mobile-run-N.report.html` to view, `.report.json` raw data).

| Run | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | ----------- | ------------- | -------------- | --- | --- | --- | --- | --- | ----------- |
| 1   | **100**     | 100           | 100            | 100 | 1.1 s | 1.4 s | 0 ms | 0 | 1.1 s |
| 2   | **100**     | 100           | 100            | 100 | 1.1 s | 1.3 s | 0 ms | 0 | 1.1 s |
| 3   | **100**     | 100           | 100            | 100 | 1.1 s | 1.2 s | 0 ms | 0 | 1.1 s |

Requirement: mobile Performance ≥ 90 → **met (100 in all three runs)**.

## Test conditions

- **URL:** https://apex-restaurant-landing.vercel.app/ (Vercel production)
- **Tool:** Lighthouse 12.2.1 CLI, headless Google Chrome 158, macOS
- **Form factor:** mobile (Lighthouse default: 412 px wide emulated Moto G Power)
- **Throttling:** simulated: 150 ms RTT, 1.6 Mbps throughput, 4× CPU slowdown
- **Categories:** performance, accessibility, best-practices, seo

## Reproduce

```bash
npx lighthouse@12.2.1 https://apex-restaurant-landing.vercel.app/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --chrome-flags="--headless=new" --output=html --output-path=./lighthouse.html
```

Scores vary slightly between machines and networks. Chrome DevTools →
Lighthouse → Mode: Navigation, Device: Mobile gives an equivalent run.

## What keeps the score high

- No web fonts (system font stack), so text paints on the first frame.
- The hero WebP (16 KB) is preloaded from `index.html` with high priority; it
  is the mobile Largest Contentful Paint element.
- Menu images are lazy-loaded, and every image has width/height set, giving
  zero layout shift.
- One small JS bundle (~52 KB gzip) and CSS (~3 KB gzip), with no other dependencies.
