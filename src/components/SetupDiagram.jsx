import { teams } from '../survey/architecture'

function SetupDiagram({ setup, onlyTeams }) {
  const visibleTeams = onlyTeams
    ? teams.filter((team) => onlyTeams.includes(team.key))
    : teams

  return (
    <div className="setup-diagram">
      <div className="setup-teams">
        {visibleTeams.map((team) => (
          <section
            className={`setup-team team-${team.key.toLowerCase()}`}
            key={team.key}
          >
            <h4>{team.key} team</h4>
            <p className="setup-team-name">{team.name}</p>
            {!onlyTeams && (
              <p className="setup-team-note">
                {team.shared ? 'Same in both setups' : 'Used in the scenarios'}
              </p>
            )}
            <div className="setup-databases">
              {(team.shared || team[setup]).map((item) => (
                <div className="setup-database" key={item.name}>
                  <h5>{item.name}</h5>
                  <div className="setup-parts">
                    {item.parts.map((part) => (
                      <div key={part.model}>
                        <p className="setup-model">{part.model}</p>
                        <ul>
                          {part.items.map((entry) => (
                            <li key={entry}>{entry}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!onlyTeams && (
        <p className="setup-bus">
          <strong>Versioned APIs and Kafka events</strong> are the only way
          teams exchange data. No team can access another team’s database.
        </p>
      )}
    </div>
  )
}

export default SetupDiagram
