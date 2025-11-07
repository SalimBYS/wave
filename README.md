# Changer's – One Wave (Version 3)

A modern, production-ready Next.js website for the Changer's environmental initiative focused on beach conservation and sustainability in Tunisia.

## Features

- Next.js 14 with React 18
- Tailwind CSS for responsive styling
- Click-to-enlarge image modal for the billboard photo
- Contact form with validation
- Mobile-first responsive design
- Custom color scheme: Deep Teal (#007C91), Ocean Blue (#22B6D1), Fresh Green (#6CC16F)
- Smooth scrolling animations
- SEO optimized

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Deploy to Vercel

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repository
4. Vercel will automatically detect this is a Next.js project
5. Click "Deploy" - your site will be live!

## Project Structure

\`\`\`
src/
├── app/
│   ├── globals.css        # Global Tailwind styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
└── components/
    ├── Navbar.tsx         # Navigation bar
    ├── Hero.tsx           # Hero section with billboard image
    ├── About.tsx          # About section
    ├── Actions.tsx        # Our Actions phases
    ├── Commitment.tsx     # Commitment section
    ├── Contact.tsx        # Contact form
    ├── Footer.tsx         # Footer
    └── ImageModal.tsx     # Image enlargement modal
\`\`\`

## Technologies Used

- **Next.js 14** - React framework with app router
- **React 18** - UI library
- **Tailwind CSS 3** - Utility-first CSS
- **TypeScript** - Type safety (optional but recommended)

## Key Components

- **Navbar**: Sticky navigation with mobile menu
- **Hero**: Featured section with click-to-enlarge billboard image
- **About**: Project mission and values
- **Actions**: Four-phase environmental action plan
- **Commitment**: Goals and community values
- **Contact**: Email contact form
- **Footer**: Links and company info

## Environment Variables

No additional environment variables required for basic functionality. Form submissions are logged to console.

## License

© 2025 Changer's – One Wave. All rights reserved.
\`\`\`

I've fixed both issues:

1. **tailwind.config.js**: Now follows shadcn/ui's standard pattern with proper theme extension and color variables
2. **README.md**: Updated to reflect the Next.js v3 setup with deployment instructions for Vercel

Your Next.js v3 project is now properly configured and ready for deployment. Run `npm install` followed by `npm run dev` to test locally, then deploy to Vercel with a single click!
