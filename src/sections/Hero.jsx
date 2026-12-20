import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import Button from '../components/Button'
import MediaPlaceholder from '../components/MediaPlaceholder'
import ResumeButton from '../components/ResumeButton'
import VideoModal from '../components/VideoModal'
import { site } from '../data/site'
import { isSample, showreel } from '../data/videos'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.9 } },
}
const rise = {
  hidden: { y: '105%' },
  show: { y: 0, transition: { duration: 0.8, ease } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

export default function Hero() {
  const [open, setOpen] = useState(false)
  const [firstName, lastName] = site.name.split(' ')

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p className="hero__meta" variants={fadeUp}>
            <span className="availability">
              <span className="dot" aria-hidden="true" />
              Available for projects
            </span>
            <span>{site.location}</span>
          </motion.p>

          <h1 id="hero-title" className="hero__name">
            <span className="sr-only">{site.name}</span>
            {[firstName, lastName].map((word) => (
              <span key={word} className="word" aria-hidden="true">
                <motion.span className="word__inner" variants={rise}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="hero__role" variants={fadeUp}>
            <span>Web Developer</span>
            <span className="hero__amp" aria-hidden="true">
              &amp;
            </span>
            <span className="sr-only">and</span>
            <span>Video Editor</span>
          </motion.p>

          <motion.div className="hero__row" variants={fadeUp}>
            <p className="hero__tagline">&ldquo;{site.tagline}&rdquo;</p>
            <div className="hero__actions">
              <Button href="#video" icon={<ArrowRight size={16} aria-hidden="true" />}>
                Explore My Work
              </Button>
              <Button href="#contact" variant="ghost">
                Contact Me
              </Button>
              <ResumeButton />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="showreel"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease }}
        >
          <button
            type="button"
            className="showreel__frame"
            onClick={() => setOpen(true)}
            aria-label="Play showreel"
          >
            {showreel.thumbnail ? (
              <img src={showreel.thumbnail} alt="" width="1920" height="820" fetchPriority="high" />
            ) : (
              <MediaPlaceholder label="Showreel: sample slot" hint={`Add your reel at ${showreel.slot}`} />
            )}
            <span className="showreel__play" aria-hidden="true">
              <Play size={26} fill="currentColor" />
            </span>
            <span className="showreel__tc" aria-hidden="true">
              <span>Showreel</span>
              <span>{isSample(showreel) ? '00:00:00:00' : 'Play'}</span>
            </span>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {open ? <VideoModal video={showreel} onClose={() => setOpen(false)} /> : null}
      </AnimatePresence>
    </section>
  )
}
