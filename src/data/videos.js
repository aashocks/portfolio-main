// ──────────────────────────────────────────────────────────────────────────
// VIDEO WORK
//
// The cards below are clearly-labelled SAMPLE SLOTS: they are not real client
// projects. Replace a slot with your own edit and the "Sample slot" label
// disappears on its own.
//
// For each project you can set:
//   title, description, duration ('1:24'), software (['Premiere Pro', ...])
//   thumbnail : '/video/thumbs/commercial-01.jpg'   (file in public/video/thumbs)
//   src       : '/video/commercial-01.mp4'          (file in public/video)
//   embed     : 'https://www.youtube-nocookie.com/embed/VIDEO_ID'  (instead of src)
//   preview   : '/video/previews/commercial-01.mp4' (optional short silent loop
//               that plays when someone hovers the card)
//
// Use only footage you shot or have the rights to use, and edit it yourself.
// Large videos are better hosted on YouTube/Vimeo (use `embed`) than in the repo.
// ──────────────────────────────────────────────────────────────────────────

export const showreel = {
  title: 'Showreel',
  category: 'Showreel',
  description: 'A short cut of my favourite edits.',
  duration: '',
  software: [],
  thumbnail: '', // CUSTOMIZE: '/video/thumbs/showreel.jpg'
  src: '', // CUSTOMIZE: '/video/showreel.mp4'
  embed: '', // or a YouTube/Vimeo embed URL
  slot: 'public/video/showreel.mp4',
}

export const videoCategories = [
  {
    id: 'commercial',
    letter: 'A',
    title: 'Commercial & Product Videos',
    blurb:
      'Product advertisements, headphone and technology commercials, perfume and lifestyle ads, and cinematic product showcases.',
    projects: [
      {
        id: 'commercial-01',
        title: 'Product Commercial',
        category: 'Commercial & Product',
        description:
          'Slot for a product advertisement, such as a headphone or technology spot.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/commercial-01.mp4',
      },
      {
        id: 'commercial-02',
        title: 'Lifestyle & Perfume Ad',
        category: 'Commercial & Product',
        description: 'Slot for a perfume or lifestyle advertisement.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/commercial-02.mp4',
      },
    ],
  },
  {
    id: 'social',
    letter: 'B',
    title: 'Social Media & UGC Editing',
    blurb:
      'Product reviews, talking-head videos, short-form promotional content, animated captions and subtitles, and social media advertisements.',
    projects: [
      {
        id: 'social-01',
        title: 'Short-Form Promo',
        category: 'Social Media & UGC',
        description: 'Slot for a short-form promotional video with animated captions.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/social-01.mp4',
      },
      {
        id: 'social-02',
        title: 'Product Review / Talking Head',
        category: 'Social Media & UGC',
        description: 'Slot for a product review or talking-head edit.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/social-02.mp4',
      },
    ],
  },
  {
    id: 'cinematic',
    letter: 'C',
    title: 'Cinematic & Storytelling',
    blurb:
      'Travel montages, cinematic lifestyle videos, mini documentaries, and visual storytelling projects.',
    projects: [
      {
        id: 'cinematic-01',
        title: 'Travel Montage',
        category: 'Cinematic & Storytelling',
        description: 'Slot for a travel montage or cinematic lifestyle video.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/cinematic-01.mp4',
      },
      {
        id: 'cinematic-02',
        title: 'Mini Documentary',
        category: 'Cinematic & Storytelling',
        description: 'Slot for a mini documentary or visual storytelling piece.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/cinematic-02.mp4',
      },
    ],
  },
  {
    id: 'motion',
    letter: 'D',
    title: 'Motion Graphics',
    blurb:
      'Kinetic typography, animated text, logo animations, and creative transitions and visual effects.',
    projects: [
      {
        id: 'motion-01',
        title: 'Kinetic Typography',
        category: 'Motion Graphics',
        description: 'Slot for kinetic typography or animated text.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/motion-01.mp4',
      },
      {
        id: 'motion-02',
        title: 'Logo Animation & Transitions',
        category: 'Motion Graphics',
        description: 'Slot for a logo animation or creative transitions reel.',
        duration: '',
        software: [],
        thumbnail: '',
        src: '',
        embed: '',
        preview: '',
        slot: 'public/video/motion-02.mp4',
      },
    ],
  },
]

export const isSample = (video) => !video.src && !video.embed
