import BeforeAfter from '../components/BeforeAfter'
import MediaPlaceholder from '../components/MediaPlaceholder'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { comparison, processItems } from '../data/process'

// Decorative waveform bars for the sound-design card.
const WAVE = [22, 40, 30, 58, 76, 48, 88, 62, 34, 70, 94, 56, 38, 66, 82, 44, 28, 60, 72, 36, 52, 24, 46, 30]

function ProcessMedia({ item }) {
  if (item.type === 'image') {
    return item.src ? (
      <img src={item.src} alt={item.alt} loading="lazy" width="1280" height="800" />
    ) : (
      <MediaPlaceholder compact label="Sample slot" hint={`Add ${item.slot}`} />
    )
  }
  if (item.type === 'video') {
    return item.src ? (
      <video src={item.src} aria-label={item.alt} muted loop playsInline controls preload="none" />
    ) : (
      <MediaPlaceholder compact label="Sample slot" hint={`Add ${item.slot}`} />
    )
  }
  return (
    <div className="process-card__audio">
      <div className="wave" aria-hidden="true">
        {WAVE.map((height, i) => (
          <span key={i} style={{ height: `${height}%` }} />
        ))}
      </div>
      {item.src ? (
        <audio src={item.src} controls preload="none" aria-label={item.title} />
      ) : (
        <span className="process-card__note">Sample slot · add {item.slot}</span>
      )}
    </div>
  )
}

export default function Process() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          id="process-title"
          index="03"
          label="Process"
          title="Behind the Edit"
          description="How raw footage becomes the final video: color correction and grading, sound design, and motion graphics."
        />

        <Reveal>
          <BeforeAfter {...comparison} />
        </Reveal>

        <div className="process__grid">
          {processItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="process__item">
              <article className="process-card">
                <div className="process-card__media">
                  <ProcessMedia item={item} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
