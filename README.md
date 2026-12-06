# Namya Vyas — Portfolio Website

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript. No build tools or dependencies are required.

## Files
- `index.html` — page content and SEO metadata
- `css/style.css` — layout, responsive rules and design tokens
- `js/projects.js` — project and certificate links/content
- `js/main.js` — renders project/certificate cards and mobile navigation
- `assets/images/profile-placeholder.svg` — replace with your own portrait
- `assets/resume.pdf` — résumé PDF opened by the résumé button

## Add your portrait
1. Put your photo in `assets/images/`.
2. Name it `profile-photo.jpg` (or change the path in `index.html`).
3. In `index.html`, find `profile-placeholder.svg` and replace it with `profile-photo.jpg`.
4. Use a reasonably high-resolution, vertically oriented image. Keep the file reasonably compressed (ideally under 1–2 MB).

## Preview locally
Double-click `index.html` to open it in a browser. For a local development server, you can use VS Code's Live Server extension, but it is not required.

## Publish using GitHub Pages
1. Sign in to GitHub as `NamyaVyas`.
2. Create a **public** repository named exactly `NamyaVyas.github.io`.
3. Upload the *contents* of this folder (not the enclosing folder) to the repository root. `index.html` must be at the top level.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Wait for the Pages deployment to finish. The site should be available at `https://namyavyas.github.io`.
8. Future updates: edit files locally, then upload/commit the changed files to the same repository. GitHub Pages redeploys automatically.

If GitHub offers a different branch name (for example `master`), choose the branch that contains your `index.html`.

## Before publishing
- Replace the portrait placeholder with your photo.
- Check that each external link opens correctly.
- Review project descriptions against the actual repository contents before treating them as detailed case studies. The repository cards intentionally avoid claiming unverified implementation details.
- The MIT Professional Education item is described as a 16-CEU professional education program, not an MIT degree.
