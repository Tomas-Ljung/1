# Tomas Ljung – IT Operations Portfolio

A static, multi-page portfolio built with HTML, CSS and vanilla JavaScript. Designed to work on GitHub Pages without a backend or paid services.

## Pages
- `index.html` – Home
- `about.html` – About
- `skills.html` – Skills
- `projects.html` – Projects
- `education.html` – Education
- `contact.html` – Contact
- `project-details/` – Individual project documentation templates

## Run locally
Open `index.html` in a browser. For a more realistic local web server, use the VS Code Live Server extension.

## Personalise before publishing
1. Replace the email and phone number in `contact.html`.
2. Add your real LinkedIn and GitHub profile URLs.
3. Replace the profile placeholder with your own image. For example, put `profile.jpg` in `assets/images/` and replace the `.profile-placeholder` element in `index.html` with an `<img>` element.
4. Update the education details in `education.html`.
5. Remove skills you have not studied and change the illustrative skill levels in `skills.html`.
6. Replace project templates with labs you have actually completed. Do not claim template projects as experience.
7. Update the SEO description and page titles if desired.

## Languages and themes
- Use the `SV / EN` button in the header to switch languages.
- The selected language and theme are stored in `localStorage`.
- Add or edit translations in `js/language.js`.

## GitHub Pages
1. Create a GitHub repository, for example `tomas-portfolio`.
2. Upload the contents of this folder to the repository root (so `index.html` is at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for the deployment and open the URL shown in the Pages settings.

Use relative paths for internal links and assets. Do not start internal paths with `/`, because the site may be hosted under a repository subpath.

## Notes
- No server-side code or build step is required.
- The Google Fonts import is optional; the site falls back to system fonts if unavailable.
- The contact page uses a `mailto:` link rather than a paid form service.
- Skill bars are illustrative placeholders, not an assessment of Tomas's actual ability.
