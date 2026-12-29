// Which databases each ModaVista team uses in each setup.
// Only CAT and PDT differ between Setup A and Setup B.

const CAT_TABLES = ['Product data', 'SKU', 'Pricing', 'Brand']
const CAT_DOCUMENTS = ['Rich content', 'Localized content', 'Enrichment']
const PDT_GRAPH = ['Product similarity', 'Recommendations']
const PDT_DOCUMENTS = [
  'Behaviour signals',
  'Inferred preferences',
  'Local copy of CAT product flags',
]

const database = (name, model, items) => ({ name, parts: [{ model, items }] })

export const teams = [
  {
    key: 'CIT',
    name: 'Customer Identity & Trust',
    shared: [
      database('MongoDB', 'Documents', [
        'Profiles',
        'Consents',
        'Addresses',
        'Account preferences',
      ]),
    ],
  },
  {
    key: 'CAT',
    name: 'Catalogue Intelligence',
    A: [
      database('PostgreSQL', 'Relational tables', CAT_TABLES),
      database('MongoDB', 'Documents', CAT_DOCUMENTS),
    ],
    B: [
      {
        name: 'PostgreSQL',
        parts: [
          { model: 'Relational tables', items: CAT_TABLES },
          { model: 'JSONB documents', items: CAT_DOCUMENTS },
        ],
      },
    ],
  },
  {
    key: 'COT',
    name: 'Checkout & Orders',
    shared: [
      database('Redis', 'Key-value', ['Cart sessions']),
      database('PostgreSQL', 'Relational tables', [
        'Orders',
        'Order lifecycle',
        'Payments',
        'Invoices',
      ]),
    ],
  },
  {
    key: 'SFT',
    name: 'Stock & Fulfillment',
    shared: [
      database('PostgreSQL', 'Relational tables', [
        'Inventory',
        'Stock reservations',
        'Fulfillment',
        'Shipments',
        'Returns',
      ]),
    ],
  },
  {
    key: 'PDT',
    name: 'Personalization & Discovery',
    A: [
      database('Neo4j', 'Graph', PDT_GRAPH),
      database('MongoDB', 'Documents', PDT_DOCUMENTS),
    ],
    B: [
      {
        name: 'ArangoDB',
        parts: [
          { model: 'Graph', items: PDT_GRAPH },
          { model: 'Documents', items: PDT_DOCUMENTS },
        ],
      },
    ],
  },
  {
    key: 'SET',
    name: 'Search Experience',
    shared: [
      database('Elasticsearch', 'Search index', [
        'Product search',
        'Filters',
        'Ranking',
        'Autocomplete',
      ]),
    ],
  },
]
