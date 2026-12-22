import { motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-head">
        <p className="eyebrow">// professional experience</p>
        <h2>Work Experience</h2>
      </div>
      <div className="timeline">
        {profile.experience.map((job, index) => (
          <motion.article
            className="job"
            key={`${job.role}-${job.period}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: index * 0.08 }}
          >
            <div className="job-meta">
              <p className="job-period">{job.period}</p>
              <p className="job-loc">{job.location}</p>
            </div>
            <div className="job-body">
              <h3>{job.role}</h3>
              <p className="job-company">{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point.slice(0, 40)}>{point}</li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
