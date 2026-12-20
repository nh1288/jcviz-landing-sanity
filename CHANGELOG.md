# CHANGELOG - JCVIZ Landing Page

## [2026-12-20] Investor-ready: real images + project-brief form + content from CMS
- Anh that tu Sanity cho Hero / Feature Project / Selected Frames / Services qua `next/image` (AVIF/WebP + blur LQIP, hero `priority`, alt bat buoc). Field anh trong -> placeholder trung tinh, khong vo layout. next.config `formats` + `IMAGE_FRAGMENT` them width/height/lqip + component `SanityImage`.
- Feature Project CMS-hoa (singleton `featureProject`) -> xoa het chuoi mau hardcode (Crescent Bay, Riverbend Heights, Villa Aria, Boulevard 88, Crescent Park, Aurora Bay, The Spire) + "Q3 2026" khoi code; fallback trung tinh.
- Nhan booking = field + toggle an/hien (`finalCta.showBooking`), sua qua /studio.
- Form "Send Project Brief" thay mailto: name/company/email/phone/projectType/deadline/fileLink/notes -> `POST /api/brief` -> email ve studio qua Resend; validate + honeypot + min-fill-time + rate-limit nhe (in-memory); trang thai success/error. Nut Zalo (`siteSettings.zaloUrl`). **Email-only, KHONG ghi Sanity -> KHONG can write token tren Vercel (giu rule bao mat).**
- Reveal <=0.6s + nhay anchor hien ngay + `scroll-margin-top` chong header che; giu `prefers-reduced-motion`.
- Dep moi: `resend` 6.50.0 (ghi `docs/DEPENDENCIES.md`).
- Verify: tsc pass; dev `/` + `/studio` 200; `/api/brief` 422 (thieu field) / 503 (chua co key) / silent-drop (honeypot + fast-bot). Lighthouse/LCP/CLS + build prod + Vercel preview = SAU khi push (build local fail do exFAT).
- ⚠️ CAN lam de chay that: tren Vercel them `RESEND_API_KEY` + `STUDIO_NOTIFY_EMAIL` (+ optional `BRIEF_FROM_EMAIL`); upload anh that + dien noi dung + Zalo link qua /studio.

## [2026-06-13] Nang cap quan tri Studio (admin UX) — Tier 1 + drag-to-reorder
- Desk structure tuy bien (sanity/deskStructure.ts): sidebar theo thu tu trang (Hero -> ... -> Final CTA), singleton mo 1-click (bo "list of one"), divider tach nhom Settings (Site/Contact/SEO). Wire qua structureTool({structure}).
- Field groups (tab) cho singleton lon: Hero (Content/Buttons/Details), Final CTA (Content/Buttons), Site Settings (Brand/Navigation/Footer).
- Keo-tha sap xep: them @sanity/orderable-document-list@1.5.1 + orderRankField (an) cho 6 collection (service/value/projectType/process/portfolio/team); structure dung orderableDocumentListDeskItem. Frontend GROQ doi sang `order(orderRank asc, order asc)` -> chua drag (orderRank null) thi giu nguyen thu tu `order` cu, KHONG regression khi deploy; drag trong Studio moi chiem uu tien.
- Studio-only (tru phan GROQ order doi them khoa phu, da verify giu nguyen output). KHONG doi visual.
- Verify: tsc --noEmit pass; dev server `/` (services dung thu tu) + `/studio` HTTP 200, khong loi compile.

## [2026-06-13] Presentation tool — live draft preview / visual editing
- Them presentationTool() + route /api/draft-mode/enable (next-sanity) & /disable. RootLayout render <VisualEditing/> CHI khi draft mode bat.
- getLandingContent fetch perspective `drafts` + stega CHI khi draft mode ON va co read token; nguoc lai dung published reader nac danh nhu cu.
- An toan: KHONG co SANITY_API_READ_TOKEN -> public site y nguyen (published, khong stega, khong overlay). Route enable tra 401 (khong crash) khi thieu token.
- ⚠️ Noi rule co chu dich (user duyet 2026-06-13): de preview tren PRODUCTION, OWNER tu them `SANITY_API_READ_TOKEN` (Viewer role) vao Vercel (Production env) + `.env.local` -> redeploy. Truoc do rule la "KHONG push READ_TOKEN len Vercel".
- Verify: tsc pass; dev `/` 200 (no stega), `/studio` 200 (Presentation load), enable route 401 khi chua co token, khong loi.

## [2026-06-13] Them section Studio / Team (CMS-backed)
- Section moi "Studio" (the people behind the frames) chen giua Portfolio va Final CTA, route `/` id `#studio`.
- CMS-backed day du: singleton `studioSection` (so + tagline + headline + paragraphs) + collection `teamMember` (name, role, focus, portrait, order, visible). Admin sua qua /studio.
- Portrait optional -> fallback monogram gold tu initials (giong placeholder cua portfolio/projectType).
- Tang tich hop: lib/types.ts (StudioData + TeamMember) · fallbackContent (1 studio + 4 member mau) · sanity schema (2 file moi + index + singleton enforcement) · queries (STUDIO_SECTION + TEAM_MEMBERS) · getLandingContent (fetch + fallback buildStudio) · component Studio.tsx · globals.css (.studio-roster grid 4/2/1 + monogram) · seed-sanity.ts (studio + team seedable).
- Visual giu nguyen brand cinematic dark editorial (Cormorant + JetBrains Mono + gold), reuse .section-head + data-reveal.
- Verify: tsc --noEmit pass; dev server `/` + `/studio` HTTP 200, render section + roster + monogram, khong loi compile. (next build local van skip vi exFAT.)
- CHUA push -> chua deploy production (cho user OK). Neu seed lai noi dung: chay `npm run seed:sanity`.

## [2026-05-30] SEO / a11y / security quick wins (audit Nhom 1)
- SEO: them metadataBase, canonical, day du Open Graph + Twitter card.
- OG image: them public/og-default.png (branded dark-premium 1200x630) lam fallback; anh Sanity (seo.ogImageUrl) van uu tien khi co.
- Favicon: them public/icon.svg + metadata.icons (truoc day tab trinh duyet trong).
- SEO crawl: them public/robots.txt (chan /studio, /api) + public/sitemap.xml.
- A11y: them :focus-visible (gold ring) cho moi element tuong tac.
- Mobile: fix marquee bi vo o <=640px (scale font/gap).
- Security: them security headers trong next.config.mjs (X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy, HSTS). Chua bat CSP (Studio can inline script — can lam rieng).
- Verify: tsc --noEmit pass; dev server render dung <head> + phuc vu static assets 200. (Luu y: `next build` local KHONG chay duoc vi o D: la exFAT -> readlink fail; Vercel/Linux build binh thuong.)
- KHONG dung: Sanity schema (imageWithAlt .warning->.error van pending, can xac nhan).

## [Migration 2026-05-30]
Chuyen workspace tu D:\00 ANTIGRAVITY\04.JCVIZ Landing Page -> D:\JCVIZ-AI\JCVIZ-WEB.
WP theme cu + backup chuyen sang _legacy-wordpress\ (cold storage).
Production (Vercel/GitHub) khong doi.

## [History]
Migration WordPress theme -> Next.js + Sanity CMS. 35 docs seeded.
Webhook revalidation live (<8s). Routes / + /studio HTTP 200.
