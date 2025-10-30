# DM Golden Marine Products Trading (DM GMPT) Website

A simple businesss website built using Next.js, Tailwind CSS and some Shadcn. The company is an exporter from the Philippines and the website features thier current available products at the Products page. The Contact Us page features a message form for instant messaging besides featuring other ways to get in touch with the company. Due to most customers are in south east asia, the website also features a chinese translation. More language may be added later.

You may visit the site [HERE](https://)<!--To be updated once domain bought-->

## Getting Started

First, rename env.example to .env and provide email and credectial (app passowrd) for the message form at the Contact Us page to work.

You may add language by adding it in `app/locales` and editing the `src/components/LanguageToggle.tsx`.

To run the development server:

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

## Deploy to the Web

1. The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js. Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

2. Another common option is through Netlify.
   - Push project to Github.
   - Import selected repository (this) to Netlify.
