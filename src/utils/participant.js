const PARTICIPANT_ID_KEY = 'msc_schema_evolution_v2_participant_id'
const SETUP_ORDER_KEY = 'msc_schema_evolution_v2_setup_order'

const memory = {}

// Some browsers block localStorage. The survey must still work there.
function read(key) {
  try {
    return localStorage.getItem(key) || memory[key]
  } catch {
    return memory[key]
  }
}

function write(key, value) {
  memory[key] = value

  try {
    localStorage.setItem(key, value)
  } catch {
    // The value is kept in memory for this visit.
  }
}

function getOrCreate(key, create) {
  const existingValue = read(key)

  if (existingValue) {
    return existingValue
  }

  const value = create()
  write(key, value)

  return value
}

export function getParticipant() {
  return {
    participantId: getOrCreate(PARTICIPANT_ID_KEY, () => crypto.randomUUID()),
    // Half of the participants see Setup B first. Kept across reloads, so
    // that nobody sees both orders.
    setupOrder: getOrCreate(SETUP_ORDER_KEY, () =>
      Math.random() < 0.5 ? 'A_first' : 'B_first',
    ),
  }
}

// After a saved submission, the next person on this browser starts afresh.
export function clearParticipant() {
  ;[PARTICIPANT_ID_KEY, SETUP_ORDER_KEY].forEach((key) => {
    delete memory[key]

    try {
      localStorage.removeItem(key)
    } catch {
      // Nothing was stored.
    }
  })
}
