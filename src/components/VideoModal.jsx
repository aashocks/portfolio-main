import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import MediaPlaceholder from './MediaPlaceholder'
import { isSample } from '../data/videos'
import { useDialog } from '../hooks/useDialog'

export default function VideoModal({ video, onClose }) {
  const { panelRef, closeRef } = useDialog(onClose)
  const { title, category, description, duration, software, thumbnail, src, embed, slot } = video

  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.div
        ref={panelRef}
        className="modal__panel modal__panel--video"
        role="dialog"
        aria-modal="true"
        aria-labelledby="video-modal-title"
        initial={{ opacity: 0, y: 36, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <button ref={closeRef} type="button" className="modal__close" onClick={onClose} aria-label="Close video">
          <X size={20} aria-hidden="true" />
        </button>

        <div className="vmodal__player">
          {embed ? (
            <iframe
              src={embed}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : src ? (
            <video src={src} poster={thumbnail || undefined} controls autoPlay playsInline preload="metadata" />
          ) : (
            <MediaPlaceholder label="Sample slot: no video added yet" hint={`Add your file at ${slot}`} />
          )}
        </div>

        <div className="vmodal__body">
          <p className="eyebrow">{category}</p>
          <h3 id="video-modal-title">{title}</h3>
          <p className="vmodal__desc">
            {isSample(video) ? `${description} Set src or embed for this project in src/data/videos.js.` : description}
          </p>
          <dl className="vmodal__meta">
            <div>
              <dt>Duration</dt>
              <dd>{duration || '--:--'}</dd>
            </div>
            <div>
              <dt>Software</dt>
              <dd>{software?.length ? software.join(' · ') : '—'}</dd>
            </div>
          </dl>
        </div>
      </motion.div>
    </motion.div>
  )
}
