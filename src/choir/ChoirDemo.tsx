import { useState } from 'react'
import { services, songs } from './data'
import { comingService, sundayLabel } from './dates'
import { HymnCard } from './HymnCard'

// The demo is fixed on a Friday, two days before its first service.
const demoNow = new Date('2027-03-05T12:00:00Z')

type Screen = { name: 'home' } | { name: 'library' } | { name: 'song'; id: string }

export function ChoirDemo({ now = demoNow }: { now?: Date }) {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })

  const service = comingService(services, now)
  const song = service && songs.find((item) => item.id === service.songId)
  const openSong = screen.name === 'song' ? songs.find((item) => item.id === screen.id) : undefined

  return (
    <div className="choir-demo">
      <section className="phone" aria-label="Choir app demo">
        <div className="phone-screen">
          {screen.name === 'home' && (
            <>
              <div className="phone-top">
                <p className="phone-title">{sundayLabel(now)}</p>
                <button type="button" onClick={() => setScreen({ name: 'library' })}>
                  Music library
                </button>
              </div>
              {service && song ? (
                <HymnCard
                  service={service}
                  song={song}
                  onOpenLyrics={() => setScreen({ name: 'song', id: song.id })}
                />
              ) : (
                <p>No service is scheduled.</p>
              )}
            </>
          )}
          {screen.name === 'library' && (
            <>
              <div className="phone-top">
                <p className="phone-title">Songs</p>
                <button type="button" onClick={() => setScreen({ name: 'home' })}>
                  Back to Sunday
                </button>
              </div>
              <ul className="song-list">
                {songs.map((item) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => setScreen({ name: 'song', id: item.id })}>
                      <strong>{item.title}</strong>
                      <span>{item.parts.length} parts and lyrics</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          {openSong && (
            <>
              <div className="phone-top">
                <p className="phone-title">{openSong.title}</p>
                <button type="button" onClick={() => setScreen({ name: 'home' })}>
                  Back to Sunday
                </button>
              </div>
              <p className="lyrics">{openSong.lyrics}</p>
            </>
          )}
        </div>
      </section>
      <p className="note">Working demo. All songs and names are invented.</p>
    </div>
  )
}
