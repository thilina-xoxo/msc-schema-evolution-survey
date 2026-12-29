import { QuestionList } from './QuestionField'
import SetupDiagram from './SetupDiagram'

function ScenarioStep({ scenario, setupSequence, survey }) {
  return (
    <>
      <h2>{scenario.title}</h2>
      <div className="info-box">
        <p>
          <strong>The request:</strong> {scenario.request}
        </p>
      </div>

      <div className="scenario-list">
        {setupSequence.map((key) => {
          const setup = scenario.setups[key]

          return (
            <article className="scenario-card" key={key}>
              <h3>{setup.title}</h3>
              <SetupDiagram setup={key} onlyTeams={scenario.teams} />
              <p className="tasks-intro">{scenario.tasksIntro}</p>
              <ol className="task-list">
                {setup.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ol>
              <QuestionList questions={setup.questions} survey={survey} />
            </article>
          )
        })}

        <article className="scenario-card">
          <h3>{scenario.closingTitle}</h3>
          <QuestionList questions={scenario.closingQuestions} survey={survey} />
        </article>
      </div>
    </>
  )
}

export default ScenarioStep
