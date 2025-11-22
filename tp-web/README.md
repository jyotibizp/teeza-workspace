# Teeza AI Frameworks Company Website

A modern, responsive company website built with React.js and Vite, showcasing AI frameworks, intelligent integrations, data engineering, and SaaS development services.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first approach, works on all devices
- **Performance Optimized**: Built with Vite for fast loading and optimal performance
- **SEO Ready**: Structured for search engine optimization
- **Cloudflare Ready**: Optimized for deployment on Cloudflare Pages

## 🛠️ Tech Stack

- **Frontend**: React.js 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: CSS3 with CSS Variables
- **Fonts**: Google Fonts (Inter)
- **Deployment**: Cloudflare Pages

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## 🔧 Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

## 🏗️ Building

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🚀 Deployment to Cloudflare Pages

### Method 1: Git Integration (Recommended)

1. Push your code to a Git repository (GitHub, GitLab, etc.)
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Click "Create a project" and connect your Git repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (or the path to your project)
5. Click "Save and Deploy"

### Method 2: Direct Upload

1. Build the project:
   ```bash
   npm run build
   ```
2. Go to Cloudflare Pages dashboard
3. Click "Upload assets"
4. Upload the contents of the `dist` folder

### Build Configuration

The project is pre-configured for Cloudflare Pages with:
- Optimized Vite configuration
- SPA routing support via `_redirects` file
- Production build optimizations

## 📁 Project Structure

```
teeza-platforms-website/
├── public/
│   ├── _redirects          # Cloudflare Pages routing
│   └── vite.svg
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── TechStack.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── *.css          # Component styles
│   ├── App.jsx            # Main app component
│   ├── App.css            # Global app styles
│   ├── index.css          # Global styles & variables
│   └── main.jsx           # App entry point
├── package.json
├── vite.config.js         # Vite configuration
└── README.md
```

## 🎨 Customization

### Colors & Branding

Update the CSS variables in `src/index.css`:
```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  /* ... other variables */
}
```

### Content

- **Company Name**: Update in `src/components/Header.jsx` and `src/components/Footer.jsx`
- **Services**: Modify `src/components/Services.jsx`
- **Contact Info**: Update `src/components/Contact.jsx` and `src/components/Footer.jsx`

## 📱 Responsive Design

The website is built with a mobile-first approach and includes:
- Responsive navigation with hamburger menu
- Flexible grid layouts
- Optimized typography scaling
- Touch-friendly interactive elements

## ⚡ Performance Features

- Code splitting and lazy loading
- Optimized images and assets
- Minified CSS and JavaScript
- Efficient bundle sizes
- Fast loading times

## 📧 Contact Information

The website displays contact information prominently with:

- **Email**: contact@teezaif.com (clickable mailto link)
- **Phone/WhatsApp**: +91 8123 988 452 (clickable tel link)
- **Domain**: teezaif.com
- **Services showcase** with quick tags
- **Benefits grid** highlighting company strengths

### Updating Contact Information

To update contact details:

1. **Email & Phone**: Edit `src/components/Contact.jsx`
2. **Footer Contact**: Edit `src/components/Footer.jsx`

### Future Form Integration

When ready to add a contact form, consider these options:
- **Formspree** - Easy integration for static sites
- **Web3Forms** - Free form handling service
- **EmailJS** - Client-side email service
- **Netlify Forms** - If deploying to Netlify

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:prod` - Build with production optimizations
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run deploy:preview` - Build and serve locally

## 📄 License

This project is private and proprietary.
