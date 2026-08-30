# Alder Legal Partners

Next.js website for Alder Legal Partners.

## Getting started

Copy `env.example` to `.env.local` and configure the values before deploying. The deployment requires `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, and `INQUIRY_TO_EMAIL`. Set `REDIS_URL` to persist the firm phone setting across serverless deployments.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deploying to Vercel

Configure the environment variables in **Vercel Project Settings → Environment Variables** before promoting a deployment. The previous unrestricted test-email endpoint has been removed.
