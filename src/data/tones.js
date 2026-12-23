// Each vehicle gets a colour identity derived from its paint, used for
// immersive backgrounds on heroes, feature rows and detail pages.
export const TONES = {
  oxblood: { name: 'oxblood', bg: '#5e2419', deep: '#43180f', fg: '#f4e7dc', muted: 'rgba(244,231,220,0.62)' },
  ochre: { name: 'ochre', bg: '#a7792b', deep: '#7d5a1e', fg: '#fbf3e4', muted: 'rgba(251,243,228,0.7)' },
  rust: { name: 'rust', bg: '#8f4a23', deep: '#6b3517', fg: '#fbeee3', muted: 'rgba(251,238,227,0.66)' },
  bone: { name: 'bone', bg: '#d9cfc0', deep: '#c6baa8', fg: '#2a1d16', muted: 'rgba(42,29,22,0.6)' },
  espresso: { name: 'espresso', bg: '#231915', deep: '#160f0c', fg: '#efe5d8', muted: 'rgba(239,229,216,0.58)' },
  stone: { name: 'stone', bg: '#6a6058', deep: '#514841', fg: '#f3ece2', muted: 'rgba(243,236,226,0.64)' },
  slate: { name: 'slate', bg: '#34424f', deep: '#25303a', fg: '#eef0ec', muted: 'rgba(238,240,236,0.62)' },
  olive: { name: 'olive', bg: '#4b5340', deep: '#373d2f', fg: '#f1eee2', muted: 'rgba(241,238,226,0.64)' },
}

const RULES = [
  [/rosso|red|firenze|toronto|jupiter|dynamite/i, 'oxblood'],
  [/yellow|solarbeam|marino/i, 'ochre'],
  [/arancio|orange/i, 'rust'],
  [/black|obsidian|jet|mythos|carbon|shadow|pitch|onyx|santorini|phantom|nocturne|magno/i, 'espresso'],
  [/blue|portimao|denim|reef|riverside|celestial|blu /i, 'slate'],
  [/green|python/i, 'olive'],
  [/white|pearl|polar|crayon|glacier|arctic|bianco|star|platinum/i, 'bone'],
  [/gr[ae]y|nardo|daytona|selenite|lunar|grigio|gun|brands|predawn|silver/i, 'stone'],
]

export function toneFor(color = '') {
  const hit = RULES.find(([re]) => re.test(color))
  return TONES[hit ? hit[1] : 'stone']
}
