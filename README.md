# Mauro Dotti — Portfolio

A static single-page portfolio for **Mauro Dotti**, Senior Software Engineer, focused on Java/Spring, Kafka microservices, Salesforce/Apex, Angular and enterprise integrations.

## Stack

- Semantic HTML5
- Custom responsive CSS
- Vanilla JavaScript
- No build step, no framework, no runtime dependencies

## Local preview

Open `index.html` directly in a browser, or serve the folder locally:

```powershell
npx serve .
```

Then open the URL shown by the tool.

## Deploy to GitHub Pages

1. Create a public repository named exactly:

   ```text
   maurodotti.github.io
   ```

2. Push the contents of this folder to the `main` branch.

3. In the repository, open **Settings → Pages**.

4. Under **Build and deployment**, choose:
   - **Source:** Deploy from a branch
   - **Branch:** `main`
   - **Folder:** `/ (root)`

5. Save. GitHub will publish the site at:

   ```text
   https://maurodotti.github.io/
   ```

The included `.nojekyll` file prevents GitHub Pages from running Jekyll on the static assets.

## Project structure

```text
.
├── index.html
├── 404.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── img/
│       ├── favicon.svg
│       ├── apple-touch-icon.png
│       ├── fotoMauroDotti.jpeg
│       ├── og-cover.png
│       └── og-cover.svg
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── .gitignore
└── README.md
```

## Editing content

- Page content, experience entries and project descriptions live in `index.html`.
- The hero portrait is `assets/img/fotoMauroDotti.jpeg`.
- Colors, typography, spacing and responsive rules live in `assets/css/styles.css`.
- Navigation, scroll reveal, experience filtering and copy-email behavior live in `assets/js/main.js`.

## Contact

- Email: `dotti76@yahoo.it`
- GitHub: [github.com/maurodotti](https://github.com/maurodotti)

## Privacy

This public version intentionally shows only city-level location, email and GitHub. It does not publish the phone number, home address, date of birth or CV PDF from the source CV.

`CV_2026_Eng.pdf` is excluded by `.gitignore` because it contains personal information. **Do not upload the PDF when publishing the folder to GitHub.** Keep it in the local folder only, or move it outside the website directory before uploading.
