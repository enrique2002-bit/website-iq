# IQ Raumkonzepte - Next.js Project

## Overview
This project is a Next.js application for "IQ Raumkonzepte", showcasing their services and projects. It utilizes TypeScript, TailwindCSS for styling, and Framer Motion for animations. The application includes various components such as a hero section, project grid, and contact form.

## Project Structure
```
iq-raumkonzepte
├── public
│   └── assets
│       ├── logo-lockup.svg
│       ├── logo-icon.svg
│       ├── hero-poster.jpg
│       └── og.jpg
├── src
│   ├── components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── ProjectsGrid.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectDetail.tsx
│   │   ├── ContactForm.tsx
│   │   ├── UploadWidget.tsx
│   │   ├── ChatAgentWidget.tsx
│   │   └── CookieConsent.tsx
│   ├── data
│   │   └── fixtures
│   │       └── projects.ts
│   ├── lib
│   │   ├── cloudinary.ts
│   │   └── ai.ts
│   ├── pages
│   │   ├── index.tsx
│   │   ├── about.tsx
│   │   ├── services.tsx
│   │   ├── contact.tsx
│   │   ├── projects
│   │   │   ├── index.tsx
│   │   │   └── [slug].tsx
│   │   └── api
│   │       ├── contact.ts
│   │       └── ai-proxy.ts
│   ├── styles
│   │   └── globals.css
├── .env.example
├── README.md
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd iq-raumkonzepte
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and fill in the required environment variables:
   ```
   CLOUDINARY_URL=<your-cloudinary-url>
   SENDGRID_API_KEY=<your-sendgrid-api-key>
   OPENAI_API_KEY=<your-openai-api-key>
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000` to view the application.

## Features
- **Responsive Design**: The application is fully responsive and works on various screen sizes.
- **Hero Section**: A visually appealing hero section with a background video/image and call-to-action buttons.
- **Project Grid**: Displays a grid of projects with filtering options.
- **Contact Form**: A form for user inquiries with validation and file upload capabilities.
- **API Integration**: Includes API endpoints for handling contact form submissions and proxying requests to an AI service.

## SEO
The application includes SEO components such as meta tags, JSON-LD for structured data, and Open Graph images for social sharing.

## Deployment
This application can be deployed on platforms like Vercel or Netlify. Ensure to set the necessary environment variables in the deployment settings.

## Acknowledgments
- TailwindCSS for styling
- Framer Motion for animations
- Next.js for server-side rendering and routing

## License
This project is licensed under the MIT License.