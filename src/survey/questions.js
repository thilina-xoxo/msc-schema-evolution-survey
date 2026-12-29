// Single source of truth for the survey questions.
// `name` is the Google Sheet column. The q-number in it is the number used in
// the research document, and it never changes. The number shown on screen can
// differ, because half of the participants see Setup B before Setup A.

export const NO_SUCH_CHANGE = 'No such change'
const NOT_SURE_NA = 'Not sure / Not applicable'
const NO_TEAM = 'Not sure / I am not currently on a team'

const scale = (labels) =>
  labels.map((label, index) => ({ value: String(index + 1), label }))

const MENTAL_EFFORT = scale([
  'Very, very low mental effort',
  'Very low mental effort',
  'Low mental effort',
  'Rather low mental effort',
  'Neither low nor high mental effort',
  'Rather high mental effort',
  'High mental effort',
  'Very high mental effort',
  'Very, very high mental effort',
])

const LIKELIHOOD = scale([
  'Very unlikely',
  'Unlikely',
  'Neither likely nor unlikely',
  'Likely',
  'Very likely',
])

const SATISFACTION = scale([
  'Very dissatisfied',
  'Dissatisfied',
  'Neither satisfied nor dissatisfied',
  'Satisfied',
  'Very satisfied',
])

const COORDINATION_SHARE = [
  '0% to 10%',
  '11% to 20%',
  '21% to 35%',
  '36% to 50%',
  'More than 50%',
]

const AI_SETUP_PREFERENCE = [
  'Much more in Setup A (Polyglot)',
  'Slightly more in Setup A (Polyglot)',
  'About the same in both',
  'Slightly more in Setup B (Multi-Model)',
  'Much more in Setup B (Multi-Model)',
  'I do not have enough experience with AI tools to say',
]

const FACTORS = [
  ['ai_tools', 'AI-assisted coding tools'],
  ['clear_requirements', 'Clear business requirements'],
  ['stable_architecture', 'A stable, simple architecture'],
  ['automated_tools', 'Automated migration and testing tools'],
  ['senior_guidance', 'Guidance and review from senior engineers'],
  ['documentation', 'Up-to-date schema documentation'],
]

export const consentQuestions = [
  {
    id: 'q01',
    name: 'q01_consent',
    type: 'consent',
    label: 'Consent and eligibility',
    statement:
      'I am 18 or older and work, or have recently worked, in software or data engineering (interns included). I have read the introduction, I am taking part voluntarily, and I will answer personally without using AI to complete the survey. I understand that no name or email is collected, that I can stop at any time before submitting, and that only combined results will be published.',
  },
]

export const backgroundQuestions = [
  {
    id: 'q02',
    name: 'q02_role',
    type: 'single',
    label: 'What is your current role?',
    options: [
      'Intern / Trainee',
      'Junior Software Engineer',
      'Mid-level Software Engineer',
      'Senior Software Engineer',
      'Tech Lead / Staff / Principal Engineer',
      'Software or Data Architect',
      'DevOps / Platform / Data Engineer',
      'Engineering or Delivery Manager',
      'Other',
    ],
    otherName: 'q02_role_other',
  },
  {
    id: 'q03',
    name: 'q03_se_experience',
    type: 'single',
    label:
      'How many years of professional software engineering experience do you have?',
    options: [
      'Less than 1 year',
      '1 to less than 3 years',
      '3 to less than 6 years',
      '6 to less than 10 years',
      '10 years or more',
    ],
  },
  {
    id: 'q04',
    name: 'q04_distributed_experience',
    type: 'single',
    label:
      'How many years have you worked with microservices or other distributed systems?',
    options: [
      'None',
      'Less than 1 year',
      '1 to less than 3 years',
      '3 to less than 6 years',
      '6 years or more',
    ],
  },
  {
    id: 'q05',
    type: 'matrix',
    label: 'What is your highest level of experience with each database type?',
    columns: ['None', 'Study or trial only', 'Used in production'],
    rows: [
      {
        name: 'q05_relational',
        label: 'Relational (e.g. PostgreSQL, MySQL, SQL Server)',
      },
      { name: 'q05_postgresql_jsonb', label: 'PostgreSQL with JSONB columns' },
      { name: 'q05_document', label: 'Document (e.g. MongoDB)' },
      { name: 'q05_graph', label: 'Graph (e.g. Neo4j)' },
      {
        name: 'q05_native_multi_model',
        label: 'Native multi-model (e.g. ArangoDB, OrientDB)',
      },
    ],
  },
  {
    id: 'q06',
    name: 'q06_organisation_size',
    type: 'single',
    label: 'How large is your organisation?',
    options: [
      'Fewer than 50 people',
      '50 to 249',
      '250 to 999',
      '1,000 or more',
      'Not sure',
    ],
  },
  {
    id: 'q07',
    name: 'q07_team_persistence',
    type: 'single',
    label:
      'Which best describes how the main service or product your team works on stores its data?',
    options: [
      'One database, using one data model',
      'One database, using two or more data models (e.g. PostgreSQL tables + JSONB)',
      'Two or more different database technologies',
      NO_TEAM,
    ],
  },
]

