import { MapPin } from 'lucide-react'
import Reveal from '../components/Reveal'
import ResumeButton from '../components/ResumeButton'
import SectionHeading from '../components/SectionHeading'
import { site } from '../data/site'
import profileImage from '../assets/images/profile.JPG'

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading id="about-title" index="01" label="Profile" title="About Me" />

        <div className="about__grid">
          <Reveal className="about__media">
            <div className="about__frame">
              <img
                src={profileImage}
                alt={`Portrait of ${site.name}`}
                width="800"
                height="1000"
                loading="lazy"
              />
              <span className="about__label">
                <MapPin size={14} aria-hidden="true" /> {site.location}
              </span>
            </div>
          </Reveal>

          <div className="about__text">
            <Reveal delay={0.1}>
              <p className="about__lead">{site.intro}</p>
            </Reveal>

            <dl className="facts">
              {site.facts.map((fact, index) => (
                <Reveal key={fact.label} delay={0.1 + index * 0.06} className="fact">
                  <dt>{fact.label}</dt>
                  <dd>{fact.text}</dd>
                </Reveal>
              ))}
            </dl>

            <Reveal delay={0.2} className="about__cta">
              <ResumeButton />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
