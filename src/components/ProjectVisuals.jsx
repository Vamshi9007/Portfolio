import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { ease } from '../motion'

// Replays the scene every `ms` while it is on screen by remounting it with a new key.
const useLoop = (ms) => {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-15% 0px' })
  const [cycle, setCycle] = useState(0)
  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setCycle((c) => c + 1), ms)
    return () => clearInterval(id)
  }, [inView, ms])
  return [ref, inView ? cycle : -1]
}

const pop = (delay) => ({
  initial: { opacity: 0, y: 12, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.5, ease, delay },
})

export const ChatVisual = () => {
  const [ref, cycle] = useLoop(7000)
  const lines = [92, 78, 86, 70, 54]
  return (
    <div className='viz viz-chat' ref={ref}>
      <div className='viz-bar mono'>
        <span>phoenix-gpt</span>
        <span>gemini · claude</span>
      </div>
      {cycle >= 0 && (
        <div className='viz-chat-body' key={cycle}>
          <motion.div className='bubble bubble--user' {...pop(0.2)}>
            What fire-exit width does the spec require for Tower B?
          </motion.div>
          <motion.div className='viz-steps mono' {...pop(0.9)}>
            {['access ✓', 'vector + keyword', 'rerank', 'stream'].map((s, i) => (
              <motion.span key={s} initial={{ opacity: 0.2 }} animate={{ opacity: 1 }} transition={{ delay: 1 + i * 0.35 }}>
                {s}
              </motion.span>
            ))}
          </motion.div>
          <motion.div className='bubble bubble--bot' {...pop(2.2)}>
            {lines.map((w, i) => (
              <motion.span
                key={i}
                className='stream-line'
                initial={{ width: 0 }}
                animate={{ width: `${w}%` }}
                transition={{ duration: 0.7, ease: 'linear', delay: 2.5 + i * 0.6 }}
              />
            ))}
            <div className='cites'>
              {['spec.pdf · p.14', 'nbc.pdf · p.27'].map((c, i) => (
                <motion.span key={c} className='mono' {...pop(5.1 + i * 0.2)}>
                  {c}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

const towers = [
  { x: 60, floors: 7 },
  { x: 160, floors: 11 },
  { x: 260, floors: 9 },
]
const slabFor = (f) => (f < 4 ? 'slab-a' : f < 8 ? 'slab-b' : 'slab-c')

export const TowersVisual = () => {
  const [ref, cycle] = useLoop(7500)
  return (
    <div className='viz viz-tdr' ref={ref}>
      <div className='viz-bar mono'>
        <span>massing.dxf</span>
        <span>floor-wise slabs</span>
      </div>
      <svg viewBox='0 0 380 270' role='img' aria-label='Towers being measured floor by floor'>
        <defs>
          <pattern id='grid-tdr' width='20' height='20' patternUnits='userSpaceOnUse'>
            <path d='M20 0H0V20' className='grid-line' />
          </pattern>
        </defs>
        <rect width='380' height='270' fill='url(#grid-tdr)' />
        {cycle >= 0 && (
          <g key={cycle}>
            <motion.rect
              x='30' y='40' width='320' height='200' rx='2'
              className='plot-line'
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease }}
            />
            <line x1='20' y1='240' x2='360' y2='240' className='ground' />
            {towers.map((t, ti) =>
              Array.from({ length: t.floors }, (_, f) => (
                <motion.rect
                  key={`${ti}-${f}`}
                  x={t.x} y={240 - (f + 1) * 16} width='64' height='14' rx='1.5'
                  className={slabFor(f)}
                  initial={{ opacity: 0, y: -14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease, delay: 1 + f * 0.12 + ti * 0.25 }}
                />
              )),
            )}
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.6 }}>
              <line x1='238' y1='64' x2='238' y2='240' className='dim' />
              <text x='232' y='150' className='dim-text' transform='rotate(-90 232 150)'>
                11 floors
              </text>
            </motion.g>
          </g>
        )}
      </svg>
      <div className='legend mono'>
        <span><i className='slab-a' /> slab A</span>
        <span><i className='slab-b' /> slab B</span>
        <span><i className='slab-c' /> slab C</span>
        <motion.span className='seal' key={cycle} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.4 }}>
          sha-256 sealed
        </motion.span>
      </div>
    </div>
  )
}

const planPaths = [
  'M40 40 H340 V230 H40 Z',
  'M40 130 H170',
  'M210 130 H340',
  'M170 40 V100',
  'M250 130 V230',
  'M190 130 a20 20 0 0 1 20 -20',
]

export const ReviewVisual = () => {
  const [ref, cycle] = useLoop(7000)
  return (
    <div className='viz viz-review' ref={ref}>
      <div className='viz-bar mono'>
        <span>drawing-review.ext</span>
        <span>vision llm</span>
      </div>
      <svg viewBox='0 0 380 270' role='img' aria-label='An area of a floor plan selected for AI review'>
        <defs>
          <pattern id='grid-rev' width='20' height='20' patternUnits='userSpaceOnUse'>
            <path d='M20 0H0V20' className='grid-line' />
          </pattern>
        </defs>
        <rect width='380' height='270' fill='url(#grid-rev)' />
        {cycle >= 0 && (
          <g key={cycle}>
            {planPaths.map((d, i) => (
              <motion.path
                key={d}
                d={d}
                className='plan-line'
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease, delay: i * 0.15 }}
              />
            ))}
            <motion.rect
              x='160' y='92' width='70' height='60'
              className='select-box'
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ originX: 0, originY: 0 }}
              transition={{ duration: 0.6, ease, delay: 1.8 }}
            />
            <motion.circle
              cx='230' cy='152' r='4' className='select-handle'
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3 }}
            />
          </g>
        )}
      </svg>
      {cycle >= 0 && (
        <div className='review-notes' key={cycle}>
          <motion.div className='bubble bubble--user' {...pop(2.6)}>
            Does this door clear the corridor?
          </motion.div>
          <motion.div className='bubble bubble--bot' {...pop(3.8)}>
            Swing overlaps the 1.2 m corridor — flagged & saved.
          </motion.div>
        </div>
      )}
    </div>
  )
}