export const deliveryQuestions = [
  {
    id: 'q08',
    name: 'q08_deployment_frequency',
    type: 'single',
    label: 'How often does your team deploy to production?',
    options: [
      'Several times a day, on demand',
      'About once a day to once a week',
      'Less than once a week to once a month',
      'Less than once a month',
      NOT_SURE_NA,
    ],
  },
  {
    id: 'q09',
    name: 'q09_change_lead_time',
    type: 'single',
    label:
      'How long does a committed code change usually take to reach production?',
    options: [
      'Less than 1 day',
      '1 day to less than 1 week',
      '1 week to less than 1 month',
      '1 month or more',
      NOT_SURE_NA,
    ],
  },
  {
    id: 'q10',
    name: 'q10_change_fail_rate',
    type: 'single',
    label:
      'About what percentage of production deployments cause a problem that needs a fix, such as a hotfix or rollback?',
    options: [
      '0% to 5%',
      '6% to 10%',
      '11% to 15%',
      '16% to 30%',
      'More than 30%',
      NOT_SURE_NA,
    ],
  },
  {
    id: 'q11',
    name: 'q11_recovery_time',
    type: 'single',
    label:
      'When a deployment causes a problem for users, how long does it usually take to recover?',
    options: [
      'Less than 1 hour',
      '1 hour to less than 1 day',
      '1 day to less than 1 week',
      '1 week or more',
      NOT_SURE_NA,
    ],
  },
  {
    id: 'q12',
    name: 'q12_ai_use',
    type: 'single',
    label:
      'Which best describes how you use AI coding tools for schema-related work?',
    options: [
      'I do not use them for this work',
      'For questions or small code and query snippets',
      'To draft migrations, mappers or tests that I then review',
      'As an agent that can read our repository or schema and make multi-step changes',
    ],
  },
]

export const architectureQuestions = [
  {
    id: 'q13',
    name: 'q13_data_sharing',
    type: 'single',
    label:
      'In both setups, how does the PDT team get product information owned by the CAT team?',
    options: [
      "It reads the CAT team's database directly",
      "It receives CAT's versioned events or calls CAT's API",
      'Both teams write to one shared database',
      "It reads the COT team's Redis store",
    ],
  },
  {
    id: 'q14',
    name: 'q14_realism',
    type: 'scale',
    label:
      'How realistic are these two setups compared with systems you have seen?',
    options: scale([
      'Not at all realistic',
      'Slightly realistic',
      'Moderately realistic',
      'Very realistic',
      'Extremely realistic',
    ]),
  },
]

const questionId = (number) => `q${String(number).padStart(2, '0')}`

