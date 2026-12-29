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
        I am running this survey for my MSc research at the University of
        Moratuwa. It looks at how the way microservices store their data affects
        the work of changing a database schema.
      </p>
      <p>
        There are 45 questions, and it takes about 15 minutes. There are no
        right or wrong estimates, so please answer from your own experience.
      </p>
      <h3>Your privacy</h3>
      <ul>
        <li>
          Taking part is voluntary, and you can stop at any time before you
          submit.
        </li>
        <li>
          I do not collect your name or email. Please leave names, contact
          details and company names out of the text boxes.
        </li>
        <li>
          Your answers are saved with a random ID, the time you submitted and
          how long you took. Only I can open them, and I will publish only
          combined results and anonymous quotes.
        </li>
        <li>
          Nothing is sent until you press Submit. If you reload the page before
          that, your answers will be lost.
        </li>
        <li>
          Your answers are anonymous, so I cannot find or remove them after you
          submit.
        </li>
        <li>I will delete the answers after I finish my MSc.</li>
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
