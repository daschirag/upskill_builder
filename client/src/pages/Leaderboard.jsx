import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { getLeaderboard } from '../services/api';
import { useAuth } from '../context/AuthContext';
import $ from 'jquery';

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await getLeaderboard();
        setUsers(res.data.users);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  // jQuery staggered row animation
  useEffect(() => {
    if (!loading) {
      $('.leaderboard-row').each(function (i) {
        $(this).hide().delay(i * 80).fadeIn(300);
      });
    }
  }, [loading]);

  const getRankIcon = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
  };

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="d-flex justify-content-center
                         align-items-center" style={{ height: '80vh' }}>
          <div className="spinner-border text-success"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="main-content">
        <div className="container" style={{ maxWidth: '700px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)' }} className="mb-1">
            <i className="bi bi-trophy-fill me-2 text-warning"></i>
            Leaderboard
          </h2>
          <p className="text-muted mb-4">
            Top developers ranked by total assessment score
          </p>

          {users.length > 0 ? (
            <div className="skill-card p-0 overflow-hidden">
              {users.map((u, i) => (
                <div
                  key={i}
                  className="leaderboard-row d-flex align-items-center
                             gap-3 p-3 border-bottom"
                  style={{
                    background: u.username === user?.username
                      ? '#e8f4f5'
                      : i % 2 === 0 ? '#fff' : 'var(--color-surface)'
                  }}
                >
                  {/* Rank */}
                  <div style={{
                    width: '40px', textAlign: 'center',
                    fontSize: i < 3 ? '1.5rem' : '1rem',
                    fontWeight: 700,
                    color: 'var(--color-text-muted)'
                  }}>
                    {getRankIcon(i)}
                  </div>

                  {/* Avatar */}
                  <div style={{
                    width: '40px', height: '40px',
                    borderRadius: '50%',
                    background: 'var(--color-primary)',
                    display: 'flex', alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff', fontWeight: 700,
                    flexShrink: 0
                  }}>
                    {u.username[0].toUpperCase()}
                  </div>

                  {/* Name + Badges */}
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2">
                      <span className="fw-semibold">{u.username}</span>
                      {u.username === user?.username && (
                        <span className="badge bg-success"
                          style={{ fontSize: '0.65rem' }}>
                          You
                        </span>
                      )}
                    </div>
                    <div className="d-flex gap-1 mt-1">
                      {u.badges?.slice(0, 3).map((b, j) => (
                        <span key={j} title={b.name}
                          style={{ fontSize: '0.9rem' }}>
                          {b.icon}
                        </span>
                      ))}
                      {u.badges?.length > 3 && (
                        <small className="text-muted">
                          +{u.badges.length - 3} more
                        </small>
                      )}
                    </div>
                  </div>

                  {/* Score */}
                  <div className="text-end">
                    <div className="fw-bold"
                      style={{ color: 'var(--color-primary)', fontSize: '1.1rem' }}>
                      {u.totalScore}
                    </div>
                    <small className="text-muted">
                      {u.assessmentsTaken} tests
                    </small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="skill-card text-center py-5 text-muted">
              <i className="bi bi-trophy"
                style={{ fontSize: '2.5rem' }}></i>
              <p className="mt-2">
                No rankings yet. Be the first to take an assessment!
              </p>
              <a href="/assessment"
                className="btn btn-sm btn-primary-custom">
                Start Now
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;