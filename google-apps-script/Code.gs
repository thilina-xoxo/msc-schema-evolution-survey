// Saves each survey response as one row in the RESPONSES_SHEET tab.
// Tabs from the first version of the survey are never read or changed.

const SURVEY_TOKEN = 'msc_schema_evolution_survey_2026_v2';
const SURVEY_VERSION = 2;
const RESPONSES_SHEET = 'responses_v2';
const LIST_SEPARATOR = ' | ';
const MAX_TEXT_LENGTH = 5000;

const META_COLUMNS = [
  'submitted_at',
  'participant_id',
  'survey_version',
  'setup_order',
  'duration_seconds',
];

// Keep these the same as the column names in src/survey/questions.js.
const ANSWER_COLUMNS = [
  'q01_consent',
  'q02_role',
  'q02_role_other',
  'q03_se_experience',
  'q04_distributed_experience',
  'q05_relational',
  'q05_postgresql_jsonb',
  'q05_document',
  'q05_graph',
  'q05_native_multi_model',
  'q06_organisation_size',
  'q07_team_persistence',
  'q08_deployment_frequency',
  'q09_change_lead_time',
  'q10_change_fail_rate',
  'q11_recovery_time',
  'q12_ai_use',
  'q13_data_sharing',
  'q14_realism',
  'q15_s1_a_effort_days',
  'q16_s1_a_mental_effort',
  'q17_s1_a_risk',
  'q18_s1_a_satisfaction',
  'q19_s1_b_effort_days',
  'q20_s1_b_mental_effort',
  'q21_s1_b_risk',
  'q22_s1_b_satisfaction',
  'q23_s1_ai_helps_more',
  'q24_s2_a_effort_days',
  'q25_s2_a_mental_effort',
  'q26_s2_a_risk',
  'q27_s2_a_satisfaction',
  'q28_s2_a_coordination_share',
  'q29_s2_b_effort_days',
  'q30_s2_b_mental_effort',
  'q31_s2_b_risk',
  'q32_s2_b_satisfaction',
  'q33_s2_b_coordination_share',
  'q34_s2_ai_helps_more',
  'q35_first_step',
  'q35_first_step_other',
  'q35_first_step_reason',
  'q36_ai_tools',
  'q36_clear_requirements',
  'q36_stable_architecture',
  'q36_automated_tools',
  'q36_senior_guidance',
  'q36_documentation',
  'q37_top_factor',
  'q38_practices',
  'q39_tools',
  'q40_polyglot_conditions',
  'q41_productivity_hack',
  'q42_databases',
  'q42_teams',
  'q43_planned_days',
  'q43_actual_days',
  'q44_warning_signs',
  'q45_management_actions',
];

// Opening the web app URL in a browser shows whether the script can save.
function doGet() {
  let status;

  try {
    getSpreadsheet();
    status = { ok: true, survey_version: SURVEY_VERSION, sheet_connected: true };
  } catch (error) {
    status = {
      ok: false,
      survey_version: SURVEY_VERSION,
      sheet_connected: false,
      error: String(error),
    };
  }

  return createJsonResponse(status);
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    const payload = JSON.parse(e.postData.contents || '{}');

    if (payload.survey_token !== SURVEY_TOKEN) {
      return createJsonResponse({ ok: false, error: 'Invalid survey token' });
    }

    if (!payload.participant_id) {
      return createJsonResponse({ ok: false, error: 'Missing participant_id' });
    }

    if (!payload.answers || payload.answers.q01_consent !== 'Yes') {
      return createJsonResponse({ ok: false, error: 'Missing consent' });
    }

    // One submission at a time, so that two rows cannot collide.
    lock.waitLock(30000);

    const sheet = getOrCreateResponsesSheet();
    const headers = getHeaders(sheet);
    const participantId = sanitizeValue(payload.participant_id);

    // A repeated submission, for example after a lost connection, is saved once.
    if (!hasParticipant(sheet, headers, participantId)) {
      const row = Object.assign({}, payload.answers, {
        submitted_at: new Date(),
        participant_id: participantId,
        survey_version: SURVEY_VERSION,
        setup_order: payload.setup_order,
        duration_seconds: payload.duration_seconds,
      });

      sheet.appendRow(headers.map((header) => sanitizeValue(row[header])));
      SpreadsheetApp.flush();
    }

    return createJsonResponse({ ok: true });
  } catch (error) {
    return createJsonResponse({ ok: false, error: String(error) });
  } finally {
    lock.releaseLock();
  }
}

// The sheet ID is kept in the script property SPREADSHEET_ID, not in this
// file, because the repository is public. A script that was created from inside
// the Google Sheet does not need the property.
function getSpreadsheet() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(
    'SPREADSHEET_ID'
  );
  const spreadsheet = spreadsheetId
    ? SpreadsheetApp.openById(spreadsheetId.trim())
    : SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('Script property SPREADSHEET_ID is missing');
  }

  return spreadsheet;
}

function getOrCreateResponsesSheet() {
  const spreadsheet = getSpreadsheet();
  const sheet =
    spreadsheet.getSheetByName(RESPONSES_SHEET) ||
    spreadsheet.insertSheet(RESPONSES_SHEET);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(META_COLUMNS.concat(ANSWER_COLUMNS));
    sheet.setFrozenRows(1);
  }

  return sheet;
}

// Existing headers are never renamed or moved, because that would mislabel
// saved answers. A missing column is added on the right.
function getHeaders(sheet) {
  const headers = sheet
    .getRange(1, 1, 1, sheet.getLastColumn())
    .getValues()[0]
    .map(String);
  const missing = META_COLUMNS.concat(ANSWER_COLUMNS).filter(
    (column) => headers.indexOf(column) === -1
  );

  if (missing.length > 0) {
    const firstColumn = headers.length + 1;
    const extraColumns =
      headers.length + missing.length - sheet.getMaxColumns();

    if (extraColumns > 0) {
      sheet.insertColumnsAfter(sheet.getMaxColumns(), extraColumns);
    }

    sheet.getRange(1, firstColumn, 1, missing.length).setValues([missing]);
  }

  return headers.concat(missing);
}

function hasParticipant(sheet, headers, participantId) {
  const rowCount = sheet.getLastRow() - 1;

  if (rowCount < 1) {
    return false;
  }

  return sheet
    .getRange(2, headers.indexOf('participant_id') + 1, rowCount, 1)
    .getValues()
    .some((row) => String(row[0]) === participantId);
}

function sanitizeValue(value) {
  if (value === undefined || value === null) {
    return '';
  }

  if (value instanceof Date || typeof value === 'number') {
    return value;
  }

  const text = (Array.isArray(value) ? value.join(LIST_SEPARATOR) : String(value))
    .trim()
    .slice(0, MAX_TEXT_LENGTH);

  // Free text must never run as a spreadsheet formula.
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function createJsonResponse(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
