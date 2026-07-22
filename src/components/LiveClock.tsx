import { useEffect, useState, type FC } from 'react'

/** A genuinely real-time element — ticks off the visitor's own clock, every second. */
const LiveClock: FC<{ className?: string }> = ({ className }) => {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className={className}>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse" aria-hidden="true" />
      {now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      <span className="text-white/30"> local</span>
    </span>
  )
}

export default LiveClock
