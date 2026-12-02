// The pushpin drawn at the top of each card.
export default function Pin() {
  return (
    <span className="pin" aria-hidden="true">
      <svg width="30" height="40" viewBox="0 0 30 40">
        <path d="M15 24v14" stroke="#9A9A9A" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M8 3h14l-2 8c4 2 6 5 6 9H4c0-4 2-7 6-9z"
          fill="#1B1B1B"
        />
        <path d="M10 4h4l-1.5 7c-2.5 1.5-4 3.5-4.5 6H6c.6-3 2.4-5 5-6.5z" fill="#fff" opacity=".22" />
      </svg>
    </span>
  )
}
