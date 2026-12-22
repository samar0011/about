import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { profile } from '../data/profile'
import SkillIcon from './SkillIcon'

export default function Skills() {
  const [active, setActive] = useState('all')
  const visible = useMemo(
    () =>
      active === 'all'
        ? profile.skills
        : profile.skills.filter((skill) => skill.category === active),
    [active],
  )

  return (
    <section className="section" id="skills">
      <div className="section-head skills-head">
        <p className="eyebrow">// toolchain</p>
        <h2>Skills & Technologies</h2>
        <p className="lede">
          Languages, frameworks, and tools I use across AI, backend, frontend, and
          cloud.
        </p>
      </div>

      <div className="skill-tabs" role="tablist" aria-label="Skill categories">
        {profile.skillCategories.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={active === tab.id ? 'is-active' : ''}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <motion.ul className="skill-board" layout>
        <AnimatePresence mode="popLayout">
          {visible.map((skill) => (
            <motion.li
              layout
              key={skill.name}
              className="skill-tile"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.22 }}
              whileHover={{ y: -6 }}
            >
              <SkillIcon name={skill.icon} />
              <span>{skill.name}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
