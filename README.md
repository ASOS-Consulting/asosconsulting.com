# ASOS Consulting Limited Corporate Website

A professional, multi-page, static corporate website for ASOS Consulting Limited. Built with React and Vite, the site is designed for speed, clarity, and a modern corporate look, and is ready for deployment on Vercel or any static hosting platform.

## Project Overview
- **Purpose:** Present ASOS Consulting Limited's profile, services, and contact information with a clean, modern, and responsive design.
- **Audience:** Governments, private enterprises, development institutions, and the general public.
- **Content:** Home, About & Services, Contact, Privacy Policy, and Terms of Use pages.

## Features
- **Modern, minimalist design** derived from the company logo and branding
- **Responsive layout** for desktop and mobile
- **Edge-to-edge hero section** with call-to-action
- **Why ASOS?** section with professional cards
- **Legal pages:** Privacy Policy and Terms of Use, managed in separate files
- **Simple footer** with copyright and social links
- **Easy navigation** with react-router-dom

## Tech Stack
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [react-router-dom](https://reactrouter.com/)
- CSS Modules (single global stylesheet)

## Project Structure
```
├── public/                # Static assets (logo, favicon, images)
├── src/
│   ├── App.jsx            # Main app and routing
│   ├── App.css           # Global styles
│   ├── index.css         # Base styles
│   ├── main.jsx          # Entry point
│   ├── privacy-content.js# Privacy Policy content
│   ├── terms-content.js  # Terms of Use content
│   └── ...
├── docs/                 # Project documentation
├── index.html            # Main HTML file
├── package.json
└── ...
```

## Running Locally
1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the development server:**
   ```sh
   npm run dev
   ```
3. **Open your browser:**
   Visit the local URL provided (usually http://localhost:5173)

## Building and Deploying to Vercel

### Prerequisites
- Ensure you have a [Vercel account](https://vercel.com/signup).
- Install [Node.js](https://nodejs.org/) and npm (Node Package Manager).

### Steps to Deploy

1. **Build the Project Locally:**
   ```sh
   npm run build
   ```
   This command will create a `dist` directory with the production-ready files.

2. **Deploy to Vercel:**
   - Push your project to a Git repository (e.g., GitHub, GitLab).
   - Log in to your Vercel account and navigate to the dashboard.
   - Click on "New Project" and import your Git repository.
   - Configure the project settings:
     - **Framework Preset:** Select "Vite" or "Other" if not listed.
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - Click "Deploy" to start the deployment process.

3. **Access Your Deployed Site:**
   - Once the deployment is complete, Vercel will provide a URL to access your site.
   - You can also set up a custom domain in the Vercel project settings.

### Additional Tips
- **Environment Variables:** If your project requires environment variables, you can set them in the Vercel project settings.
- **Continuous Deployment:** Vercel automatically deploys your site when you push changes to your Git repository.

For more information, refer to the [Vercel documentation](https://vercel.com/docs).

## Customization
- **Logo & Images:** Replace images in `public/` as needed.
- **Legal Content:** Edit `src/privacy-content.js` and `src/terms-content.js` for your policies.
- **Sections:** Update content in `src/App.jsx` for About, Services, and Home page sections.

## License
MIT (or specify if different)
