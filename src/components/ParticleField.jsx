import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

const KW = 'kw'
const FN = 'fn'
const STR = 'str'
const DIM = 'dim'
const AI = 'ai'
const SQL = 'sql'
const HACK = 'hack'

const PANES = [
  {
    tag: 'python · rag.py',
    kind: 'py',
    lines: [
      [
        { t: 'async def ', c: KW },
        { t: 'answer', c: FN },
        { t: '(q: str):', c: DIM },
      ],
      [
        { t: '    chunks = ', c: DIM },
        { t: 'embed', c: FN },
        { t: '(docs)', c: DIM },
      ],
      [
        { t: '    ctx = retriever.top_k(q, k=', c: DIM },
        { t: '8', c: STR },
        { t: ')', c: DIM },
      ],
      [
        { t: '    return ', c: KW },
        { t: 'llm.generate', c: FN },
        { t: '(ctx, q)', c: DIM },
      ],
    ],
  },
  {
    tag: 'sql · planners.sql',
    kind: 'sql',
    lines: [
      [
        { t: 'SELECT ', c: SQL },
        { t: 'e.name, s.stack, s.rating', c: DIM },
      ],
      [
        { t: 'FROM ', c: SQL },
        { t: 'engineers e', c: DIM },
      ],
      [
        { t: 'JOIN ', c: SQL },
        { t: 'skills s ON s.eng_id = e.id', c: DIM },
      ],
      [
        { t: 'WHERE ', c: SQL },
        { t: "s.stack && '{python,rag,mcp}'", c: STR },
      ],
      [
        { t: 'ORDER BY ', c: SQL },
        { t: 's.rating DESC;', c: DIM },
      ],
    ],
  },
  {
    tag: 'ai · inference',
    kind: 'ai',
    lines: [
      [
        { t: 'pipeline = ', c: DIM },
        { t: 'RAG | MCP | LLM', c: AI },
      ],
      [
        { t: 'tokens -= 45%', c: STR },
      ],
      [
        { t: 'attn[layer=12] = softmax(QKᵀ / √d)', c: DIM },
      ],
      [
        { t: 'tool.call(', c: FN },
        { t: '"kpi.validate"', c: STR },
        { t: ')', c: DIM },
      ],
    ],
  },
  {
    tag: 'root@lab · zsh',
    kind: 'hack',
    lines: [
      [
        { t: 'ssh ', c: HACK },
        { t: 'samarjeet@blr -p 22', c: DIM },
      ],
      [
        { t: 'jwt.decode(', c: FN },
        { t: 'token, RS256', c: STR },
        { t: ')', c: DIM },
      ],
      [
        { t: '0x7f 0xa1 0x3c  TOKEN  OK', c: HACK },
      ],
      [
        { t: 'GET /v1/agents  200  41ms', c: STR },
      ],
    ],
  },
  {
    tag: 'python · api.py',
    kind: 'py',
    lines: [
      [
        { t: '@app.get', c: FN },
        { t: '("', c: DIM },
        { t: '/search', c: STR },
        { t: '")', c: DIM },
      ],
      [
        { t: 'async def ', c: KW },
        { t: 'search', c: FN },
        { t: '(q: str):', c: DIM },
      ],
      [
        { t: '    hits = ', c: KW },
        { t: 'await ', c: KW },
        { t: 'db.query(q)', c: FN },
      ],
      [
        { t: '    return {', c: KW },
        { t: '"hits"', c: STR },
        { t: ': hits}', c: DIM },
      ],
    ],
  },
  {
    tag: 'sql · redis',
    kind: 'sql',
    lines: [
      [
        { t: 'EXPLAIN ANALYZE', c: SQL },
      ],
      [
        { t: 'SELECT ', c: SQL },
        { t: '* FROM sessions', c: DIM },
      ],
      [
        { t: 'WHERE ', c: SQL },
        { t: "lock = 'edit'", c: STR },
      ],
      [
        { t: '-- cursor paged  4.8s → 420ms', c: HACK },
      ],
    ],
  },
]

const HEX = '0123456789ABCDEF'
const HACK_GLYPHS = [
  '0x7F',
  '0xA1',
  '01',
  '10',
  'SYN',
  'ACK',
  '::1',
  'ssh',
  'JWT',
  'MCP',
  'RAG',
  '/bin',
  'root',
  'OK',
  '0x3C',
]

function palette(theme) {
  if (theme === 'dark') {
    return {
      kw: '157, 255, 184',
      fn: '125, 211, 252',
      str: '255, 207, 112',
      dim: '148, 163, 184',
      ai: '192, 132, 252',
      sql: '52, 211, 153',
      hack: '255, 186, 90',
      pane: '8, 12, 18',
      line: '157, 255, 184',
      node: '96, 165, 250',
    }
  }
  return {
    kw: '22, 101, 52',
    fn: '29, 78, 216',
    str: '180, 83, 9',
    dim: '87, 83, 78',
    ai: '126, 34, 206',
    sql: '6, 95, 70',
    hack: '154, 52, 18',
    pane: '255, 250, 240',
    line: '22, 101, 52',
    node: '30, 64, 175',
  }
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)]
}

