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
          Your answers are stored with a random ID and the time you took to
          complete the survey. Only combined results will be published.
        </li>
        <li>
          Answers are sent only when you press Submit. Reloading the page
          before then clears them.
        </li>
      </ul>
    </div>
  )
}

export default Introduction
