// Mock gameweek and fixtures for transfers view
export const currentGameweek = 27
export const gameweekDeadline = 'Thu 11 Jun, 18:30'

export const mockFixtures = [
  { id: 'f1', date: 'Thu 11 Jun', time: '19:00', home: 'United States', away: 'Mexico' },
  { id: 'f2', date: 'Fri 12 Jun', time: '18:00', home: 'Brazil', away: 'Argentina' },
  { id: 'f3', date: 'Fri 12 Jun', time: '21:00', home: 'France', away: 'Germany' },
  { id: 'f4', date: 'Sat 13 Jun', time: '17:00', home: 'Spain', away: 'England' },
  { id: 'f5', date: 'Sat 13 Jun', time: '20:00', home: 'Portugal', away: 'Netherlands' },
]

/** Deterministic simulated result for a fixture (for MOTM and correct score display). */
export function getSimulatedResult(fixtureId, playerIdsInMatch) {
  if (!playerIdsInMatch?.length) {
    return { homeScore: 1, awayScore: 0, motmPlayerId: null }
  }
  const seed = (fixtureId + '').split('').reduce((s, c) => s + c.charCodeAt(0), 0)
  const homeScore = (seed * 1103515245 + 12345) >>> 0
  const awayScore = (seed * 1103515245 + 54321) >>> 0
  const home = (homeScore % 5)
  const away = (awayScore % 5)
  const motmIndex = ((seed * 7919 + 1) >>> 0) % playerIdsInMatch.length
  return {
    homeScore: home,
    awayScore: away,
    motmPlayerId: playerIdsInMatch[motmIndex],
  }
}

export const gameweekLabel = (gw) => `Gameweek ${gw}`
export const gameweekRange = (gw) => {
  const ranges = {
    27: 'Thu 11 Jun - Sat 13 Jun',
    26: 'Fri 5 Jun - Sun 7 Jun',
    28: 'Sun 14 Jun - Tue 16 Jun',
  }
  return ranges[gw] || `Gameweek ${gw}`
}
