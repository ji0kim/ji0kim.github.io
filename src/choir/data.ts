// Every song, name and lyric here is invented for the public demo.

export type Song = {
  id: string
  number: string
  title: string
  parts: string[]
  lyrics: string
}

export type Hymn = { number: string; nameEng: string; nameKor: string | null }

export type Service = {
  date: string
  songId: string
  singBy: string
  leader: string
  opening: Hymn[]
  closing: Hymn[]
}

export const songs: Song[] = [
  {
    id: 'S1',
    number: '512',
    title: 'Morning on the River',
    parts: ['Soprano', 'Alto', 'Tenor', 'Bass'],
    lyrics:
      'Morning on the river, light on every stone,\nEvery voice together, no one sings alone.\n\nCarry us, O water, past the bridge and by,\nHome beneath the breaking of a wider sky.',
  },
  {
    id: 'S2',
    number: '528',
    title: 'Lamps Along the Road',
    parts: ['Soprano', 'Alto'],
    lyrics:
      'Lamps along the road tonight,\nOne for each who came before.\nWe will keep the windows bright,\nWe will not lock the door.',
  },
]

export const services: Service[] = [
  {
    date: '2027-03-07',
    songId: 'S1',
    singBy: 'Full choir',
    leader: 'Mina Park',
    opening: [
      { number: '501', nameEng: 'Gather at the Gate', nameKor: '문 앞에 모여' },
      { number: '507', nameEng: 'A Quiet Beginning', nameKor: '고요한 시작' },
    ],
    closing: [{ number: '540', nameEng: 'Go Out Singing', nameKor: null }],
  },
  {
    date: '2027-03-14',
    songId: 'S2',
    singBy: 'Women’s choir',
    leader: 'Daniel Reed',
    opening: [{ number: '515', nameEng: 'Open Every Window', nameKor: '창을 열어라' }],
    closing: [{ number: '544', nameEng: 'Until Next Week', nameKor: '다음 주까지' }],
  },
]