function setupQuestions({ first, prefix, bothTeams }) {
  const column = (offset, suffix) =>
    `${questionId(first + offset)}_${prefix}_${suffix}`

  const questions = [
    {
      id: questionId(first),
      name: column(0, 'effort_days'),
      type: 'number',
      label: bothTeams
        ? 'How many working days of hands-on effort would this change most likely need, for both teams together?'
        : 'How many working days of hands-on effort would this change most likely need?',
      helper:
        'Include design, coding, migrations, testing and code review. Do not include waiting time.',
      unit: 'working days',
      min: 0.5,
      max: bothTeams ? 120 : 60,
    },
    {
      id: questionId(first + 1),
      name: column(1, 'mental_effort'),
      type: 'scale',
      label:
        'How much mental effort would it take to design this change and check that it is safe?',
      options: MENTAL_EFFORT,
    },
    {
      id: questionId(first + 2),
      name: column(2, 'risk'),
      type: 'scale',
      label:
        'How likely is it that this change would cause a production bug or inconsistent data?',
      options: LIKELIHOOD,
    },
    {
      id: questionId(first + 3),
      name: column(3, 'satisfaction'),
      type: 'scale',
      label:
        'How satisfied would you be working with this setup for this change?',
      options: SATISFACTION,
    },
  ]

  if (bothTeams) {
    questions.push({
      id: questionId(first + 4),
      name: column(4, 'coordination_share'),
      type: 'single',
      label:
        'What share of the total time to deliver this change would go to coordinating with, or waiting for, the other team?',
      options: COORDINATION_SHARE,
    })
  }

  return questions
}

const aiPreferenceQuestion = (id, scenario) => ({
  id,
  name: `${id}_${scenario}_ai_helps_more`,
  type: 'single',
  label:
    'For this change, in which setup would AI coding tools help you more?',
  options: AI_SETUP_PREFERENCE,
})

export const scenarios = {
  s1: {
    title: 'Section 4: Scenario 1, a change inside one team',
    request:
      'ModaVista is launching product pages for Germany, France, Italy and Spain. The same product must show different content and size guidance in each country. Only the CAT team needs to make changes.',
    teams: ['CAT'],
    tasksIntro: 'The CAT team needs to:',
    setups: {
      A: {
        title: 'Setup A: Polyglot (PostgreSQL + MongoDB)',
        tasks: [
          'Add a product_region_profile table in PostgreSQL.',
          'Add regional content and size guidance to the product documents in MongoDB.',
          'Update the service code and internal API to read and write the regional data.',
          'Keep the regional table and the regional documents consistent with each other.',
          "Add the regional data to CAT's product event on Kafka, without breaking existing consumers.",
        ],
        questions: setupQuestions({ first: 15, prefix: 's1_a' }),
      },
      B: {
        title: 'Setup B: Multi-Model (PostgreSQL with JSONB)',
        tasks: [
          'Add a product_region_profile table in PostgreSQL.',
          'Add regional content and size guidance to the JSONB product documents in the same PostgreSQL database.',
          'Update the service code and internal API to read and write the regional data.',
          'Keep the regional table and the regional documents consistent with each other.',
          "Add the regional data to CAT's product event on Kafka, without breaking existing consumers.",
        ],
        questions: setupQuestions({ first: 19, prefix: 's1_b' }),
      },
    },
    closingTitle: 'Comparing the two setups',
    closingQuestions: [aiPreferenceQuestion('q23', 's1')],
  },
  s2: {
    title: 'Section 5: Scenario 2, a change across two teams',
    request:
      'Today, each product has one yes/no flag called is_recommendable. CAT owns it and sends it to PDT in a Kafka event. ModaVista now needs a separate answer for each country, so the single flag must be replaced. When a product cannot be recommended in a country, PDT must suggest a similar style instead. Both CAT and PDT need to make changes.',
    teams: ['CAT', 'PDT'],
    tasksIntro: 'The two teams need to:',
    setups: {
      A: {
        title:
          'Setup A: Polyglot (CAT: PostgreSQL + MongoDB; PDT: Neo4j + MongoDB)',
        tasks: [
          'CAT: replace the flag in PostgreSQL with a per-country eligibility table, and move existing data into it.',
          'CAT: add per-country style tags to the product documents in MongoDB.',
          'Both: agree a new event format, and support the old and new formats until PDT has switched.',
          'PDT: change its local copy of the flag in MongoDB to the per-country format.',
          'PDT: add "similar style" links in Neo4j, and update recommendations to use the links and the per-country eligibility together.',
        ],
        questions: setupQuestions({
          first: 24,
          prefix: 's2_a',
          bothTeams: true,
        }),
      },
      B: {
        title:
          'Setup B: Multi-Model (CAT: PostgreSQL with JSONB; PDT: ArangoDB)',
        tasks: [
          'CAT: replace the flag in PostgreSQL with a per-country eligibility table, and move existing data into it.',
          'CAT: add per-country style tags to the JSONB product documents in the same PostgreSQL database.',
          'Both: agree a new event format, and support the old and new formats until PDT has switched.',
          'PDT: change its local copy of the flag in ArangoDB documents to the per-country format.',
          'PDT: add "similar style" links in the ArangoDB graph, and update recommendations to use the links and the per-country eligibility together.',
        ],
        questions: setupQuestions({
          first: 29,
          prefix: 's2_b',
          bothTeams: true,
        }),
      },
    },
    closingTitle: 'Comparing and planning',
    closingQuestions: [
      aiPreferenceQuestion('q34', 's2'),
      {
        id: 'q35',
        name: 'q35_first_step',
        type: 'single',
        label:
          'If you were responsible for this change, what would you do first, and why?',
        options: [
          'Clarify the business rules with the product owner',
          'Map every table, document, event and service affected',
          'Agree the new event format with the other team',
          'Plan the rollout and how to undo it',
          'Write or update the tests',
          'Start with the database migration',
          'Ask an AI tool to analyse the code and propose a plan',
          'Ask a more experienced colleague for guidance',
          'Other',
        ],
        otherName: 'q35_first_step_other',
        reasonName: 'q35_first_step_reason',
      },
    ],
  },
}

