const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzu4UCgQB71jhUiCBioCOLNfWexbwnJPJ79y-9fRX0x1ftlb507cDERVNVszue4TSY0/exec'
// Differs from the first version, so an Apps Script that has not been updated
// rejects the new answers instead of saving empty rows.
const SURVEY_TOKEN = 'msc_schema_evolution_survey_2026_v2'

export async function submitSurvey({
  participantId,
  setupOrder,
  durationSeconds,
  answers,
}) {
  // text/plain keeps this a simple request, which Apps Script needs because it
  // cannot answer a CORS preflight. The reply is readable, so a failed save is
  // shown to the participant.
  const response = await fetch(SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      survey_token: SURVEY_TOKEN,
      participant_id: participantId,
      setup_order: setupOrder,
      duration_seconds: durationSeconds,
      answers,
    }),
  })
  const result = await response.json()

  if (!result.ok) {
    throw new Error(result.error || 'The response was not saved')
  }
}
