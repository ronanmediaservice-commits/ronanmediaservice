# Mediia - Creative Media Production Agency

A modern, high-performance website for Mediia, a creative media production agency. Built with Next.js 16, Sanity CMS, and deployed on Vercel.

![Next.js](https://img.shields.io/badge/Next.js-16.0.7-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.0-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Sanity](https://img.shields.io/badge/Sanity-4.20.3-red?style=flat-square&logo=sanity)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38bdf8?style=flat-square&logo=tailwind-css)

## 🌟 Features

- ✨ **Modern Design**: Stunning UI with smooth animations and transitions
- 🎬 **Portfolio Showcase**: Display images and videos with lightbox gallery
- 📝 **Blog System**: Integrated blog with Sanity CMS
- 📧 **Contact Form**: Functional contact form with Sanity integration
- 🎨 **Service Pages**: Dynamic service pages for different offerings
- 📱 **Responsive**: Fully responsive design for all devices
- ⚡ **Performance**: Optimized for speed with Next.js 16 and Turbopack
- 🔍 **SEO Optimized**: Built-in sitemap, robots.txt, and meta tags
- 🎭 **Sanity Studio**: Built-in CMS at `/studio` route

## 🚀 Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/), [GSAP](https://greensock.com/gsap/)
- **3D Graphics**: [Three.js](https://threejs.org/), [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend & CMS
- **CMS**: [Sanity](https://www.sanity.io/)
- **API**: Next.js API Routes
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)

### Deployment
- **Hosting**: [Vercel](https://vercel.com/)
- **CDN**: Vercel Edge Network
- **Analytics**: Vercel Analytics

## 📋 Prerequisites

- **Node.js**: >= 20.0.0
- **npm**: >= 10.0.0
- **Git**: Latest version

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/mediia-website.git
   cd mediia-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=3734mwt4
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-12-06
   SANITY_API_TOKEN=your_sanity_api_token_here
   ```

   See `env.example.txt` for a complete template.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Sanity Studio

Access the Sanity Studio CMS at:
- **Local**: http://localhost:3000/studio
- **Production**: https://your-domain.com/studio

### Setting up Sanity:

1. **Get your Sanity credentials**:
   - Project ID: `3734mwt4`
   - Dataset: `production`

2. **Create an API token**:
   - Go to [Sanity Manage](https://sanity.io/manage/personal/project/3734mwt4/api)
   - Create a new token with "Editor" permissions
   - Add it to your `.env.local` file

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🌐 Deployment

### Deploy to Vercel

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

For detailed deployment instructions, see [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## 📁 Project Structure

```
mediia-website/
├── public/                 # Static files
├── src/
│   ├── app/               # Next.js App Router pages
│   │   ├── about/        # About page
│   │   ├── api/          # API routes
│   │   ├── privacy-policy/
│   │   ├── services/     # Dynamic service pages
│   │   ├── studio/       # Sanity Studio
│   │   └── terms/        # Terms page
│   ├── components/        # React components
│   │   ├── sections/     # Page sections
│   │   └── ui/           # UI components
│   └── sanity/           # Sanity configuration
│       ├── lib/          # Sanity client & utilities
│       └── schemaTypes/  # Content schemas
├── .env.local            # Environment variables (not in git)
├── .gitignore            # Git ignore rules
├── next.config.ts        # Next.js configuration
├── package.json          # Dependencies
├── sanity.config.ts      # Sanity Studio config
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎯 Key Features Explained

### Portfolio System
- Upload and manage images/videos through Sanity
- Lightbox gallery with smooth transitions
- Category filtering
- Responsive grid layout

### Blog System
- Rich text editor in Sanity
- Dynamic blog post pages
- SEO-optimized URLs
- Featured images

### Contact Form
- Form validation with Zod
- Submissions stored in Sanity
- Email notifications (optional)
- Spam protection

### Service Pages
- Dynamic routing with `[slug]`
- Editable content via Sanity
- Custom layouts per service
- Call-to-action sections

## 🔒 Security

- Environment variables protected via `.gitignore`
- Security headers configured in `vercel.json`
- API routes protected with proper authentication
- Content Security Policy (CSP) ready

## 📚 Documentation

- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Complete deployment instructions
- [Deploy Checklist](./DEPLOY_CHECKLIST.md) - Quick deployment checklist
- [Git Upload Guide](./GIT_UPLOAD_GUIDE.md) - Git setup and usage
- [Git Commands](./GIT_COMMANDS.md) - Quick Git reference
- [Sanity Configuration](./SANITY_CONFIGURATION.md) - Sanity setup details

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential.

## 🆘 Support

For support, email support@mediia.com or visit our [website](https://mediia.com).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Sanity](https://www.sanity.io/) - Content Platform
- [Vercel](https://vercel.com/) - Deployment Platform
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework

---

**Built with ❤️ by Mediia Team**

**Last Updated**: 2025-12-06
