import { Clapperboard } from 'lucide-react'

// A clearly labelled stand-in shown wherever a real video, image or audio file
// hasn't been added yet. It tells you exactly which file to drop in.
export default function MediaPlaceholder({ label = 'Sample slot', hint, compact = false }) {
  return (
    <div className={`media-ph ${compact ? 'media-ph--compact' : ''}`}>
      <Clapperboard size={compact ? 22 : 30} aria-hidden="true" />
      <span className="media-ph__label">{label}</span>
      {hint ? <span className="media-ph__hint">{hint}</span> : null}
    </div>
  )
}
