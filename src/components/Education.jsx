import { profile } from '../data/profile'

export default function Education() {
  const { education } = profile
  return (
    <section className="section" id="education">
      <div className="section-head">
        <p className="eyebrow">// education</p>
        <h2>Schooling</h2>
      </div>
      <article className="edu-card">
        <p className="edu-period">{education.period}</p>
        <h3>{education.degree}</h3>
        <p>{education.school}</p>
        <p className="edu-gpa">CGPA {education.gpa}</p>
      </article>
    </section>
  )
}
