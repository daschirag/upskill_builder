import { useMemo, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';

const SKILLS = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS'];

const Assessment = () => {
  const [selectedSkill, setSelectedSkill] = useState('');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const takeSkill = async (skill) => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/assessments/questions/${skill}`);
      setSelectedSkill(skill);
      setQuestions(response.data.questions);
      setAnswers({});
      setCurrentStep(0);
      setResult(null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to load questions');
    } finally {
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentStep];
  const finished = currentStep >= questions.length && questions.length > 0;

  const progress = useMemo(() => {
    if (!questions.length) return 0;
    return Math.round(((currentStep + 1) / questions.length) * 100);
  }, [currentStep, questions.length]);

  const selectAnswer = (questionId, answer) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const onSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError('Please answer all questions before submitting.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await api.post('/assessments/submit', {
        skill: selectedSkill,
        answers,
        timeTaken: 0
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to submit assessment');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="dashboard-grid">
      <section className="card">
        <div className="section-title">
          <h2>Assessment center</h2>
        </div>
        <p>Choose a skill and prove your knowledge with a quick quiz.</p>

        {!selectedSkill && (
          <div className="card-grid">
            {SKILLS.map((skill) => (
              <button
                key={skill}
                className="btn-outline"
                style={{ width: '100%', textAlign: 'left' }}
                onClick={() => takeSkill(skill)}
              >
                {skill}
              </button>
            ))}
          </div>
        )}

        {selectedSkill && questions.length > 0 && !result && (
          <div style={{ marginTop: '1.5rem' }}>
            <div className="section-title">
              <h3>{selectedSkill} quiz</h3>
              <span className="skill-pill">Progress {progress}%</span>
            </div>
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)' }}>
              <h4>Question {currentStep + 1} of {questions.length}</h4>
              <p>{currentQuestion.question}</p>
              <div className="skill-group" style={{ marginTop: '1rem' }}>
                {currentQuestion.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={answers[currentQuestion.id] === option ? 'btn-primary' : 'btn-outline'}
                    onClick={() => selectAnswer(currentQuestion.id, option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                className="btn-secondary"
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
                disabled={currentStep === 0}
              >
                Previous
              </button>
              {currentStep < questions.length - 1 ? (
                <button
                  className="btn-primary"
                  type="button"
                  onClick={() => setCurrentStep((prev) => Math.min(prev + 1, questions.length - 1))}
                >
                  Next question
                </button>
              ) : (
                <button className="btn-primary" type="button" onClick={onSubmit}>
                  Submit answers
                </button>
              )}
            </div>
          </div>
        )}

        {result && (
          <div style={{ marginTop: '1.5rem' }}>
            <div className="card">
              <h3>Quiz result</h3>
              <p>{result.passed ? 'Great work!' : 'Keep learning and try again.'}</p>
              <div className="stats-row">
                <div className="card">
                  <h4>{result.score}%</h4>
                  <p>Score</p>
                </div>
                <div className="card">
                  <h4>{result.correctAnswers}</h4>
                  <p>Correct answers</p>
                </div>
                <div className="card">
                  <h4>{result.totalQuestions}</h4>
                  <p>Questions</p>
                </div>
              </div>
              {result.badge && (
                <div className="skill-pill" style={{ marginTop: '1rem' }}>
                  Badge earned: {result.badge.name} ({result.badge.tier})
                </div>
              )}
              <button className="btn-secondary" type="button" onClick={() => setSelectedSkill('')}>
                Choose another skill
              </button>
            </div>
          </div>
        )}

        {error && <div className="alert">{error}</div>}
      </section>
    </div>
  );
};

export default Assessment;
