# PayAssure — Portfolio

This workspace now contains a Next.js + TypeScript + Tailwind scaffold for PayAssure.

Quick start:

```bash
# from /home/wilfred/payassure/portfolio
npm install
npm run dev

# then open http://localhost:3000
```

Notes:
- The Next.js app files are in the `pages/` and `components/` folders.
- Tailwind is configured via `tailwind.config.cjs` and PostCSS.

## Docker

Build and run the production app with Docker Compose:

```bash
docker compose up --build
```

Open http://localhost:3000. To enable contact form email delivery, provide
`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and
`COMPANY_EMAIL` in the environment before starting Compose. The app can run
without these values, but email submissions require SMTP configuration.

The Docker image uses Next.js standalone output and runs the web app only; no
database service is configured in this project.
# portfolio
# portfolio
