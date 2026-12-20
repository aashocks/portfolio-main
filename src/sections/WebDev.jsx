import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'

export default function WebDev() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="web" className="section web" aria-labelledby="web-title">
      <div className="container">
        <SectionHeading
          id="web-title"
          index="04"
          label="Projects"
          title="Web Development"
          description="Websites and applications I've built, from real-time apps to inventory systems."
        />

        <div className="web__grid">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.08}
              className={`web__item ${project.featured ? 'web__item--wide' : ''}`}
            >
              <ProjectCard project={project} onOpen={() => setSelected(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected ? <ProjectModal project={selected} onClose={() => setSelected(null)} /> : null}
      </AnimatePresence>
    </section>
  )
}
