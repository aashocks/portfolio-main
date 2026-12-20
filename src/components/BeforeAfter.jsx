import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

// Draggable before/after comparison. The invisible range input covers the whole
// frame, so it works with mouse, touch and keyboard (arrow keys).
export default function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  slot,
}) {
  const [position, setPosition] = useState(50)
  const hasMedia = Boolean(before && after)

  return (
    <figure className="compare" style={{ '--pos': `${position}%` }}>
      <div className="compare__layer">
        {before ? (
          <img src={before} alt={beforeAlt} loading="lazy" width="1600" height="900" />
        ) : (
          <span className="compare__fill compare__fill--before" />
        )}
      </div>
      <div className="compare__layer compare__layer--after">
        {after ? (
          <img src={after} alt={afterAlt} loading="lazy" width="1600" height="900" />
        ) : (
          <span className="compare__fill compare__fill--after" />
        )}
      </div>

      <span className="compare__label compare__label--before">{beforeLabel}</span>
      <span className="compare__label compare__label--after">{afterLabel}</span>

      <span className="compare__handle" aria-hidden="true">
        <span className="compare__knob">
          <MoveHorizontal size={18} />
        </span>
      </span>

      <input
        className="compare__range"
        type="range"
        min="0"
        max="100"
        step="0.5"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Drag to compare ${beforeLabel.toLowerCase()} with ${afterLabel.toLowerCase()}`}
      />

      {!hasMedia ? (
        <figcaption className="compare__note">Sample slot · add {slot}</figcaption>
      ) : null}
    </figure>
  )
}
