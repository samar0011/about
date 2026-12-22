import { useEffect, useMemo, useRef, useState } from 'react'
import { commandList, profile, terminalWelcome } from '../data/profile'
import { useTheme } from '../context/ThemeContext'

let lineId = 0
function line(text, kind = 'out') {
  lineId += 1
  return { id: lineId, kind, text }
}

export default function Terminal() {
  const { toggleTheme, theme } = useTheme()
  const [history, setHistory] = useState(() =>
    terminalWelcome.map((text) => line(text, 'sys')),
  )
  const [input, setInput] = useState('')
  const [cmdIndex, setCmdIndex] = useState(-1)
  const commandsRef = useRef([])
  const scroller = useRef(null)
  const field = useRef(null)

  const names = useMemo(() => commandList.map((c) => c.cmd), [])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [history])

  function print(lines) {
    setHistory((prev) => [...prev, ...lines.map((item) => (typeof item === 'string' ? line(item) : item))])
  }

  function run(raw) {
    const value = raw.trim()
    print([line(`${profile.handle} ~ % ${raw}`, 'cmd')])
    if (!value) return

    commandsRef.current = [...commandsRef.current, value]
    setCmdIndex(-1)

    const [cmd, ...rest] = value.split(/\s+/)
    const arg = rest.join(' ')
    const key = cmd.toLowerCase()

    const replies = {
      help: [
        'available commands',
        ...commandList.map((c) => `  ${c.cmd.padEnd(12)} ${c.hint}`),
      ],
      whoami: [`${profile.name}  —  ${profile.title}`],
      about: [profile.summary],
      skills: profile.skillCategories
        .filter((tab) => tab.id !== 'all')
        .flatMap((tab) => [
          `${tab.label}:`,
          `  ${profile.skills
            .filter((skill) => skill.category === tab.id)
            .map((skill) => skill.name)
            .join(' · ')}`,
        ]),
      experience: profile.experience.flatMap((job) => [
        `${job.role} @ ${job.company}  (${job.period})`,
        ...job.points.slice(0, 2).map((p) => `  - ${p}`),
        '',
      ]),
      projects: profile.projects.map(
        (p) => `${p.title}  [${p.tag}]  —  ${p.stack.join(', ')}`,
      ),
      dsa: profile.competitive.map(
        (c) =>
          `${c.platform}: ${c.value}  (${c.detail})${c.href ? `  ${c.href}` : ''}`,
      ),
      education: [
        `${profile.education.degree}`,
        `${profile.education.school}  ·  ${profile.education.period}  ·  CGPA ${profile.education.gpa}`,
      ],
      contact: [
        `email     ${profile.email}`,
        `phone     ${profile.phone}`,
        `linkedin  ${profile.links.linkedin}`,
        `github    ${profile.links.github}`,
        `location  ${profile.location}`,
      ],
      ls: ['about  experience  work  skills  arena  education  contact  resume.pdf'],
      date: [new Date().toString()],
      pwd: ['/home/samarjeet/lab'],
    }

    if (key === 'clear') {
      setHistory([])
      return
    }
    if (key === 'theme' || key === 'lamp') {
      toggleTheme()
      print([`lamp ${theme === 'dark' ? 'off → day' : 'on → night'}`])
      return
    }
    if (key === 'resume' || key === 'open') {
      window.open(profile.resume, '_blank')
      print(['opening resume.pdf …'])
      return
    }
    if (key === 'neofetch') {
      print([
        line('           .--.           samarjeet@blr', 'sys'),
        line('          |o_o |          --------------', 'sys'),
        line('          |:_/ |          OS:      Engineer Lab', 'sys'),
        line('         //   \\ \\         Host:    Impact Analytics', 'sys'),
        line('        (|     | )        Kernel:  React + FastAPI', 'sys'),
        line("       /'\\_   _/`\\        Uptime:  3+ years shipping", 'sys'),
        line('       \\___)=(___/        Shell:   zsh', 'sys'),
        line(`                          Stack:   ${profile.skills.Languages.join(', ')}`, 'sys'),
        line('                          CPU:     DSA Specialist 1502', 'sys'),
        line(`                          Theme:   ${theme}`, 'sys'),
      ])
      return
    }
    if (key === 'echo') {
      print([arg || ''])
      return
    }
    if (key === 'sudo') {
      print(['nice try. this shell belongs to samarjeet.'])
      return
    }
    if (key === 'cd') {
      print([`cd: ${arg || '~'}: staying in /home/samarjeet/lab`])
      return
    }
    if (replies[key]) {
      print(replies[key])
      return
    }
    print([
      `zsh: command not found: ${cmd}`,
      "type 'help' to see what this shell knows.",
    ])
  }

  function onKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault()
      run(input)
      setInput('')
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      const cmds = commandsRef.current
      if (!cmds.length) return
      const next = cmdIndex < 0 ? cmds.length - 1 : Math.max(0, cmdIndex - 1)
      setCmdIndex(next)
      setInput(cmds[next])
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      const cmds = commandsRef.current
      if (cmdIndex < 0) return
      const next = cmdIndex + 1
      if (next >= cmds.length) {
        setCmdIndex(-1)
        setInput('')
      } else {
        setCmdIndex(next)
        setInput(cmds[next])
      }
    } else if (event.key === 'Tab') {
      event.preventDefault()
      const match = names.filter((n) => n.startsWith(input.trim().toLowerCase()))
      if (match.length === 1) setInput(match[0])
    } else if (event.key === 'c' && event.ctrlKey) {
      setInput('')
    }
  }

  return (
    <section className="section terminal-wrap" id="terminal">
      <div className="section-head">
        <p className="eyebrow">// lab console</p>
        <h2>Interactive shell</h2>
        <p className="lede">
          Type commands to inspect background, work, and contact details.
        </p>
      </div>
      <div
        className="terminal"
        onClick={() => field.current?.focus()}
        role="application"
        aria-label="Developer terminal"
      >
        <div className="terminal-bar">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
          <span className="terminal-title">{profile.handle} ~ (zsh)</span>
        </div>
        <div className="terminal-body" ref={scroller}>
          {history.map((item) => (
            <pre key={item.id} className={`tline t-${item.kind}`}>
              {item.text}
            </pre>
          ))}
          <div className="tprompt">
            <span className="tuser">{profile.handle}</span>
            <span className="tsep"> ~ % </span>
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
            />
            <span className="tcaret" />
          </div>
        </div>
      </div>
    </section>
  )
}
