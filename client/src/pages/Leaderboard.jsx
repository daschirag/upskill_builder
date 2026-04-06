import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await api.get('/assessments/leaderboard');
        setLeaders(response.data.users);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Unable to load leaderboard');
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="page-shell">
      <div className="section-title">
        <h2>Leaderboard</h2>
        <p>See who is topping the score charts and get motivated.</p>
      </div>

      <div className="card-grid">
        {leaders.map((user, index) => (
          <div key={user._id} className="card">
            <h3>#{index + 1} {user.username}</h3>
            <p>Total score: {user.totalScore}</p>
            <p>Assessments: {user.assessmentsTaken}</p>
            <div className="skill-group">
              {user.badges?.slice(0, 3).map((badge) => (
                <span key={badge._id} className="badge-pill">{badge.name}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {error && <div className="alert">{error}</div>}
    </div>
  );
};

export default Leaderboard;
