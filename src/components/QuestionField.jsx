import { hasNoRecentChange } from '../survey/questions'

function ErrorText({ children }) {
  return children ? <p className="error-message">{children}</p> : null
}

function Fieldset({ number, question, hint, hasError, children }) {
  return (
    <fieldset className={`question ${hasError ? 'has-error' : ''}`}>
      <legend>
        Q{number}. {question.label}
        {question.optional ? (
          <span className="optional-label">(optional)</span>
        ) : (
          <span className="required"> *</span>
        )}
      </legend>
      {hint && <p className="question-helper">{hint}</p>}
      {children}
    </fieldset>
  )
}

function OtherInput({ name, label, optional, value, error, onChange }) {
  return (
    <div className="follow-up">
      <label className="question-label" htmlFor={name}>
        {label}
        {optional ? (
          <span className="optional-label">(optional)</span>
        ) : (
          <span className="required"> *</span>
        )}
      </label>
      <input
        id={name}
        type="text"
        maxLength={500}
        value={value}
        onChange={(event) => onChange({ [name]: event.target.value })}
      />
      <ErrorText>{error}</ErrorText>
    </div>
  )
}

function ConsentField({ number, question, answers, errors, onChange }) {
  const error = errors[question.name]

  return (
    <Fieldset number={number} question={question} hasError={error}>
      <label className="choice">
        <input
          type="checkbox"
          checked={answers[question.name] === 'Yes'}
          onChange={(event) =>
            onChange({ [question.name]: event.target.checked ? 'Yes' : '' })
          }
        />
        <span>{question.statement}</span>
      </label>
      <ErrorText>{error}</ErrorText>
    </Fieldset>
  )
}

