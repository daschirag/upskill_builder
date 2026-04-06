import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';

const Dashboard = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile');
        setProfile(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="dashboard-grid">
      <div className="hero-card card">
        <div>
          <span className="pill-list">
            {profile?.user?.badges?.length > 0 ? (
              profile.user.badges.slice(0, 3).map((badge) => (
                <span key={badge._id} className="badge-pill">{badge.name}</span>
              ))
            ) : (
              <span className="skill-pill">No badges yet</span>
            )}
          </span>
          <h2>Hi, {profile?.user?.username}</h2>
          <p>{profile?.user?.bio || 'Your skill-driven journey starts here. Track progress, crush assessments, and display your expertise.'}</p>
        </div>
        <div className="card" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <h3>Quick stats</h3>
          <div className="stats-row">
            <div className="card">
              <h4>{profile?.user?.totalScore || 0}</h4>
              <p>Total score</p>
            </div>
            <div className="card">
              <h4>{profile?.projects?.length || 0}</h4>
              <p>Projects</p>
            </div>
            <div className="card">
              <h4>{profile?.assessments?.length || 0}</h4>
              <p>Assessments taken</p>
            </div>
          </div>
        </div>
      </div>

      <section className="card">
        <div className="section-title">
          <h2>Top skills</h2>
        </div>
        <div className="skill-group">
          {profile?.user?.skills?.length > 0 ? (
            profile.user.skills.map((skill) => (
              <span key={skill.name} className="skill-pill">
                {skill.name} • {skill.level}%
              </span>
            ))
          ) : (
            <p>No skill tags configured yet.</p>
          )}
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Recent assessments</h2>
        </div>
        {profile?.assessments?.length ? (
          <div className="card-grid">
            {profile.assessments.slice(0, 3).map((assessment) => (
              <div key={assessment._id} className="card">
                <h4>{assessment.skill}</h4>
                <p>Score: {assessment.score}%</p>
                <p>{assessment.passed ? 'Passed' : 'Needs improvement'}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>You do not have any assessment history yet.</p>
        )}
      </section>

      <section className="card">
        <div className="section-title">
          <h2>Recommended challenges</h2>
        </div>
        <div className="card-grid">
          {['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS'].map((skill) => (
            <div key={skill} className="card">
              <h4>{skill}</h4>
              <p>Test your knowledge in {skill} and earn badges.</p>
            </div>
          ))}
        </div>
      </section>

      {error && <div className="alert">{error}</div>}
    </div>
  );
};

export default Dashboard;
