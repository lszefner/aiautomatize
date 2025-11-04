# AI Automatize Website

A modern, multilingual landing page for AI Automatize - a service that helps businesses integrate AI-powered automation to improve conversion rates, save time, and scale operations.

**Live Site:** [https://www.aiautomatize.online](https://www.aiautomatize.online)

## Features

- 🌍 **Multi-language Support** - English, Spanish, and French
- 📧 **Email Subscription** - Integrated email capture with webhook processing
- 📅 **Calendly Integration** - Schedule meetings directly from the site
- 🎨 **Modern UI** - Built with Tailwind CSS and animated components
- ⚡ **Performance** - Next.js 15 with React Server Components
- 🔍 **SEO Optimized** - Automatic sitemap generation
- 📊 **Analytics** - Vercel Analytics integration

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Headless UI, Lucide React
- **Animations:** AOS (Animate On Scroll), React Typed
- **Scheduling:** React Calendly
- **Deployment:** Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd website
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a `.env.local` file in the root directory:

```env
EMAIL_WEBHOOK_URL=https://your-webhook-url-here
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
website/
├── app/
│   ├── api/
│   │   └── proxy-email/      # Email subscription API endpoint
│   ├── contexts/
│   │   └── LanguageContext.tsx  # Multi-language context provider
│   ├── translations/         # Translation files (en, es, fr)
│   ├── css/                   # Global styles
│   ├── layout.tsx             # Root layout
│   └── (default)/
│       └── page.tsx          # Home page
├── components/
│   ├── landing/              # Landing page components
│   │   ├── hero-home.tsx     # Hero section with email form
│   │   ├── features-planet.tsx
│   │   ├── method.tsx
│   │   ├── large-testimonial.tsx
│   │   └── cta.tsx           # Call-to-action with Calendly
│   └── ui/                   # Reusable UI components
│       ├── header.tsx
│       ├── footer.tsx
│       └── logo.tsx
├── public/                   # Static assets
└── package.json
```

## Environment Variables

Create a `.env.local` file with the following variables:

```env
# Email Webhook URL
# This is the webhook URL for processing email subscriptions
EMAIL_WEBHOOK_URL=https://primary-production-3b08.up.railway.app/webhook/ba0ad847-da14-4649-9e22-ab6ed239386d
```

**Note:** Never commit `.env.local` to version control. It's already included in `.gitignore`.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run postbuild` - Generate sitemap (runs automatically after build)

## Features Overview

### Email Subscription

The email subscription form in the hero section:

- Validates email format client-side
- Sends to `/api/proxy-email` endpoint
- Includes language context for proper routing
- Shows success/error messages
- Processes through webhook integration

### Multi-language Support

The site supports three languages:

- English (`en`)
- Spanish (`es`)
- French (`fr`)

Language switching is handled via `LanguageContext` and translation files are located in `app/translations/`.

### API Routes

- `/api/proxy-email` - POST endpoint for email subscriptions
  - Validates email and language
  - Forwards to configured webhook URL
  - Returns JSON response with success/error status

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in the Vercel dashboard
4. Deploy

### Other Platforms

The site can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- AWS Amplify
- Self-hosted with Node.js

Make sure to:

- Set all required environment variables
- Run `npm run build` before deployment
- Configure the production domain in `next-sitemap.config.js`

## Customization

### Adding Translations

Edit the translation files in `app/translations/`:

- `en.ts` - English
- `es.ts` - Spanish
- `fr.ts` - French

Add new keys to the `types.ts` file to maintain type safety.

### Styling

The project uses Tailwind CSS. Customize styles in:

- `tailwind.config.js` - Tailwind configuration
- `app/css/style.css` - Global styles
- Component files - Inline Tailwind classes

### Content

Update content by editing:

- Translation files for text content
- Component files in `components/landing/` for layout
- `app/layout.tsx` for metadata

## Security Notes

- ✅ Webhook URLs are stored in environment variables
- ✅ Email validation is performed both client and server-side
- ✅ API routes include error handling
- ⚠️ Never commit `.env.local` or expose API keys

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

---

Built with ❤️ using Next.js and Tailwind CSS
