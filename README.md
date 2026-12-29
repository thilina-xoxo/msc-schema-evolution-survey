# MSc Schema Evolution Survey

React + Vite survey application for an MSc research study on:

**Schema Evolution and Developer Productivity in Microservices: A Practitioner Survey Comparing Polyglot and Multi-Model Persistence**

The survey investigates how schema evolution affects developer productivity, engineering effort, cognitive load, coordination overhead, tooling practices, and delivery planning in microservice-based systems. It compares two persistence strategies:

- **Polyglot Persistence**: a service that needs several data models uses a separate specialised database for each.
- **Multi-Model Persistence**: a service that needs several data models keeps them in one database that supports them all.

## Research Context

This project supports MSc research in Computer Science, specialized in Software Architecture, at the Department of Computer Science and Engineering, Faculty of Engineering, University of Moratuwa.

The survey is designed to collect practitioner perspectives on:

- schema change effort and cognitive load
- perceived complexity across experience levels
- tooling and practices that reduce schema evolution risk
- coordination, planning, estimation, and delivery impact
- comparative suitability of Polyglot and Multi-Model persistence strategies

## Application Overview

The application is a single-page multi-step survey built with React and Vite. It keeps responses in local React state and submits them to a Google Apps Script endpoint, which writes one row per participant into Google Sheets.

The survey has 45 questions in 8 steps:

1. Consent
2. Background
3. Your team's delivery
4. The ModaVista system (two setups)
5. Scenario 1: a change inside one team
6. Scenario 2: a change across two teams
7. Priorities and team practices
8. Real changes and planning

Half of the participants see Setup A (Polyglot) first and half see Setup B (Multi-Model) first. The order is chosen at random, kept across reloads, and saved in the `setup_order` column. Questions are always numbered 1 to 45 on screen, so for participants who see Setup B first the number on screen differs from the number in the column name.

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Google Apps Script
- Google Sheets

No TypeScript or external UI component libraries are used.

## Project Structure

```text
.
├── google-apps-script/
│   └── Code.gs                  saves responses to Google Sheets
├── public/diagrams/             both setups as images
├── src/
│   ├── components/              question fields, setup diagram, scenario pages
│   ├── services/submitSurvey.js
│   ├── survey/
│   │   ├── architecture.js      databases used by each team in each setup
│   │   ├── questions.js         all questions, options and column names
│   │   └── validation.js
│   ├── utils/participant.js     random ID and setup order
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run linting:

```bash
npm run lint
```

## Data Submission

[src/services/submitSurvey.js](src/services/submitSurvey.js) sends the answers to the Apps Script in [google-apps-script/Code.gs](google-apps-script/Code.gs), which adds one row to the `responses_v2` tab.

- Answers to "select all" and "select up to 3" questions are separated by ` | `.
- Rating scales are saved as numbers.
- A repeated submission with the same `participant_id` is saved once.
- The participant sees an error, and keeps their answers, if saving fails.
- Tabs from the first version of the survey are not changed.

### Updating the Apps Script

Changes to `Code.gs` in this repository do not reach Google by themselves:

1. Open the Apps Script project.
2. If the project was not created from inside the Google Sheet, open **Project Settings > Script properties** and add `SPREADSHEET_ID` with the ID from the sheet's address. Do not commit this ID: the repository is public.
3. Replace the script with the contents of `google-apps-script/Code.gs` and save.
4. Choose **Deploy > Manage deployments**, edit the current deployment, select **New version**, and deploy. This keeps the same URL.
5. Check that it runs as you and that **Who has access** is **Anyone**. Otherwise submissions fail.
6. Open the web app URL in a browser. It must show `"sheet_connected":true`.

Update the script and the website together. Each version of the website works only with the matching version of the script.

## Architecture Setups

- Setup A: Polyglot. CAT uses PostgreSQL and MongoDB; PDT uses Neo4j and MongoDB.
- Setup B: Multi-Model. CAT uses PostgreSQL with JSONB; PDT uses ArangoDB.

The other four teams are the same in both setups.

## Privacy and Participation Notes

The survey introduction informs participants that:

- participation is voluntary
- participants may stop before final submission
- anonymous answers cannot be removed after submission, and are deleted after the MSc is completed
- the researcher can be contacted by email
- no personally identifiable information should be entered
- names, emails, phone numbers, organization names, company names, LinkedIn profiles, or other direct identifiers should not be included in free-text responses

The application generates a participant ID for linking section responses without asking for personal identifiers.

## Deployment Notes

Before publishing or deploying:

- add the ethics reference to `ETHICS_NUMBER` in `src/components/Introduction.jsx`
- confirm the Google Apps Script endpoint in `submitSurvey.js`
- confirm the Apps Script deployment is active
- run `npm run build`
- test final submission end to end
- delete the test and mock rows from `responses_v2`
- verify architecture diagram links open correctly
- verify mobile layout and readability

## Maintenance Notes

When adding, removing or renaming a question column, change it in both:

- `src/survey/questions.js`
- `ANSWER_COLUMNS` in `google-apps-script/Code.gs`

Avoid changing field names after data collection begins unless the Google Sheet schema and analysis plan are updated at the same time.
