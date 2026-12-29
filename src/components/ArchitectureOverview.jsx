const SETUPS = {
  A: {
    title: 'Setup A: Polyglot',
    text: 'CAT and PDT each use two different databases.',
    image: 'diagrams/setup-a-polyglot.png',
    alt: 'Setup A. CIT: MongoDB. CAT: PostgreSQL and MongoDB. COT: Redis and PostgreSQL. SFT: PostgreSQL. PDT: Neo4j and MongoDB. SET: Elasticsearch. Teams exchange data only through versioned APIs and Kafka events.',
  },
  B: {
    title: 'Setup B: Multi-Model',
    text: 'CAT and PDT each use one database that holds two kinds of data.',
    image: 'diagrams/setup-b-multi-model.png',
    alt: 'Setup B. CIT: MongoDB. CAT: one PostgreSQL database with relational tables and JSONB documents. COT: Redis and PostgreSQL. SFT: PostgreSQL. PDT: one ArangoDB database with a graph and documents. SET: Elasticsearch. Teams exchange data only through versioned APIs and Kafka events.',
  },
}

function ArchitectureOverview({ setupSequence }) {
  return (
    <div className="scenario-list">
      <div className="info-box">
        <h4>Please assume the following in every scenario</h4>
        <ul className="reading-list">
          <li>
            No team can access another team’s database. Teams share data only
            through versioned APIs and Kafka events.
          </li>
          <li>
            There are about 5 million products, and the shop must stay online
            during the change.
          </li>
          <li>
            Automated build, test and deployment pipelines already exist.
          </li>
          <li>
            You know the databases shown well enough to work with them.
          </li>
          <li>
            You work the way you normally do, including any AI tools you
            usually use.
          </li>
          <li>
            As a reference point, adding one optional field to one table, with
            tests and deployment, takes about 1 working day.
          </li>
        </ul>
      </div>

      {setupSequence.map((setup) => (
        <article className="scenario-card" key={setup}>
          <h3>{SETUPS[setup].title}</h3>
          <p className="section-intro">{SETUPS[setup].text}</p>
          <a
            className="setup-image"
            href={`${import.meta.env.BASE_URL}${SETUPS[setup].image}`}
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={`${import.meta.env.BASE_URL}${SETUPS[setup].image}`}
              alt={SETUPS[setup].alt}
            />
          </a>
          <p className="question-helper">
            Click the image to open it full size in a new tab.
          </p>
        </article>
      ))}
    </div>
  )
}

export default ArchitectureOverview
