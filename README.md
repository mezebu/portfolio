# Henry Ezeigwe | Portfolio

My personal portfolio: who I am, where I have worked, the tools I use and some of the projects I have built.

**Live site:** https://my-portfolio-henry-ezeigwes-projects.vercel.app

## Features

- Six colour themes, including dark, remembered between visits
- Responsive layout for phones, tablets and desktops
- Animations with Motion
- Contact form that sends through EmailJS, with no backend

## Built with

- [Next.js 16](https://nextjs.org/) (App Router) and [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/) in strict mode
- [MUI 9](https://mui.com/material-ui/)
- [Motion](https://motion.dev/)
- [EmailJS](https://www.emailjs.com/)

## Getting started

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/mezebu/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:3000.

To send messages from the contact form, copy `.env.example` to `.env.local` and fill in your EmailJS values. The rest of the site works without them.

## Scripts

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the development server         |
| `npm run build`     | Create a production build            |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | Check the code with ESLint           |
| `npm test`          | Build the site and test it in Chrome |
| `npm run typecheck` | Check the types with TypeScript      |

## Project structure

```
tests/         Browser tests
src/
  app/         Pages and the shared layout
  assets/      Images and icons
  components/  Reusable components
  data/        Navigation links and the project list
  sections/    Home page sections and the footer
  styles/      Shared styled components
  theme/       Colour themes and theme storage
```

To add a project, edit `src/data/projects.ts`. Projects marked `featured` also appear on the home page.

## Tests

The tests open the built site in Chrome at desktop and phone size. They cover the pages, themes, menu, accordion and contact form. The contact form tests use a simulated email service, so nothing is sent.

GitHub Actions runs lint, type checks, a build and the tests on every push.

## Deployment

The site is hosted on Vercel. Pushing to `master` updates the live site, and other branches get a preview deployment.

## Contact

Questions or feedback? Email me at mezebu07@gmail.com.

## License

MIT. You are welcome to use and adapt this code; please credit the original author.
