// Fill this in when the University Ethics Review Committee has issued it. The
// line is hidden while it is empty.
const ETHICS_NUMBER = ''

const RESEARCHER = {
  name: 'R.T.M. Rajapaksha',
  email: 'thilinar.25@cse.mrt.ac.lk',
}

function Introduction() {
  return (
    <div className="survey-introduction">
      <p>
        This survey is part of MSc research at the University of Moratuwa on
        how the way microservices store data affects the work of changing a
        database schema.
      </p>
      <p>
        It has 45 questions and takes about 15 minutes. There are no right or
        wrong estimates: please answer from your own experience.
      </p>
      <h3>Your privacy</h3>
      <ul>
        <li>Taking part is voluntary. You can stop at any time before submitting.</li>
        <li>
          No name or email is collected. Please do not enter names, contact
          details or company names in the text boxes.
        </li>
        <li>
          Your answers are stored with a random ID, the time you submitted and
          the time you took. Only the researcher can open them. Only combined
          results and anonymous quotations will be published.
        </li>
        <li>
          Answers are sent only when you press Submit. Reloading the page
          before then clears them.
        </li>
        <li>
          Because the answers are anonymous, they cannot be found and removed
          after you submit.
        </li>
        <li>The answers will be deleted after the MSc is completed.</li>
      </ul>
      <h3>Contact</h3>
      <p>
        {RESEARCHER.name}, Department of Computer Science and Engineering,
        University of Moratuwa:{' '}
        <a href={`mailto:${RESEARCHER.email}`}>{RESEARCHER.email}</a>
      </p>
      {ETHICS_NUMBER && <p>Ethics reference: {ETHICS_NUMBER}</p>}
    </div>
  )
}

export default Introduction
