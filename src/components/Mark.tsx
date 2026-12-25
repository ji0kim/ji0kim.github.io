import type { ReactNode } from 'react'

const paths = {
  circle: 'M34 9 C10 16 1 34 3 54 C6 84 34 95 60 93 C86 91 99 72 97 46 C95 16 66 3 40 5 C27 6 16 11 9 21',
  underline: 'M2 40 C24 26 50 58 74 40 C84 33 92 36 98 44',
}

/** A hand-drawn mark around or under a few words. It is decoration only. */
export function Mark({ kind, children }: { kind: keyof typeof paths; children: ReactNode }) {
  return (
    <span className={`mark mark-${kind}`}>
      {children}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={paths[kind]} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  )
}
