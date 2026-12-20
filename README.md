# Karishma S M — Engineering Portfolio

A single-page SDE portfolio with an offline recruiter Q&A lab, an inspectable prompt blueprint, and an interactive workflow trace. The lab ranks curated public facts by keyword and synonym, answers supported parts of multi-topic questions, and links to its sources. It declines questions it can’t verify. It doesn't call a model, send user input off-device, or require credentials. Case studies are public summaries, and the workflow uses synthetic examples.

Use the hero search bar, the sticky Search button, or Control/Command + K to jump to case studies, skills, and leadership highlights. Type `Ask:` followed by a question to send it directly to the offline lab. The page tells the story in six scroll-linked chapters and respects the device’s reduced-motion setting.

## Run and check locally

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build` to validate changes. Use `npm run start` to serve a production build.

## Put the source on GitHub

1. If you already have the project files on your laptop, you don't need a ZIP. Otherwise, download and extract `karishma-portfolio.zip`, then open a terminal in the folder containing `package.json`. To remake the ZIP on macOS or Linux, run from the project root:

   ```sh
   zip -r ../karishma-portfolio.zip README.md package.json package-lock.json tsconfig.json next.config.ts eslint.config.mjs postcss.config.mjs .gitignore .env.example src public tests
   ```

2. Review the public case studies, portrait, and downloadable PDF before making the repository or site public. The supplied resume contains personal contact details; replace it with a public-safe copy if you don't want those details downloadable. Crawler instructions do not make the PDF private.
3. Authenticate Git on the laptop using Git Credential Manager or GitHub CLI (`gh auth login` and `gh auth setup-git`), then confirm the signed-in account has write access to [kxrishmxsm/Portfolio](https://github.com/kxrishmxsm/Portfolio). Browser sign-in alone may not authenticate terminal pushes.
4. For an **empty** remote, run the following. If `origin` already exists, first verify it with `git remote -v` rather than adding it again.

   ```sh
   git init -b main
   git add README.md package.json package-lock.json tsconfig.json next.config.ts eslint.config.mjs postcss.config.mjs .gitignore .env.example src public tests
   git commit -m "Build AI engineering portfolio"
   git remote add origin https://github.com/kxrishmxsm/Portfolio.git
   git push -u origin main
   ```

   If the remote already has commits, clone it, copy the source files into the clone, and commit and push from there. Don't force-push.

## Deploy for free on Vercel

1. Sign in to [Vercel](https://vercel.com/) with your personal GitHub account and choose the **Hobby** plan for this personal portfolio.
2. Select **Add New → Project**, import `kxrishmxsm/Portfolio`, and keep the Next.js preset and repository root. In **Settings → Build and Deployment**, select Node.js 22 if needed.
3. Click **Deploy**. Vercel normally supplies the assigned production domain automatically. If you want a different canonical domain, add the production environment variable `PORTFOLIO_SITE_URL` with its HTTPS origin (no path), then redeploy.
4. Check the live site on a phone, try the demo, and open `/sitemap.xml` and `/robots.txt`. Finally, update the portfolio link in your resume with the live address. Future pushes to the production branch redeploy automatically.

The site does not need a database, model API key, or a laptop that stays on after deployment.
