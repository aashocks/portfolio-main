import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import SkillCard from '../components/SkillCard'
import { software, videoSkills, webSkills } from '../data/skills'

const columns = [
  { id: 'web', title: 'Web Development', skills: webSkills, tools: software.web },
  { id: 'video', title: 'Video Editing', skills: videoSkills, tools: software.video },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" index="05" label="Expertise" title="Skills & Software" />

        <div className="skills__cols">
          {columns.map((column, index) => (
            <Reveal key={column.id} delay={index * 0.1} className="skills__col">
              <h3>
                {column.title}
                <span>{String(column.skills.length).padStart(2, '0')}</span>
              </h3>
              <ul className="skills__list">
                {column.skills.map((skill) => (
                  <SkillCard key={skill.label} {...skill} />
                ))}
              </ul>

              {column.tools.length ? (
                <div className="software">
                  <h4>Software</h4>
                  <ul>
                    {column.tools.map((tool) => (
                      <li key={tool.label}>
                        {tool.icon ? <tool.icon aria-hidden="true" /> : null}
                        {tool.label}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
