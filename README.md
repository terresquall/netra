# Netra

Jyotish (Vedic astrology) birth chart generator with social logins.

## Stack

- Next.js 15 (App Router)
- Auth.js (NextAuth) for Google + Facebook login
- Planned: Jyotish calculation library (JS or PHP backend)

## Getting Started

```bash
npm install
cp .env.example .env.local
# Add your Google and Facebook OAuth credentials
npm run dev
```

## Environment Variables

See `.env.example`.

## Next Steps

- [ ] Wire up real chart calculation
- [ ] User profile + saved charts
- [ ] Place geocoding for accurate lat/long
- [ ] Chart visualization
