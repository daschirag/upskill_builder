import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import $ from 'jquery';

const PublicProfile = () => {
  const { username } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/profile/${username}`
        );
        setData(res.data);
      } catch (err) {
        setError('Profile not found or set to private.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [username]);

  // jQuery animate skill bars
  useEffect(() => {
    if (!loading && data) {
      setTimeout(() => {
        $('.skill-bar-fill').each(function () {
          const target = $(this).data('width');
          $(this).animate({ width: target + '%' }, 1200);
        });
      }, 300);
    }
  }, [loading, data]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center
                       align-items-center vh-100">
        <div className="spinner-border text-success"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="d-flex flex-column justify-content-center
                       align-items-center vh-100 text-center">
        <i className="bi bi-person-x"
          style={{ fontSize: '3rem', color: 'var(--color-text-muted)' }}>
        </i>
        <h4 className="mt-3">{error}</h4>
        <a href="/login" className="btn btn-primary-custom mt-3">
          Go to Login
        </a>
      </div>
    );
  }

  const { user, projects } = data;

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      {/* Header Banner */}
      <div style={{
        background: 'var(--color-primary)',
        padding: '3rem 1rem 5rem',
        textAlign: 'center',
        color: '#fff'
      }}>
        <div style={{
          width: '80px', height: '80px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', margin: '0 auto 1rem',
          fontSize: '2rem', fontWeight: 700
        }}>
          {user.username[0].toUpperCase()}
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)' }}>
          {user.username}
        </h2>
        {user.bio && (
          <p style={{ opacity: 0.85, maxWidth: '500px', margin: '0.5rem auto 0' }}>
            {user.bio}
          </p>
        )}
        <div className="d-flex justify-content-center gap-3 mt-3">
          <span className="badge bg-light text-dark">
            <i className="bi bi-star-fill me-1 text-warning"></i>
            {user.totalScore} pts
          </span>
          <span className="badge bg-light text-dark">
            <i className="bi bi-clipboard-check me-1"></i>
            {user.assessmentsTaken} assessments
          </span>
          <span className="badge bg-light text-dark">
            <i className="bi bi-award me-1"></i>
            {user.badges?.length || 0} badges
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-4" style={{ maxWidth: '800px',
        marginTop: '-2rem' }}>
        <div className="row g-4">

          {/* Skills */}
          <div className="col-md-5">
            <div className="skill-card h-100">
              <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                <i className="bi bi-bar-chart-fill me-2 text-success"></i>
                Skills
              </h5>
              {user.skills?.length > 0 ? (
                user.skills.map((skill, i) => (
                  <div className="skill-bar-wrap" key={i}>
                    <div className="skill-bar-label">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        data-width={skill.level}
                        style={{ width: '0%' }}
                      ></div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-muted">No skills listed.</p>
              )}
            </div>
          </div>

          {/* Badges */}
          <div className="col-md-7">
            <div className="skill-card h-100">
              <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                <i className="bi bi-award me-2 text-success"></i>
                Badges
              </h5>
              {user.badges?.length > 0 ? (
                <div className="row g-2">
                  {user.badges.map((badge, i) => (
                    <div key={i} className="col-4">
                      <div className="badge-item earned text-center p-2">
                        <span style={{ fontSize: '1.8rem' }}>{badge.icon}</span>
                        <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                          {badge.name}
                        </div>
                        <span className="badge bg-warning text-dark"
                          style={{ fontSize: '0.65rem' }}>
                          {badge.tier}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No badges earned yet.</p>
              )}
            </div>
          </div>

          {/* Projects */}
          <div className="col-12">
            <div className="skill-card">
              <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                <i className="bi bi-folder2-open me-2 text-success"></i>
                Projects
              </h5>
              {projects?.length > 0 ? (
                <div className="row g-3">
                  {projects.map((p, i) => (
                    <div key={i} className="col-md-6">
                      <div className="border rounded p-3 h-100"
                        style={{ background: 'var(--color-surface)' }}>
                        <h6 className="fw-bold">{p.title}</h6>
                        <p className="text-muted small mb-2">
                          {p.description}
                        </p>
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          {p.techStack.map((t, j) => (
                            <span key={j} className="badge bg-light
                              text-dark border" style={{ fontSize: '0.7rem' }}>
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="d-flex gap-2">
                          {p.githubUrl && (
                            <a href={p.githubUrl} target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-outline-secondary">
                              <i className="bi bi-github me-1"></i>Code
                            </a>
                          )}
                          {p.liveUrl && (
                            <a href={p.liveUrl} target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-outline-success">
                              <i className="bi bi-box-arrow-up-right me-1"></i>
                              Live
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No projects added yet.</p>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PublicProfile;