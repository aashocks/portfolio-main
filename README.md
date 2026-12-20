# Allen Aldrich — Web Developer & Video Editor

A dark, cinematic, responsive portfolio built with **React 19, Vite and Framer Motion**.

## Sections
Hero with showreel · About · Selected Video Work (4 categories) · Behind the Edit (before/after slider) · Web Development · Skills & Software · Contact

Plus: sticky navigation with an animated active indicator, scroll progress bar, back-to-top button, short loader, custom cursor (desktop mouse only), resume download, EmailJS contact form, SEO/Open Graph tags, keyboard-accessible modals, and `prefers-reduced-motion` support.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Add your video work
Video cards and the showreel are **sample slots** until you add real media. Each one shows a "Sample" label and the exact file path to use; the label disappears automatically once a project has a `src` or `embed`.

1. Open `src/data/videos.js`.
2. For each project set `title`, `description`, `duration`, `software`, then either
   - `src: '/video/commercial-01.mp4'` (put the file in `public/video/`), or
   - `embed: 'https://www.youtube-nocookie.com/embed/VIDEO_ID'` (recommended for large videos).
3. Optional: `thumbnail: '/video/thumbs/commercial-01.jpg'` and a short silent `preview` loop that plays on hover.
4. The showreel at the top is the `showreel` object in the same file.

Use only footage you shot or have the rights to use, edited by you.

## Behind the Edit
`src/data/process.js` controls the before/after slider (`before` / `after` images), the timeline screenshot, the sound-design clip, and the motion-graphics loop. Put files in `public/process/`.

## Web projects
Edit `src/data/projects.js`. Leave `liveUrl` or `githubUrl` as `''` to hide that button. Replace the placeholder artwork in `src/assets/projects/` with real screenshots and update the imports at the top of the file.

## Skills and software
`src/data/skills.js`. The `software` lists are empty on purpose: add only programs you actually use and they appear in the Skills section.

## Contact form (EmailJS)
Create `.env` (never commit it) with:
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```
Template variables: `from_name`, `from_email`, `reply_to`, `subject`, `message`. Add the same three variables in Vercel under Project Settings → Environment Variables, then redeploy.

## Resume
Place the PDF in `public/` and match the name in `src/data/site.js` (`resume`). The button only appears when the file is actually deployed.

## Other things to customize
| What | Where |
|---|---|
| Name, tagline, intro, education/interests/goals | `src/data/site.js` |
| Social links | `src/data/socialLinks.js` |
| Portrait | `src/assets/images/profile.JPG` |
| Colors and fonts | CSS variables at the top of `src/styles/global.css` |
| Social preview image | `index.html` (`og:image`) |

## Structure
```
src/
  sections/   Hero, About, VideoWork, Process, WebDev, Skills, Contact
  components/ Navbar, Footer, VideoCard, VideoModal, BeforeAfter, ProjectCard, ...
  data/       site, videos, process, projects, skills, socialLinks
  hooks/      useDialog, useActiveSection, useScrollProgress
  lib/        sendEmail, scrollToSection
  styles/     global, components, navbar, hero, about, video, process, web, skills, contact
```

## Deploy
Vercel: framework Vite, build command `npm run build`, output directory `dist`.
