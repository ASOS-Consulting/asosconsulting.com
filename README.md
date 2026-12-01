# ASOS Consulting Limited Corporate Website

A professional, multi-page, static corporate website for ASOS Consulting Limited. Built with React and Vite, the site is designed for speed, clarity, and a modern corporate look, and is deployed to **GitHub Pages**.

**Live (custom domain, after DNS cutover):** https://www.asosconsulting.com  
**GitHub Pages preview:** https://asos-consulting.github.io/asosconsulting.com/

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
- **SPA fallback on GitHub Pages** (`404.html` copy of `index.html`) so deep links and refreshes work

## Tech Stack
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [react-router-dom](https://reactrouter.com/)
- CSS (single global stylesheet)
- GitHub Actions → GitHub Pages

## Project Structure
```
├── .github/workflows/ # GitHub Pages deploy workflow
├── public/            # Static assets (logo, favicon, images)
├── src/
│   ├── App.jsx        # Main app and routing
│   ├── App.css        # Global styles
│   ├── index.css      # Base styles
│   ├── main.jsx       # Entry point (router basename)
│   ├── assetUrl.js    # Public asset paths with Vite base
│   ├── privacy-content.js
│   ├── terms-content.js
│   └── ...
├── docs/              # Project documentation
├── index.html         # Main HTML file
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

To preview the GitHub Pages project-path locally:
```sh
VITE_BASE=/asosconsulting.com/ npm run build
npx vite preview --base /asosconsulting.com/
```

## Building and Deploying to GitHub Pages

Deploys are automated by [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

1. On every push to `main` (or via **Actions → Deploy GitHub Pages → Run workflow**)
2. Install with `npm ci`, build with `npm run build`
3. Copy `dist/index.html` → `dist/404.html` (SPA fallback for `/about`, `/contact`, etc.)
4. Upload `dist/` and deploy with the official Pages actions (`configure-pages` / `upload-pages-artifact` / `deploy-pages`)

### Base path (`VITE_BASE`)

| Mode | `VITE_BASE` | Notes |
|------|-------------|--------|
| Local / eventual custom domain | `/` (default) | `vite.config.js` default |
| GitHub Pages project preview | `/asosconsulting.com/` | Set automatically from `actions/configure-pages` `base_path` |
| Manual override | repository variable `VITE_BASE` | Optional; e.g. force `/` |

Router `basename` follows Vite’s `import.meta.env.BASE_URL`.

### Repository settings

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions  
2. Do **not** set a custom domain until DNS is cut over from Vercel (setting it early redirects the `github.io` preview).

### Custom-domain cutover (owner / DNS — do this later)

When ready to serve https://www.asosconsulting.com from Pages:

1. In **Settings → Pages**, set custom domain to `www.asosconsulting.com` and enable **Enforce HTTPS** once available.
2. Ensure build base is `/` (configure-pages does this with a custom domain; or set repo variable `VITE_BASE` to `/` and redeploy).
3. At GoDaddy (not done by the agent), point DNS at GitHub Pages:

   **Apex `asosconsulting.com` — A**
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

   **Apex — AAAA**
   - `2606:50c0:8000::153`
   - `2606:50c0:8001::153`
   - `2606:50c0:8002::153`
   - `2606:50c0:8003::153`

   **`www` — CNAME** → `asos-consulting.github.io`

   (See [GitHub’s custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).)

## Customization
- **Logo & Images:** Replace images in `public/` as needed.
- **Legal Content:** Edit `src/privacy-content.js` and `src/terms-content.js` for your policies.
- **Sections:** Update content in `src/App.jsx` for About, Services, and Home page sections.

## License
See `LICENSE` (Unlicense). The previous README mentioned MIT; keep the licence decision with the owner.
