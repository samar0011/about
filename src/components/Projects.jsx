import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="section-head">
        <p className="eyebrow">// shipped systems</p>
        <h2>Selected work</h2>
        <p className="lede">
          Production systems from enterprise retail SaaS, AI tooling, and realtime
          infrastructure.
        </p>
      </div>
      <div className="project-grid">
        {profile.projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: index * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <p className="project-tag">{project.tag}</p>
            <h3>{project.title}</h3>
            <p>{project.blurb}</p>
            <ul className="chips">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
