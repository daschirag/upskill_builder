import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import { getQuestions, submitAssessment } from '../services/api';
import $ from 'jquery';

const SKILLS = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS'];
const TIME_LIMIT = 300; // 5 minutes in seconds

const Assessment = () => {
  const [stage, setStage] = useState('select'); // select | quiz | result
  const [selectedSkill, setSelectedSkill] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Countdown timer
  useEffect(() => {
    if (stage === 'quiz') {
      startTimeRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleSubmit(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [stage]);

  // jQuery pulse animation when timer < 30s
  useEffect(() => {
    if (timeLeft < 30 && stage === 'quiz') {
      $('.timer-display').addClass('danger');
      if (timeLeft % 2 === 0) {
        $('.timer-display').animate({ opacity: 0.5 }, 300)
          .animate({ opacity: 1 }, 300);
      }
    }
  }, [timeLeft, stage]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const startQuiz = async (skill) => {
    setLoading(true);
    setSelectedSkill(skill);
    try {
      const res = await getQuestions(skill);
      setQuestions(res.data.questions);
      setAnswers({});
      setTimeLeft(TIME_LIMIT);
      setStage('quiz');
    } catch (err) {
      alert('Failed to load questions. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (questionId, option) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
    // jQuery flash feedback
    $(`#q-${questionId}`).animate({ opacity: 0.8 }, 100)
      .animate({ opacity: 1 }, 100);
  };

  const handleSubmit = async (autoSubmit = false) => {
    clearInterval(timerRef.current);
    const timeTaken = Math.floor((Date.now() - startTimeRef.current) / 1000);
    setSubmitting(true);
    try {
      const res = await submitAssessment({
        skill: selectedSkill,
        answers,
        timeTaken
      });
      setResult(res.data);
      setStage('result');
    } catch (err) {
      alert('Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setStage('select');
    setResult(null);
    setAnswers({});
    setSelectedSkill('');
  };

  // ── STAGE: SELECT SKILL ──
  if (stage === 'select') {
    return (
      <div>
        <Navbar />
        <div className="main-content">
          <div className="container" style={{ maxWidth: '700px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)' }} className="mb-2">
              <i className="bi bi-clipboard-check me-2 text-success"></i>
              Skill Assessment
            </h2>
            <p className="text-muted mb-4">
              Choose a skill to test. 5 questions · 5 minute timer · Score 70%+ to earn a badge
            </p>

            <div className="row g-3">
              {SKILLS.map((skill) => (
                <div className="col-6 col-md-4" key={skill}>
                  <button
                    className="skill-card w-100 text-start border-0"
                    onClick={() => startQuiz(skill)}
                    disabled={loading}
                    style={{ cursor: 'pointer' }}
                  >
                    <div style={{ fontSize: '2rem' }}>
                      {skill === 'JavaScript' && '⚡'}
                      {skill === 'React' && '⚛️'}
                      {skill === 'Node.js' && '🟢'}
                      {skill === 'MongoDB' && '🍃'}
                      {skill === 'CSS' && '🎨'}
                    </div>
                    <h6 className="mt-2 mb-0 fw-bold">{skill}</h6>
                    <small className="text-muted">5 Questions</small>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── STAGE: QUIZ ──
  if (stage === 'quiz') {
    const answered = Object.keys(answers).length;
    const progress = Math.round((answered / questions.length) * 100);

    return (
      <div>
        <Navbar />
        <div className="main-content">
          <div className="container" style={{ maxWidth: '700px' }}>

            {/* Header */}
            <div className="d-flex justify-content-between 
                            align-items-center mb-3">
              <h4 style={{ fontFamily: 'var(--font-display)' }}>
                {selectedSkill} Assessment
              </h4>
              <div className="text-center">
                <div className={`timer-display`}>
                  {formatTime(timeLeft)}
                </div>
                <small className="text-muted">remaining</small>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="d-flex justify-content-between mb-1">
                <small className="text-muted">
                  {answered}/{questions.length} answered
                </small>
                <small className="text-muted">{progress}%</small>
              </div>
              <div className="progress" style={{ height: '8px' }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: `${progress}%`, transition: 'width 0.3s' }}
                ></div>
              </div>
            </div>

            {/* Questions */}
            {questions.map((q, index) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="skill-card mb-3"
              >
                <p className="fw-semibold mb-3">
                  <span className="badge bg-success me-2">Q{index + 1}</span>
                  {q.question}
                </p>
                <div className="row g-2">
                  {q.options.map((option, i) => (
                    <div className="col-6" key={i}>
                      <button
                        onClick={() => handleAnswer(q.id, option)}
                        className="w-100 text-start p-2 rounded border"
                        style={{
                          background: answers[q.id] === option
                            ? 'var(--color-primary)'
                            : 'var(--color-surface)',
                          color: answers[q.id] === option ? '#fff' : 'inherit',
                          borderColor: answers[q.id] === option
                            ? 'var(--color-primary)'
                            : 'var(--color-border)',
                          transition: 'all 0.2s',
                          fontSize: '0.875rem',
                          cursor: 'pointer'
                        }}
                      >
                        <span className="me-2 fw-bold">
                          {['A', 'B', 'C', 'D'][i]}.
                        </span>
                        {option}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Submit */}
            <div className="text-center mt-4">
              <button
                className="btn btn-primary-custom px-5"
                onClick={() => handleSubmit(false)}
                disabled={submitting || answered === 0}
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <i className="bi bi-send-fill me-2"></i>
                    Submit Assessment
                  </>
                )}
              </button>
              <p className="text-muted mt-2" style={{ fontSize: '0.8rem' }}>
                {answered < questions.length
                  ? `${questions.length - answered} questions unanswered`
                  : '✅ All questions answered!'}
              </p>
            </div>

          </div>
        </div>
      </div>
    );
  }

  // ── STAGE: RESULT ──
  if (stage === 'result' && result) {
    return (
      <div>
        <Navbar />
        <div className="main-content">
          <div className="container text-center" style={{ maxWidth: '500px' }}>
            <div className="skill-card py-5">
              {/* Score Circle */}
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: result.passed
                    ? 'var(--color-primary)'
                    : '#dc3545',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  color: '#fff'
                }}
              >
                <span style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  fontWeight: 700
                }}>
                  {result.score}%
                </span>
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)' }}>
                {result.passed ? '🎉 Passed!' : '😅 Keep Practicing!'}
              </h3>

              <p className="text-muted mb-3">
                {result.correctAnswers} out of {result.totalQuestions} correct
                · {selectedSkill}
              </p>

              {/* Badge Award */}
              {result.badge && (
                <div className="alert alert-success">
                  <i className="bi bi-award-fill me-2"></i>
                  Badge Earned: <strong>{result.badge.name}</strong>{' '}
                  {result.badge.icon}
                </div>
              )}

              {/* Stats */}
              <div className="row g-2 mb-4 text-start">
                <div className="col-6">
                  <div className="p-3 rounded"
                    style={{ background: 'var(--color-surface)' }}>
                    <small className="text-muted">Score</small>
                    <div className="fw-bold">{result.score}%</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded"
                    style={{ background: 'var(--color-surface)' }}>
                    <small className="text-muted">Status</small>
                    <div className={`fw-bold ${
                      result.passed ? 'text-success' : 'text-danger'
                    }`}>
                      {result.passed ? 'PASSED' : 'FAILED'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="d-flex gap-2 justify-content-center">
                <button
                  className="btn btn-primary-custom"
                  onClick={resetQuiz}
                >
                  <i className="bi bi-arrow-repeat me-2"></i>
                  Try Another
                </button>
                <a href="/dashboard" className="btn btn-outline-secondary">
                  <i className="bi bi-speedometer2 me-2"></i>
                  Dashboard
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default Assessment;