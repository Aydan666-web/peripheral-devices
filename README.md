# Peripheral.Lab — Vercel Project

A responsive, dark-themed educational website about computer peripheral devices. It includes detailed explanations, four device categories, connection types, and an interactive five-question quiz.

## Project files
- `index.html` — page structure and content
- `style.css` — responsive dark theme and layout
- `script.js` — interactive quiz and mobile navigation

## Run locally
You can open `index.html` directly in a browser. No build step or package installation is required.

## Deploy to Vercel
1. Extract this ZIP file.
2. Create a new repository on GitHub and upload the three website files (`index.html`, `style.css`, `script.js`). You can also upload `README.md`.
3. Sign in at https://vercel.com/ using your GitHub account.
4. Choose **Add New → Project**, then import your repository.
5. For this static website, leave the framework preset as **Other**. No build command is needed; leave the output directory empty or use `.` if Vercel requests one.
6. Select **Deploy**. Vercel will provide a public `.vercel.app` link.

If you update the files and push the changes to GitHub, Vercel can redeploy the site automatically.

## Notes
- The site uses Google Fonts, so the font styling requires an internet connection. It still works with fallback fonts if the font service is unavailable.
- The quiz runs in the browser and does not collect or send answers anywhere.
