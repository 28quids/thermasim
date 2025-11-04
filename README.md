# Thermasim Website

Professional website for Thermasim - a UK-based thermal compliance consultancy specializing in Part O compliance and TM59 overheating assessments.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form
- **Deployment:** Vercel (recommended)

## Features

- ✅ Responsive, mobile-first design
- ✅ SEO optimized with metadata
- ✅ Professional design system
- ✅ Contact form with validation
- ✅ Portfolio/case studies system
- ✅ Service pages with pricing
- ✅ About page
- ✅ Privacy policy
- ✅ Fast performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── api/               # API routes
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio pages
│   ├── privacy-policy/    # Privacy policy
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── forms/            # Form components
│   ├── layout/           # Layout components (Header, Footer)
│   ├── sections/         # Page sections
│   └── ui/               # Reusable UI components
├── data/                 # Data files
│   └── projects.json     # Portfolio data
├── lib/                  # Utility functions
├── public/               # Static assets
│   └── images/          # Image files
└── types/               # TypeScript type definitions
```

## Managing Portfolio Projects

Portfolio projects are managed via the `data/projects.json` file. To add a new project:

1. Add project images to `public/images/projects/`
2. Add a new project object to `data/projects.json` following the existing structure:

```json
{
  "id": "unique-project-id",
  "title": "Project Title",
  "type": "Part O" | "TM59" | "Both",
  "category": ["residential", "part-o"],
  "location": "Location",
  "date": "YYYY-MM",
  "thumbnail": "/images/projects/thumb.jpg",
  "featured": true,
  "shortDescription": "Brief description",
  "challenge": "The challenge section",
  "solution": "The solution section",
  "results": "The results section",
  "images": ["/images/projects/img1.jpg"],
  "stats": {
    "units": 20,
    "area": "1,500m²",
    "timeline": "2 weeks"
  }
}
```

## Environment Variables

For production deployment, you may want to set up email notifications. Create a `.env.local` file:

```env
# Example for Resend email service
RESEND_API_KEY=your_api_key_here

# Or for other email services
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_password
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project to Vercel
3. Vercel will automatically detect Next.js and configure build settings
4. Set up any environment variables in the Vercel dashboard
5. Deploy!

### Other Platforms

The site can also be deployed to:
- Netlify
- AWS Amplify
- Cloudflare Pages
- Railway

## Customization

### Colors

Colors are defined in `tailwind.config.ts`:
- Primary: Deep Blue (#1e3a8a)
- Accent: Bright Orange (#f97316)

### Content

- **Home page:** `app/page.tsx`
- **Services:** `app/services/page.tsx`
- **About:** `app/about/page.tsx`
- **Contact info:** `components/layout/Footer.tsx` and `app/contact/page.tsx`

### Email Integration

To enable contact form email notifications:

1. Choose an email service (Resend, SendGrid, etc.)
2. Install the service's package
3. Update `app/api/contact/route.ts` with email sending logic
4. Add API keys to environment variables

Example with Resend:
```bash
npm install resend
```

Then in `app/api/contact/route.ts`:
```typescript
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

await resend.emails.send({
  from: 'noreply@thermasim.co.uk',
  to: 'info@thermasim.co.uk',
  subject: `New inquiry from ${data.name}`,
  html: `...`,
})
```

## Performance Optimization

The site is built with performance in mind:
- Optimized images using Next.js Image component
- Code splitting
- Lazy loading
- Minimal JavaScript bundle

For production builds:
```bash
npm run build
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

Copyright © 2024 Thermasim. All rights reserved.

## Support

For issues or questions about the website:
- Email: info@thermasim.co.uk

## Development Notes

### Adding New Pages

1. Create a new directory in `app/`
2. Add a `page.tsx` file
3. Update navigation in `components/layout/Header.tsx` if needed

### Adding New Components

1. Create component file in appropriate `components/` subdirectory
2. Follow existing patterns for styling and TypeScript types
3. Use the `cn()` utility for className merging

### Code Style

- Use TypeScript for type safety
- Follow existing naming conventions
- Use Tailwind CSS for styling
- Keep components small and focused
- Add comments for complex logic

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Future Enhancements

Potential additions for Phase 2:
- Blog section
- Client testimonials carousel
- Live chat widget
- Project calculator
- Client portal
- Video testimonials
- Newsletter signup
