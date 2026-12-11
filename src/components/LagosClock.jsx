import { useEffect, useState } from 'react'

function lagosTime() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Africa/Lagos',
  }).format(new Date())
}

// Live local time for the footer, e.g. "Lagos · 04:42 WAT".
export default function LagosClock() {
  const [time, setTime] = useState(lagosTime)
  useEffect(() => {
    const id = setInterval(() => setTime(lagosTime()), 30000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="lagos-clock">
      <span className="dot dot-live"></span>
      Lagos · {time} WAT
    </span>
  )
}
