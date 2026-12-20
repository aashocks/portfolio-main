// ──────────────────────────────────────────────────────────────────────────
// Personal content lives here. Anything marked CUSTOMIZE is text you should
// replace with your own details.
// ──────────────────────────────────────────────────────────────────────────

export const site = {
  initials: 'AA',
  name: 'Allen Aldrich',
  title: 'Web Developer & Video Editor',
  tagline:
    'Building digital experiences and creating visual stories through technology, design, and creative editing.',

  email: 'allenformento828@gmail.com',

  // CUSTOMIZE: shown on the About portrait and in the contact section.
  location: 'Philippines',

  intro:
    "I'm a creative individual with a background in Information Technology and a passion for building digital experiences and producing engaging visual content. I enjoy combining technical problem-solving with creativity through web development and video editing.",

  // CUSTOMIZE: edit each block so it says exactly what is true for you.
  // Add your school, degree and years to "Education" when you are ready.
  facts: [
    {
      label: 'Education',
      text: 'Background in Information Technology, where I built the foundation in programming, databases, and problem-solving that I use in my web projects.',
    },
    {
      label: 'Technical interests',
      text: 'Frontend development with React, responsive design, and full-stack applications with Node.js, Express, MongoDB, and real-time features.',
    },
    {
      label: 'Creative interests',
      text: 'Commercial and social content, cinematic storytelling, motion graphics, color grading, and sound design.',
    },
    {
      label: 'Professional goals',
      text: 'To keep growing as a web developer and video editor, and to work with brands and teams that need both a functional website and polished video content.',
    },
  ],
}

export const PLACEHOLDER_EMAIL = 'hello@yourdomain.com'
export const hasRealEmail = site.email !== PLACEHOLDER_EMAIL

// Resume download. Put your PDF in public/ and match the name below.
export const resume = {
  path: '/Allen_Aldrich_Formento_Resume.pdf',
  filename: 'Allen_Aldrich_Formento_Resume.pdf',
}
