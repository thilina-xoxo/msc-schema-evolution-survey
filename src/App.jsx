import { useState } from 'react'
import ArchitectureOverview from './components/ArchitectureOverview'
import Introduction from './components/Introduction'
import { QuestionList } from './components/QuestionField'
import ScenarioStep from './components/ScenarioStep'
import { submitSurvey } from './services/submitSurvey'
import {
  architectureQuestions,
  backgroundQuestions,
  consentQuestions,
  createInitialAnswers,
  createOptionOrders,
  deliveryQuestions,
  getSetupSequence,
  getSteps,
  hasNoRecentChange,
  planningQuestions,
  practiceQuestions,
  realChangeQuestions,
  scenarios,
} from './survey/questions'
import { validateStep } from './survey/validation'
import { clearParticipant, getParticipant } from './utils/participant'
import './App.css'

function createSession() {
  const { participantId, setupOrder } = getParticipant()
  const steps = getSteps(setupOrder)

  return {
    participantId,
    setupOrder,
    setupSequence: getSetupSequence(setupOrder),
    steps,
    // Numbers follow the order on screen: 1 to 45 for every participant.
    numbers: Object.fromEntries(
      steps.flat().map((question, index) => [question.id, index + 1]),
    ),
    optionOrders: createOptionOrders(),
    startedAt: Date.now(),
  }
}

function scrollToTop() {
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
}

function scrollToFirstError() {
  window.requestAnimationFrame(() => {
    document
      .querySelector('.error-message')
      ?.closest('.matrix-row, .question')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
}

function App() {
  const [session] = useState(createSession)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(createInitialAnswers)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const { steps, setupSequence } = session
  const isLastStep = step === steps.length - 1

  function handleChange(changes) {
    setAnswers((current) => ({ ...current, ...changes }))
    setErrors((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([name]) => !(name in changes)),
      ),
    )
  }

  function goToStep(nextStep) {
    setErrors({})
    setSubmissionError('')
    setStep(nextStep)
    scrollToTop()
  }

  async function handleSubmit() {
    try {
      setIsSubmitting(true)
      setSubmissionError('')
      await submitSurvey({
        participantId: session.participantId,
        setupOrder: session.setupOrder,
        durationSeconds: Math.round((Date.now() - session.startedAt) / 1000),
        answers: hasNoRecentChange(answers)
          ? { ...answers, q43_planned_days: '', q43_actual_days: '' }
          : answers,
      })
      clearParticipant()
      setSubmitted(true)
      scrollToTop()
    } catch {
      setSubmissionError(
        'Sorry, your answers could not be saved. They are still here, so please check your connection and press Submit again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function handleNext() {
    const nextErrors = validateStep(steps[step], answers)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      scrollToFirstError()
    } else if (isLastStep) {
      handleSubmit()
    } else {
      goToStep(step + 1)
    }
  }

  const survey = {
    answers,
    errors,
    numbers: session.numbers,
    optionOrders: session.optionOrders,
    onChange: handleChange,
  }

  function renderStep() {
    switch (step) {
      case 0:
        return (
          <>
            <Introduction />
            <hr className="section-divider" />
            <h2>Section 1: Consent and background</h2>
            <QuestionList questions={consentQuestions} survey={survey} />
          </>
        )
      case 1:
        return (
          <>
            <h2>Section 1: Your background</h2>
            <QuestionList questions={backgroundQuestions} survey={survey} />
          </>
        )
      case 2:
        return (
          <>
            <h2>Section 2: Your team’s delivery</h2>
            <p className="section-intro">
              For the first four questions, think of the main service or product
              your team works on now. Your best estimate is fine.
            </p>
            <QuestionList questions={deliveryQuestions} survey={survey} />
          </>
        )
      case 3:
        return (
          <>
            <h2>Section 3: The ModaVista system</h2>
            <p className="section-intro">
              ModaVista is a made-up online fashion shop that runs on
              microservices. It has six teams, and each team owns one service
              and its data. You will see the same system in two setups. The only
              difference is how the CAT team (product catalogue) and the PDT
              team (recommendations) store their data.
            </p>
            <ArchitectureOverview setupSequence={setupSequence} />
            <QuestionList questions={architectureQuestions} survey={survey} />
          </>
        )
      case 4:
      case 5:
        return (
          <ScenarioStep
            key={step}
            scenario={step === 4 ? scenarios.s1 : scenarios.s2}
            setupSequence={setupSequence}
            survey={survey}
          />
        )
      case 6:
        return (
          <>
            <h2>Section 6: Priorities and team practices</h2>
            <QuestionList questions={practiceQuestions} survey={survey} />
          </>
        )
      default:
        return (
          <>
            <h2>Section 7: Real changes and planning</h2>
            <p className="section-intro">
              First, think of the last schema change you worked on that reached
              production. If you have not worked on one, choose “No such
              change”.
            </p>
            <QuestionList questions={realChangeQuestions} survey={survey} />
            <hr className="section-divider" />
            <QuestionList questions={planningQuestions} survey={survey} />
          </>
        )
    }
  }

  if (submitted) {
    return (
      <main className="survey-shell">
        <div className="survey-card">
          <section className="success-panel">
            <h2>Thank you, your answers have been saved</h2>
            <p>I really appreciate your time. You can close this page now.</p>
          </section>
        </div>
      </main>
    )
  }

  return (
    <main className="survey-shell">
      <div className="survey-card">
        <header className="survey-header">
          <p className="eyebrow">MSc Research Survey</p>
          <h1>
            Schema Evolution and Developer Productivity in Microservices: A
            Practitioner Survey Comparing Polyglot and Multi-Model Persistence
          </h1>
          <div className="progress-wrap">
            <div className="progress-text">
              Step {step + 1} of {steps.length}
            </div>
            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill"
                style={{ width: `${((step + 1) / steps.length) * 100}%` }}
              />
            </div>
          </div>
        </header>

        <section>
          {renderStep()}

          {submissionError && (
            <p className="form-error" role="alert">
              {submissionError}
            </p>
          )}

          <div className={`button-row ${step === 0 ? 'end' : 'split'}`}>
            {step > 0 && (
              <button
                type="button"
                className="secondary-button"
                disabled={isSubmitting}
                onClick={() => goToStep(step - 1)}
              >
                Back
              </button>
            )}
            <button
              type="button"
              className="primary-button"
              disabled={isSubmitting}
              onClick={handleNext}
            >
              {isSubmitting ? 'Submitting...' : isLastStep ? 'Submit' : 'Next'}
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
