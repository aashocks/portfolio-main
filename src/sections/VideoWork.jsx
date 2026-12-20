import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import VideoCard from '../components/VideoCard'
import VideoModal from '../components/VideoModal'
import { videoCategories } from '../data/videos'

export default function VideoWork() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="video" className="section video" aria-labelledby="video-title">
      <div className="container">
        <SectionHeading
          id="video-title"
          index="02"
          label="Video Editing"
          title="Selected Video Work"
          description="Commercial, social, cinematic, and motion edits, organized by type."
        />

        {videoCategories.map((category, index) => (
          <div key={category.id} className={`vcat ${index % 2 ? 'vcat--flip' : ''}`}>
            <Reveal className="vcat__head">
              <h3 className="vcat__title">
                <span className="vcat__letter">{category.letter}</span>
                {category.title}
              </h3>
              <p className="vcat__blurb">{category.blurb}</p>
            </Reveal>

            <div className="vcat__grid">
              {category.projects.map((video, i) => (
                <Reveal key={video.id} delay={i * 0.1} className="vcat__item">
                  <VideoCard video={video} onOpen={() => setSelected(video)} />
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selected ? <VideoModal video={selected} onClose={() => setSelected(null)} /> : null}
      </AnimatePresence>
    </section>
  )
}
