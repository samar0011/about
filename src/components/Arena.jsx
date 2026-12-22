import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import ArenaIcon from './ArenaIcon'

export default function Arena() {
  return (
    <section className="section" id="arena">
      <div className="section-head">
        <p className="eyebrow">// competitive programming</p>
        <h2>Arena stats</h2>
      </div>
      <div className="arena-grid">
        {profile.competitive.map((item, index) => {
          const Tag = item.href ? motion.a : motion.article
          const linkProps = item.href
            ? { href: item.href, target: '_blank', rel: 'noreferrer' }
            : {}

          return (
            <Tag
              key={item.platform}
              className={`arena-card${item.href ? ' is-link' : ''}`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              {...linkProps}
            >
              <ArenaIcon name={item.icon} />
              <p className="arena-platform">{item.platform}</p>
              <p className="arena-value">{item.value}</p>
              <p className="arena-detail">{item.detail}</p>
            </Tag>
          )
        })}
      </div>
    </section>
  )
}