function hexByte() {
  return HEX[Math.floor(Math.random() * 16)] + HEX[Math.floor(Math.random() * 16)]
}

export default function ParticleField() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: true })
    const mobile = window.innerWidth < 720
    const pointer = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let frame = 0
    let lastW = 0
    let lastH = 0
    let time = 0
    const rains = []
    const panes = []
    const nodes = []
    const packets = []
    const paneCount = mobile ? 2 : 4
    const nodeCount = mobile ? 12 : 20
    const rainCount = mobile ? 10 : 18

    function colorOf(c, key) {
      return c[key] || c.dim
    }

    function parkPane(pane, slot) {
      pane.minX = Math.max(width * 0.68, width - pane.w - 24)
      pane.maxX = width - pane.w - 10
      pane.x = pane.minX
      const band = height / Math.max(paneCount, 1)
      pane.y = 20 + slot * band
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const changed = width !== lastW || height !== lastH
      lastW = width
      lastH = height
      return changed
    }

    function makeRain() {
      const left = Math.random() < 0.5
      return {
        x: left ? 6 + Math.random() * width * 0.16 : width * 0.82 + Math.random() * width * 0.16,
        y: Math.random() * height,
        speed: 0.35 + Math.random() * 0.9,
        glyphs: Array.from({ length: mobile ? 8 : 12 }, () =>
          Math.random() > 0.45 ? hexByte() : pick(HACK_GLYPHS),
        ),
        tick: Math.random() * 20,
      }
    }

    function makePane(slot = 0, paneIndex = slot) {
      const src = PANES[paneIndex % PANES.length]
      const lineH = 16
      const pane = {
        ...src,
        slot,
        paneIndex,
        vx: (Math.random() - 0.5) * 0.02,
        vy: 0.02 + Math.random() * 0.04,
        w: mobile ? 210 : 248,
        h: 32 + src.lines.length * lineH,
        life: 0,
        typed: 0,
        glitch: 0,
      }
      parkPane(pane, slot)
      return pane
    }

    function makeNode(i) {
      const angle = (i / nodeCount) * Math.PI * 2
      return {
        x: width * 0.52 + Math.cos(angle) * width * 0.4,
        y: height * 0.5 + Math.sin(angle) * height * 0.42,
        r: 2 + (i % 3),
        pulse: Math.random() * Math.PI * 2,
        kind: i % 3 === 0 ? 'ai' : i % 3 === 1 ? 'sql' : 'kw',
      }
    }

    function spawn() {
      rains.length = 0
      panes.length = 0
      nodes.length = 0
      packets.length = 0
      for (let i = 0; i < rainCount; i += 1) rains.push(makeRain())
      for (let i = 0; i < paneCount; i += 1) panes.push(makePane(i))
      for (let i = 0; i < nodeCount; i += 1) nodes.push(makeNode(i))
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath()
      ctx.roundRect(x, y, w, h, r)
    }

    function drawRain(c) {
      ctx.textBaseline = 'top'
      ctx.font = '11px "IBM Plex Mono", monospace'
      for (const col of rains) {
        col.y += col.speed
        col.tick += 1
        if (col.tick > 16) {
          col.tick = 0
          col.glyphs.pop()
          col.glyphs.unshift(Math.random() > 0.4 ? hexByte() : pick(HACK_GLYPHS))
        }
        if (col.y > height + 80) {
          Object.assign(col, makeRain())
          col.y = -40
        }
        for (let i = 0; i < col.glyphs.length; i += 1) {
          const gy = col.y - i * 14
          if (gy < -16 || gy > height) continue
          const fade = 1 - i / col.glyphs.length
          ctx.fillStyle = `rgba(${i === 0 ? c.hack : c.kw}, ${0.16 * fade})`
          ctx.fillText(col.glyphs[i], col.x, gy)
        }
      }
    }

    function drawNet(c) {
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        const b = nodes[(i + 3) % nodes.length]
        const pulse = 0.12 + 0.1 * (0.5 + 0.5 * Math.sin(time * 0.002 + i))
        ctx.strokeStyle = `rgba(${c.node}, ${pulse})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      if (packets.length < (mobile ? 1 : 3) && Math.random() < 0.02) {
        const i = Math.floor(Math.random() * nodes.length)
        packets.push({ i, t: 0 })
      }
      for (let p = packets.length - 1; p >= 0; p -= 1) {
        const pack = packets[p]
        pack.t += 0.01
        const a = nodes[pack.i]
        const b = nodes[(pack.i + 3) % nodes.length]
        const x = a.x + (b.x - a.x) * pack.t
        const y = a.y + (b.y - a.y) * pack.t
        ctx.fillStyle = `rgba(${c.str}, 0.8)`
        ctx.beginPath()
        ctx.arc(x, y, 2.2, 0, Math.PI * 2)
        ctx.fill()
        if (pack.t >= 1) packets.splice(p, 1)
      }

      for (const n of nodes) {
        n.pulse += 0.03
        const glow = 0.35 + 0.25 * Math.sin(n.pulse)
        ctx.fillStyle = `rgba(${colorOf(c, n.kind)}, ${0.55 + glow * 0.3})`
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function drawPanes(c) {
      ctx.textBaseline = 'top'
      for (const pane of panes) {
        pane.x += pane.vx
        pane.y += pane.vy
        if (pane.x < pane.minX) pane.x = pane.minX
        if (pane.x > pane.maxX) pane.x = pane.maxX
        pane.life += 0.0085
        pane.typed += 2.2
        if (pane.glitch > 0) pane.glitch -= 1
        if (Math.random() < 0.01) pane.glitch = 4

        if (pane.life > 1 || pane.y > height - 12 || pane.x < -40 || pane.x > width - 40) {
          Object.assign(pane, makePane(pane.slot, pane.paneIndex + 1))
        }

        const fade =
          pane.life < 0.12 ? pane.life / 0.12 : pane.life > 0.72 ? (1 - pane.life) / 0.28 : 1
        const jx = pane.glitch ? (Math.random() - 0.5) * 3 : 0
        const x = pane.x + jx
        const y = pane.y
        const alpha = (theme === 'dark' ? 0.48 : 0.38) * fade

        ctx.fillStyle = `rgba(${c.pane}, ${alpha})`
        roundRect(x, y, pane.w, pane.h, 8)
        ctx.fill()
        ctx.strokeStyle = `rgba(${colorOf(c, pane.kind === 'sql' ? 'sql' : pane.kind === 'ai' ? 'ai' : pane.kind === 'hack' ? 'hack' : 'kw')}, ${0.35 * fade})`
        ctx.lineWidth = 1
        roundRect(x, y, pane.w, pane.h, 8)
        ctx.stroke()

        ctx.fillStyle = '#ff5f57'
        ctx.beginPath()
        ctx.arc(x + 12, y + 11, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#febc2e'
        ctx.beginPath()
        ctx.arc(x + 22, y + 11, 3, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#28c840'
        ctx.beginPath()
        ctx.arc(x + 32, y + 11, 3, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = '10px "IBM Plex Mono", monospace'
        ctx.fillStyle = `rgba(${c.dim}, ${0.85 * fade})`
        ctx.fillText(pane.tag, x + 44, y + 6)

        let chars = Math.floor(pane.typed)
        ctx.font = '11.5px "IBM Plex Mono", monospace'
        pane.lines.forEach((line, li) => {
          let px = x + 12
          const py = y + 24 + li * 16
          for (const tok of line) {
            const show = tok.t.slice(0, Math.max(0, chars))
            chars -= tok.t.length
            if (!show) return
            ctx.fillStyle = `rgba(${colorOf(c, tok.c)}, ${0.92 * fade})`
            ctx.fillText(show, px, py)
            px += ctx.measureText(show).width
            if (chars <= 0) return
          }
        })
      }
    }

    function draw() {
      time += 16
      ctx.clearRect(0, 0, width, height)
      const c = palette(theme)
      drawRain(c)
      drawNet(c)
      drawPanes(c)

      ctx.globalCompositeOperation = 'destination-in'
      const veil = ctx.createRadialGradient(
        width * 0.42,
        height * 0.38,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.92,
      )
      veil.addColorStop(0, 'rgba(0, 0, 0, 0.22)')
      veil.addColorStop(0.45, 'rgba(0, 0, 0, 0.7)')
      veil.addColorStop(1, 'rgba(0, 0, 0, 1)')
      ctx.fillStyle = veil
      ctx.fillRect(0, 0, width, height)
      ctx.globalCompositeOperation = 'source-over'

      if (pointer.x > 0) {
        for (const n of nodes) {
          n.x += (pointer.x - n.x) * 0.0004
          n.y += (pointer.y - n.y) * 0.0004
        }
      }

      frame = requestAnimationFrame(draw)
    }

    function onMove(event) {
      const box = canvas.getBoundingClientRect()
      pointer.x = event.clientX - box.left
      pointer.y = event.clientY - box.top
    }

    function onLeave() {
      pointer.x = -9999
      pointer.y = -9999
    }

    if (resize()) spawn()
    else spawn()
    draw()
    function onResize() {
      if (resize()) spawn()
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [theme])

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
