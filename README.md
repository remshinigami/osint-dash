# Recon Dashboard

Clean grey/white passive reconnaissance interface. No logo, no brand name — just a search box and target type (Username / Email / Phone) with 30 module cards.

## Authorized use only

Only scan assets you own or have explicit written permission to assess. This tool uses passive, public sources only. It does not perform password-reset enumeration, token extraction, or any authenticated access against third-party accounts.

## Modules (30)

Network/DNS: DNS A, DNS MX, DNS TXT, DNS NS, WHOIS
Certificates/Web: crt.sh CT log, SSL info, HTTP headers
Username: GitHub user, GitHub repos, GitLab, Reddit, Twitter/X, Instagram, TikTok, Pinterest, GitHub code search
Email: Gravatar, Breach index check (sim), Paste sites (sim), Format validation, MX lookup
Phone: Format validation, Carrier lookup (sim), Line type (sim), Location (sim), VOIP check (sim)
Infrastructure: IP geolocation (sim), ASN lookup (sim), Reverse DNS (sim), Shodan (sim), Censys (sim)

Modules marked "(sim)" return clearly-labeled educational simulations because they require API keys or authentication. Live modules attempt public, unauthenticated API calls (GitHub, Reddit, Gravatar, crt.sh) and degrade gracefully when CORS, rate limits, or 404s occur.

## Deploy

Static site — deploy anywhere (Cloudflare Pages, Netlify, Vercel, GitHub Pages).