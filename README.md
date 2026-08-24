This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Email setup

This project uses Resend for transactional email delivery. To enable contact form emails:

- Copy `.env.example` to `.env` and set your values.
- Add your Resend API key to `RESEND_API_KEY`.
- Set `EMAIL_FROM` to the display address you want (for example: `"Alder Legal Partners <onboarding@yourdomain.com>"`).
- Set `INQUIRY_TO_EMAIL` to the recipient address that should receive intake messages.

When `RESEND_API_KEY` is not set the contact route will return an error indicating email delivery is not configured.

### Test email delivery locally

Start the dev server and POST to the test endpoint to preview or send a test email:

```bash
npm run dev
# then in another terminal (replace address if needed):
curl -X POST "http://localhost:3000/api/email/test" \
	-H "Content-Type: application/json" \
	-d '{"to":"you@yourdomain.com"}'
```

If `RESEND_API_KEY` is not set the route will return a JSON preview of the message that would be sent. If the API key is set the route will attempt delivery and return the Resend response.
