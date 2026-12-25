import { services } from './data'
import { comingService, sundayLabel } from './dates'

describe('sundayLabel', () => {
  it.each([
    ['2027-03-05T12:00:00Z', 'This Sunday'],
    ['2027-03-06T12:00:00Z', 'Tomorrow'],
    ['2027-03-07T12:00:00Z', 'Today'],
    ['2027-03-08T12:00:00Z', 'This Sunday'],
  ])('at %s it reads %s', (now, label) => {
    expect(sundayLabel(new Date(now))).toBe(label)
  })

  it('follows London time during British Summer Time', () => {
    // 23:30 UTC on Sunday 6 June is already Monday in London.
    expect(sundayLabel(new Date('2027-06-06T23:30:00Z'))).toBe('This Sunday')
  })
})

describe('comingService', () => {
  it('keeps this Sunday up until the day is over', () => {
    expect(comingService(services, new Date('2027-03-07T23:59:00Z'))?.date).toBe('2027-03-07')
    expect(comingService(services, new Date('2027-03-08T00:01:00Z'))?.date).toBe('2027-03-14')
  })

  it('returns nothing when no later service exists', () => {
    expect(comingService(services, new Date('2027-04-01T12:00:00Z'))).toBeUndefined()
  })
})