function SingleField({
  number,
  question,
  options,
  answers,
  errors,
  onChange,
}) {
  const { name, otherName, reasonName } = question
  const error = errors[name]

  return (
    <Fieldset
      number={number}
      question={question}
      hint={question.helper}
      hasError={error}
    >
      <div className="option-list">
        {options.map((option) => (
          <label className="choice" key={option}>
            <input
              type="radio"
              name={name}
              checked={answers[name] === option}
              onChange={() =>
                onChange({
                  [name]: option,
                  ...(otherName && option !== 'Other' && { [otherName]: '' }),
                })
              }
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <ErrorText>{error}</ErrorText>
      {otherName && answers[name] === 'Other' && (
        <OtherInput
          name={otherName}
          label="Please specify"
          value={answers[otherName]}
          error={errors[otherName]}
          onChange={onChange}
        />
      )}
      {reasonName && (
        <OtherInput
          name={reasonName}
          label="Why?"
          optional
          value={answers[reasonName]}
          onChange={onChange}
        />
      )}
    </Fieldset>
  )
}

function ScaleField({ number, question, answers, errors, onChange }) {
  const { name, options } = question
  const error = errors[name]

  return (
    <Fieldset number={number} question={question} hasError={error}>
      <div
        className={`labelled-scale ${options.length > 5 ? 'is-list' : ''}`}
      >
        {options.map((option) => (
          <label className="scale-choice" key={option.value}>
            <input
              type="radio"
              name={name}
              checked={answers[name] === option.value}
              onChange={() => onChange({ [name]: option.value })}
            />
            <strong>{option.value}</strong>
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <ErrorText>{error}</ErrorText>
    </Fieldset>
  )
}

function MultiField({ number, question, options, answers, errors, onChange }) {
  const { name, max = Infinity, exclusive = [] } = question
  const selected = answers[name]
  const error = errors[name]
  const isFull =
    selected.filter((option) => !exclusive.includes(option)).length >= max

  function toggle(option) {
    if (selected.includes(option)) {
      onChange({ [name]: selected.filter((value) => value !== option) })
    } else if (exclusive.includes(option)) {
      onChange({ [name]: [option] })
    } else {
      onChange({
        [name]: [
          ...selected.filter((value) => !exclusive.includes(value)),
          option,
        ],
      })
    }
  }

  return (
    <Fieldset
      number={number}
      question={question}
      hint={
        question.max ? `Select up to ${question.max}.` : 'Select all that apply.'
      }
      hasError={error}
    >
      <div className="option-list checkbox-grid">
        {[...options, ...exclusive].map((option) => (
          <label className="choice" key={option}>
            <input
              type="checkbox"
              checked={selected.includes(option)}
              disabled={
                isFull &&
                !selected.includes(option) &&
                !exclusive.includes(option)
              }
              onChange={() => toggle(option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <ErrorText>{error}</ErrorText>
    </Fieldset>
  )
}

function NumberField({ number, question, answers, errors, onChange }) {
  const { name } = question
  const error = errors[name]

  return (
    <div className={`question ${error ? 'has-error' : ''}`}>
      <label className="question-label" htmlFor={name}>
        Q{number}. {question.label}
        <span className="required"> *</span>
      </label>
      <p className="question-helper">
        {question.helper} Enter a number from {question.min} to {question.max}.
      </p>
      <div className="number-with-unit">
        <input
          id={name}
          type="number"
          inputMode="decimal"
          min={question.min}
          max={question.max}
          step="any"
          value={answers[name]}
          onChange={(event) => onChange({ [name]: event.target.value })}
        />
        <span>{question.unit}</span>
      </div>
      <ErrorText>{error}</ErrorText>
    </div>
  )
}

function MatrixField({ number, question, answers, errors, onChange }) {
  const { rows, columns, linkedColumn } = question
  const hasError = rows.some((row) => errors[row.name])

  function select(name, column) {
    if (!linkedColumn) {
      onChange({ [name]: column })
      return
    }

    // "No such change" applies to the whole question, not to one row.
    const nextAnswers = {}

    rows.forEach((row) => {
      if (column === linkedColumn) {
        nextAnswers[row.name] = linkedColumn
      } else if (answers[row.name] === linkedColumn) {
        nextAnswers[row.name] = ''
      }
    })
    nextAnswers[name] = column
    onChange(nextAnswers)
  }

  return (
    <Fieldset
      number={number}
      question={question}
      hint={question.helper || 'Choose one answer in each row.'}
      hasError={hasError}
    >
      <div className="matrix">
        {rows.map((row) => (
          <div
            className="matrix-row"
            key={row.name}
            role="radiogroup"
            aria-label={row.label}
          >
            <p>{row.label}</p>
            <div className="matrix-options">
              {columns.map((column) => (
                <label className="scale-choice" key={column}>
                  <input
                    type="radio"
                    name={row.name}
                    checked={answers[row.name] === column}
                    onChange={() => select(row.name, column)}
                  />
                  <span>{column}</span>
                </label>
              ))}
            </div>
            <ErrorText>{errors[row.name]}</ErrorText>
          </div>
        ))}
      </div>
    </Fieldset>
  )
}

function PlannedActualField({ number, question, answers, errors, onChange }) {
  return (
    <Fieldset
      number={number}
      question={question}
      hasError={question.rows.some((row) => errors[row.name])}
    >
      <div className="planned-actual">
        {question.rows.map((row) => {
          const isUnknown = answers[row.name] === row.unknown

          return (
            <div key={row.name}>
              <label className="question-label" htmlFor={row.name}>
                {row.label}
              </label>
              <input
                id={row.name}
                type="number"
                inputMode="decimal"
                min={question.min}
                max={question.max}
                step="any"
                disabled={isUnknown}
                value={isUnknown ? '' : answers[row.name]}
                onChange={(event) =>
                  onChange({ [row.name]: event.target.value })
                }
              />
              <label className="inline-check">
                <input
                  type="checkbox"
                  checked={isUnknown}
                  onChange={(event) =>
                    onChange({
                      [row.name]: event.target.checked ? row.unknown : '',
                    })
                  }
                />
                <span>{row.unknown}</span>
              </label>
              <ErrorText>{errors[row.name]}</ErrorText>
            </div>
          )
        })}
      </div>
    </Fieldset>
  )
}

function TextField({ number, question, answers, onChange }) {
  const { name } = question

  return (
    <div className="question">
      <label className="question-label" htmlFor={name}>
        Q{number}. {question.label}
        <span className="optional-label">(optional)</span>
      </label>
      <p className="question-helper">{question.helper}</p>
      <textarea
        id={name}
        maxLength={3000}
        value={answers[name]}
        onChange={(event) => onChange({ [name]: event.target.value })}
      />
    </div>
  )
}

const FIELDS = {
  consent: ConsentField,
  single: SingleField,
  scale: ScaleField,
  multi: MultiField,
  number: NumberField,
  matrix: MatrixField,
  plannedActual: PlannedActualField,
  text: TextField,
}

function QuestionField({ question, survey }) {
  if (question.id === 'q43' && hasNoRecentChange(survey.answers)) {
    return null
  }

  const Field = FIELDS[question.type]

  return (
    <Field
      number={survey.numbers[question.id]}
      question={question}
      options={survey.optionOrders[question.id] || question.options}
      answers={survey.answers}
      errors={survey.errors}
      onChange={survey.onChange}
    />
  )
}

export function QuestionList({ questions, survey }) {
  return (
    <div className="question-list">
      {questions.map((question) => (
        <QuestionField key={question.id} question={question} survey={survey} />
      ))}
    </div>
  )
}
