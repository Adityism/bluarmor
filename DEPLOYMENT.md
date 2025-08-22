# Vercel Deployment Instructions for Vite + React

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Build the project:**
   ```sh
   npm run build
   ```
3. **Deploy on Vercel:**
   - Push your code to a Git repository (GitHub, GitLab, Bitbucket).
   - Import the repository into [Vercel](https://vercel.com/import).
   - Vercel will auto-detect the Vite project and use the following settings:
     - **Build Command:** `npm run build`
     - **Output Directory:** `dist`
   - No further configuration is needed due to the included `vercel.json`.

**Notes:**
- All routes are redirected to `index.html` for SPA support.
- If you use environment variables, add them in the Vercel dashboard.
