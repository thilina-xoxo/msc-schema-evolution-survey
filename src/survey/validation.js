import { hasMoreDistributedExperience, hasNoRecentChange } from './questions'

function validateNumber(value, { min, max }) {
  const number = Number(value)

  if (!Number.isFinite(number) || number < min || number > max) {
    return `Please enter a number from ${min} to ${max}.`
  }

  return ''
}

function validateQuestion(question, answers) {
  const errors = {}

  if (question.type === 'consent') {
    if (answers[question.name] !== 'Yes') {
      errors[question.name] =
        'Please tick the box to take part. This survey is only for people who meet these conditions.'
    }
  } else if (question.type === 'matrix') {
    question.rows.forEach((row) => {
      if (!answers[row.name]) {
        errors[row.name] = 'Please choose one answer in this row.'
      }
    })
  } else if (question.type === 'plannedActual') {
    if (!hasNoRecentChange(answers)) {
      question.rows.forEach((row) => {
        const value = answers[row.name]
        const message =
          value && value !== row.unknown ? validateNumber(value, question) : ''

        if (message) {
          errors[row.name] = message
        }
      })
    }
  } else if (question.type === 'number') {
    const message = answers[question.name]
      ? validateNumber(answers[question.name], question)
      : 'Please enter your best estimate.'

    if (message) {
      errors[question.name] = message
    }
  } else if (question.type === 'multi') {
    if (answers[question.name].length === 0) {
      errors[question.name] = 'Please select at least one option.'
    }
  } else if (!question.optional && !answers[question.name]) {
    errors[question.name] = 'Please choose one answer.'
  }

  if (
    question.name === 'q04_distributed_experience' &&
    hasMoreDistributedExperience(answers)
  ) {
    errors[question.name] =
      'This is more than the total experience you chose in the question above. Please check both answers.'
  }

  if (
    question.otherName &&
    answers[question.name] === 'Other' &&
    !answers[question.otherName].trim()
  ) {
    errors[question.otherName] = 'Please type your answer.'
  }

  return errors
}

export function validateStep(questions, answers) {
  return Object.assign(
    {},
    ...questions.map((question) => validateQuestion(question, answers)),
  )
}
