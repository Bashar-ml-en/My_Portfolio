# Bashar Ibrahem: portfolio

The code for my portfolio site: [bashar-my-portfolio.vercel.app](https://bashar-my-portfolio.vercel.app)

It shows my hackathon builds, machine learning projects, a research report, certificates and experience.

## Built with

React 19, Vite 8, plain CSS and three.js. Vercel hosts it and updates it on each push to `main`.

## Run it

You need Node.js 22.

```bash
git clone https://github.com/Bashar-ml-en/My_Portfolio.git
cd My_Portfolio
npm install
npm run dev
```

## Checks

```bash
npm run build         # stops if a claim that I removed comes back
npm run test:visual   # compares the page with approved pictures, on desktop and mobile
```

`scripts/check-claims.mjs` holds the list of blocked claims, each with its reason. It reads text files only, so I check the PDFs by eye.

The approved pictures were made on macOS. The picture tests need Chromium for Playwright: `npx playwright install chromium`.

## Where things are

| Folder | What it holds |
|---|---|
| `src/data/` | The text: projects, hackathons, publications, skills, certificates and profile |
| `src/components/` | The page parts |
| `tests/` | The visual tests and their approved pictures |
| `public/` | Pictures and my résumé |

## Contact

[LinkedIn](https://www.linkedin.com/in/bashar-ibrahem-24a8b8296) | [Email](mailto:abulithbisha@gmail.com)
