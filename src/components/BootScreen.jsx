import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const lines = [
  'boot sequence  samarjeet.lab',
  'loading modules  react · fastapi · redis',
  'mounting  /experience  /skills  /terminal',
  'lamp filament  ok',
  'shell  ready.',
]

export default function BootScreen() {
  const [visible, setVisible] = useState(true)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count < lines.length) {
      const t = setTimeout(() => setCount((n) => n + 1), 280)
      return () => clearTimeout(t)
    }
    const done = setTimeout(() => setVisible(false), 700)
    return () => clearTimeout(done)
  }, [count])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="boot"
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <pre>
            {lines.slice(0, count).map((item) => (
              <div key={item}>
                <span className="boot-gt">{'>'}</span> {item}
              </div>
            ))}
          </pre>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