export const practiceQuestions = [
  {
    id: 'q36',
    type: 'matrix',
    label:
      'How important is each factor for making database schema changes quickly and safely?',
    helper:
      '1 = Not important, 2 = Slightly, 3 = Moderately, 4 = Very, 5 = Essential',
    columns: ['1', '2', '3', '4', '5'],
    rows: FACTORS.map(([key, label]) => ({ name: `q36_${key}`, label })),
  },
  {
    id: 'q37',
    name: 'q37_top_factor',
    type: 'single',
    label:
      'If you could improve only one of these factors in your work, which would help you most?',
    options: FACTORS.map(([, label]) => label),
    shuffle: true,
  },
  {
    id: 'q38',
    name: 'q38_practices',
    type: 'multi',
    label:
      'Which of these practices does your current team use regularly for schema changes?',
    options: [
      'Adding the new structure first and removing the old one later (expand and contract)',
      'Transactional outbox or change data capture (CDC) to publish changes',
      'Contract tests between services',
      'Versioned event or API schemas with compatibility checks',
      'Comparing old and new data before switching over (shadow writes or dual reads)',
      'Feature flags or gradual rollout',
      'Migration test runs in the build pipeline',
      'A tested rollback plan',
      'Required human review of AI-generated migrations',
    ],
    exclusive: ['None of these', NO_TEAM],
    shuffle: true,
  },
  {
    id: 'q39',
    name: 'q39_tools',
    type: 'multi',
    label:
      'Which of these tools does your current team use regularly for schema changes?',
    options: [
      'Relational migration tools (e.g. Flyway, Liquibase)',
      'Migration tools for document or graph databases',
      'Custom scripts written by the team',
      'CDC or streaming tools (e.g. Debezium, Kafka Connect)',
      'A schema registry (e.g. Confluent, Apicurio)',
      'Contract testing tools (e.g. Pact)',
      'Temporary test databases (e.g. Testcontainers)',
      'Data comparison or data quality tools',
      'AI coding tools (e.g. Copilot, Cursor, Claude Code)',
    ],
    exclusive: ['None of these', NO_TEAM],
    shuffle: true,
  },
  {
    id: 'q40',
    name: 'q40_polyglot_conditions',
    type: 'multi',
    label:
      'Which conditions would make you choose separate specialised databases over one multi-model database for a service?',
    max: 3,
    options: [
      'Very high data volume or traffic',
      'Need for advanced features of a specialised database, such as deep graph queries',
      'Parts of the data must scale separately',
      'The team already knows the specialised databases well',
      'Better migration and monitoring tools for the specialised databases',
      'Avoiding dependence on one database product',
      'The data structure rarely changes',
    ],
    exclusive: ['I would always prefer one multi-model database', 'Not sure'],
    shuffle: true,
  },
  {
    id: 'q41',
    name: 'q41_productivity_hack',
    type: 'text',
    optional: true,
    label:
      'Describe one tool, shortcut or way of working your team has actually used that made a schema change faster or safer.',
    helper:
      'For example: what was the problem, what did you do, and what difference did it make? Please do not name people or companies.',
  },
]

