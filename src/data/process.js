// ──────────────────────────────────────────────────────────────────────────
// BEHIND THE EDIT
//
// Everything here is a sample slot until you add your own files (put them in
// public/process/). Leave a value as '' to keep showing the labelled sample.
// Only add material from your own edits.
// ──────────────────────────────────────────────────────────────────────────

export const comparison = {
  before: '', // CUSTOMIZE: '/process/raw.jpg'  (ungraded frame)
  after: '', //  CUSTOMIZE: '/process/graded.jpg' (same frame, graded)
  beforeAlt: 'Raw, ungraded frame from the footage',
  afterAlt: 'The same frame after color correction and grading',
  beforeLabel: 'Raw footage',
  afterLabel: 'Final grade',
  slot: 'public/process/raw.jpg and public/process/graded.jpg',
}

export const processItems = [
  {
    id: 'timeline',
    type: 'image',
    title: 'Timeline Breakdown',
    description: 'A screenshot of the edit timeline: cuts, layers, audio tracks, and keyframes.',
    src: '', // CUSTOMIZE: '/process/timeline.jpg'
    alt: 'Screenshot of the video editing timeline',
    slot: 'public/process/timeline.jpg',
  },
  {
    id: 'sound',
    type: 'audio',
    title: 'Sound Design',
    description: 'A before-and-after clip showing music, sound effects, and mix cleanup.',
    src: '', // CUSTOMIZE: '/process/sound-demo.mp3'
    alt: '',
    slot: 'public/process/sound-demo.mp3',
  },
  {
    id: 'motion',
    type: 'video',
    title: 'Motion Graphics',
    description: 'A short loop of an animated title or graphic, built from scratch.',
    src: '', // CUSTOMIZE: '/process/motion-demo.mp4'
    alt: 'Motion graphics example',
    slot: 'public/process/motion-demo.mp4',
  },
]
