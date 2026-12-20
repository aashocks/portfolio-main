import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import Button from './Button'
import MediaPlaceholder from './MediaPlaceholder'
import { isSample } from '../data/videos'

export default function VideoCard({ video, onOpen }) {
  const { title, category, description, duration, software, thumbnail, preview, slot } = video
  const sample = isSample(video)
  const previewRef = useRef(null)
  const [previewOn, setPreviewOn] = useState(false)

  // The hover preview is only loaded the first time someone points at the card.
  const startPreview = () => {
    if (!preview) return
    setPreviewOn(true)
    previewRef.current?.play?.().catch(() => {})
  }
  const stopPreview = () => previewRef.current?.pause?.()

  return (
    <article className="video-card">
      {/* Mouse convenience only; the "Watch Full Video" button below is the accessible control. */}
      <div
        className="video-card__media"
        onClick={onOpen}
        onMouseEnter={startPreview}
        onMouseLeave={stopPreview}
      >
        {thumbnail ? (
          <img src={thumbnail} alt="" loading="lazy" width="1280" height="720" />
        ) : (
          <MediaPlaceholder compact label="Sample slot" hint={slot} />
        )}
        {previewOn ? (
          <video
            ref={previewRef}
            className="video-card__preview"
            src={preview}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        ) : null}
        <span className="video-card__play" aria-hidden="true">
          <Play size={18} fill="currentColor" />
        </span>
        <span className="video-card__duration">{duration || '--:--'}</span>
        {sample ? <span className="video-card__tag">Sample</span> : null}
      </div>

      <div className="video-card__body">
        <p className="video-card__meta">{category}</p>
        <h4>{title}</h4>
        <p className="video-card__desc">{description}</p>
        <p className="video-card__software">
          <span>Software</span>
          {software?.length ? software.join(' · ') : '—'}
        </p>
        <Button variant="ghost" size="sm" type="button" onClick={onOpen} icon={<Play size={14} aria-hidden="true" />}>
          Watch Full Video
        </Button>
      </div>
    </article>
  )
}