export const realChangeQuestions = [
  {
    id: 'q42',
    type: 'matrix',
    label: 'What did that change affect?',
    columns: ['1', '2', '3 or more', NO_SUCH_CHANGE],
    linkedColumn: NO_SUCH_CHANGE,
    rows: [
      { name: 'q42_databases', label: 'Different database technologies' },
      { name: 'q42_teams', label: 'Teams' },
    ],
  },
  {
    id: 'q43',
    type: 'plannedActual',
    label:
      'About how many working days of hands-on effort were planned, and how many did it really take?',
    optional: true,
    rows: [
      {
        name: 'q43_planned_days',
        label: 'Planned days',
        unknown: 'Not estimated',
      },
      {
        name: 'q43_actual_days',
        label: 'Actual days',
        unknown: 'Do not remember',
      },
    ],
    min: 0,
    max: 1000,
  },
]

export const planningQuestions = [
  {
    id: 'q44',
    name: 'q44_warning_signs',
    type: 'multi',
    label:
      'Which warning signs best show that a schema change needs extra care before work starts or before it is merged?',
    max: 3,
    options: [
      'It affects more than one database technology',
      'It affects more than one team',
      'It changes an event or API that other services use',
      'It has no plan for moving existing data or for rollback',
      'It affects a very large table or collection that must stay online',
      'It includes AI-generated migration code without automated tests',
      'Nobody clearly owns the data',
    ],
    shuffle: true,
  },
  {
    id: 'q45',
    name: 'q45_management_actions',
    type: 'multi',
    label:
      'Which management actions most improve confidence in delivering a schema change on time?',
    max: 3,
    options: [
      'A short technical investigation before committing to a deadline',
      'Agreeing API and event formats before teams start coding',
      'Required review by a senior engineer or architect',
      'Automated compatibility checks in the build pipeline',
      'Extra time in the plan for moving data and removing the old version',
      'Gradual rollout with a tested rollback plan',
      'Clear rules for using and reviewing AI-generated code',
    ],
    shuffle: true,
  },
]

export function getSetupSequence(setupOrder) {
  return setupOrder === 'B_first' ? ['B', 'A'] : ['A', 'B']
}

function getScenarioQuestions(scenario, setupOrder) {
  return [
    ...getSetupSequence(setupOrder).flatMap(
      (setup) => scenario.setups[setup].questions,
    ),
    ...scenario.closingQuestions,
  ]
}

// The questions of each step, in the order this participant sees them.
export function getSteps(setupOrder) {
  return [
    consentQuestions,
    backgroundQuestions,
    deliveryQuestions,
    architectureQuestions,
    getScenarioQuestions(scenarios.s1, setupOrder),
    getScenarioQuestions(scenarios.s2, setupOrder),
    practiceQuestions,
    [...realChangeQuestions, ...planningQuestions],
  ]
}

// The Google Sheet columns that one question fills.
export function getColumns(question) {
  const names = question.rows
    ? question.rows.map((row) => row.name)
    : [question.name]

  return [...names, question.otherName, question.reasonName].filter(Boolean)
}

export function createInitialAnswers() {
  const answers = {}

  getSteps('A_first')
    .flat()
    .forEach((question) => {
      getColumns(question).forEach((column) => {
        answers[column] = question.type === 'multi' ? [] : ''
      })
    })

  return answers
}

export function hasNoRecentChange(answers) {
  return answers.q42_databases === NO_SUCH_CHANGE
}

// True when the answers to Q3 and Q4 cannot both be right, for example less than
// 1 year in total but 6 years or more with microservices.
export function hasMoreDistributedExperience(answers) {
  const level = (name) =>
    backgroundQuestions
      .find((question) => question.name === name)
      .options.indexOf(answers[name])
  const total = level('q03_se_experience')
  // Q4 starts with "None", so its levels are one higher than those of Q3.
  const distributed = level('q04_distributed_experience') - 1

  return total >= 0 && distributed > total
}

function shuffle(items) {
  const result = [...items]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }

  return result
}

// Shuffled once per visit, so options do not move when going back and forth.
export function createOptionOrders() {
  return Object.fromEntries(
    [...practiceQuestions, ...planningQuestions]
      .filter((question) => question.shuffle)
      .map((question) => [question.id, shuffle(question.options)]),
  )
}
