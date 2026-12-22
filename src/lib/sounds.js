let audioCtx

function context() {
  if (!audioCtx) {
    audioCtx = new AudioContext()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
  return audioCtx
}

export function playLampClick(turningOn) {
  let ctx
  try {
    ctx = context()
  } catch {
    return
  }
  const now = ctx.currentTime

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.08, ctx.sampleRate)
  const data = noiseBuffer.getChannelData(0)
  for (let i = 0; i < data.length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.18))
  }
  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuffer
  const noiseFilter = ctx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.value = turningOn ? 1800 : 900
  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.16, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination)
  noise.start(now)

  const osc = ctx.createOscillator()
  osc.type = 'square'
  osc.frequency.setValueAtTime(turningOn ? 220 : 140, now)
  osc.frequency.exponentialRampToValueAtTime(turningOn ? 90 : 50, now + 0.09)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.05, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11)
  osc.connect(gain).connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.12)

  if (turningOn) {
    const hum = ctx.createOscillator()
    hum.type = 'sine'
    hum.frequency.value = 55
    const humGain = ctx.createGain()
    humGain.gain.setValueAtTime(0.0001, now)
    humGain.gain.exponentialRampToValueAtTime(0.018, now + 0.12)
    humGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)
    hum.connect(humGain).connect(ctx.destination)
    hum.start(now)
    hum.stop(now + 0.46)
  }
}
