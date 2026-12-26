# Upparalla Bavya: portfolio

My personal portfolio: projects, experience, skills and a contact form.

Live site: https://portfolio-topaz-six-68.vercel.app

Built with React, Vite and Tailwind CSS, and hosted on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |
| `npm run lint` | Checks the code with ESLint |

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com). It needs an access key in a `.env` file, which is not committed:

```bash
VITE_WEB3FORMS_ACCESS_KEY=your-access-key
```

On Vercel, add the same variable under **Settings → Environment Variables** and redeploy. Without a key, the form tells visitors the message was not sent and shows an email address instead.

## Update the content

Project details, links, skills and experience are in [`src/data/portfolio.js`](src/data/portfolio.js). The introduction and About text are in `src/components/Hero.jsx` and `src/components/About.jsx`. Project screenshots are in `src/assets/projects/`.
