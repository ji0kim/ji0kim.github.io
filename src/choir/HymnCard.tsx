import type { Hymn, Service, Song } from './data'

function HymnRows({ label, hymns }: { label: string; hymns: Hymn[] }) {
  if (hymns.length === 0) return null
  return (
    <>
      <h5>{label}</h5>
      <ul>
        {hymns.map((hymn) => (
          <li key={hymn.number}>
            <span>{hymn.number}</span>
            <span>
              {hymn.nameEng}
              {hymn.nameKor && <small lang="ko">{hymn.nameKor}</small>}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

type Props = {
  service: Service
  song: Song
  onOpenLyrics: () => void
}

export function HymnCard({ service, song, onOpenLyrics }: Props) {
  return (
    <div className="hymn-card">
      <div className="hymn-head">
        <h4>Sunday hymn</h4>
        <span className="pill">{service.singBy}</span>
      </div>
      <p className="hymn-number">{song.number}</p>
      <p className="hymn-title">{song.title}</p>
      <button type="button" className="chip" onClick={onOpenLyrics}>
        Lyrics
      </button>
      <p className="hymn-parts">Practice parts: {song.parts.join(', ')}</p>
      <div className="hymn-head hymn-second">
        <h4>Starting hymn</h4>
        <span className="pill">{service.leader}</span>
      </div>
      <HymnRows label="Opening" hymns={service.opening} />
      <HymnRows label="Closing" hymns={service.closing} />
    </div>
  )
}
