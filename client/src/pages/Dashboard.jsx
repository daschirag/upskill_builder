import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getProfile } from '../services/api';
import $ from 'jquery';

const SKILL_COLORS = {
  JavaScript: '#f7df1e',
  React: '#61dafb',
  'Node.js': '#3c873a',
  MongoDB: '#4db33d',
  CSS: '#264de4'
};

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProfile();
        setProfile(res.data.user);
        setAssessments(res.data.assessments);
        setProjects(res.data.projects);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // jQuery animate skill bars on load
  useEffect(() => {
    if (!loading && profile) {
      setTimeout(() => {
        $('.skill-bar-fill').each(function () {
          const target = $(this).data('width');
          $(this).animate({ width: target + '%' }, 1200);
        });
      }, 300);
    }
  }, [loading, profile]);

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="d-flex justify-content-center 
                         align-items-center" style={{ height: '80vh' }}>
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="main-content">
        <div className="container-fluid">

          {/* Welcome Header */}
          <div className="mb-4">
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
              Welcome back, {user?.username} 👋
            </h1>
            <p className="text-muted">
              Here's your skill progress and portfolio overview
            </p>
          </div>

          {/* KPI Cards Row */}
          <div className="row g-3 mb-4">
            <div className="col-6 col-md-3">
              <div className="skill-card text-center">
                <div style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>
                  <i className="bi bi-star-fill"></i>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  {user?.totalScore || 0}
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                  Total Score
                </p>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="skill-card text-center">
                <div style={{ fontSize: '2rem', color: '#437a22' }}>
                  <i className="bi bi-clipboard-check-fill"></i>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  {user?.assessmentsTaken || 0}
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                  Assessments
                </p>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="skill-card text-center">
                <div style={{ fontSize: '2rem', color: '#da7101' }}>
                  <i className="bi bi-folder-fill"></i>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  {projects.length}
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                  Projects
                </p>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="skill-card text-center">
                <div style={{ fontSize: '2rem', color: '#d19900' }}>
                  <i className="bi bi-award-fill"></i>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  {profile?.badges?.length || 0}
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem' }}>
                  Badges
                </p>
              </div>
            </div>
          </div>

          {/* Main Grid */}
          <div className="row g-4">

            {/* Skill Bars */}
            <div className="col-md-6">
              <div className="skill-card h-100">
                <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  <i className="bi bi-bar-chart-fill me-2 text-success"></i>
                  Skill Levels
                </h5>
                {profile?.skills && profile.skills.length > 0 ? (
                  profile.skills.map((skill, i) => (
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
                  <div className="text-center py-4 text-muted">
                    <i className="bi bi-bar-chart" style={{ fontSize: '2rem' }}></i>
                    <p className="mt-2">No skills added yet.</p>
                    <a href="/profile" className="btn btn-sm btn-primary-custom">
                      Add Skills
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Recent Assessments */}
            <div className="col-md-6">
              <div className="skill-card h-100">
                <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  <i className="bi bi-clock-history me-2 text-success"></i>
                  Recent Assessments
                </h5>
                {assessments.length > 0 ? (
                  assessments.slice(0, 5).map((a, i) => (
                    <div key={i} className="d-flex justify-content-between 
                                            align-items-center py-2 border-bottom">
                      <div>
                        <span className="fw-semibold">{a.skill}</span>
                        <br />
                        <small className="text-muted">
                          {new Date(a.createdAt).toLocaleDateString()}
                        </small>
                      </div>
                      <div className="text-end">
                        <span className={`badge ${
                          a.passed ? 'bg-success' : 'bg-danger'
                        }`}>
                          {a.score}%
                        </span>
                        <br />
                        <small className="text-muted">
                          {a.correctAnswers}/{a.totalQuestions} correct
                        </small>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4 text-muted">
                    <i className="bi bi-clipboard" style={{ fontSize: '2rem' }}></i>
                    <p className="mt-2">No assessments taken yet.</p>
                    <a href="/assessment" className="btn btn-sm btn-primary-custom">
                      Take Assessment
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Projects */}
            <div className="col-12">
              <div className="skill-card">
                <div className="d-flex justify-content-between 
                                align-items-center mb-3">
                  <h5 className="mb-0" style={{ fontFamily: 'var(--font-display)' }}>
                    <i className="bi bi-folder2-open me-2 text-success"></i>
                    My Projects
                  </h5>
                  <a href="/profile" className="btn btn-sm btn-primary-custom">
                    <i className="bi bi-plus me-1"></i>Add Project
                  </a>
                </div>

                {projects.length > 0 ? (
                  <div className="row g-3">
                    {projects.map((p, i) => (
                      <div className="col-md-4" key={i}>
                        <div className="border rounded p-3 h-100"
                          style={{ background: 'var(--color-surface)' }}>
                          <h6 className="fw-bold">{p.title}</h6>
                          <p className="text-muted small mb-2">
                            {p.description.substring(0, 80)}...
                          </p>
                          <div className="d-flex flex-wrap gap-1 mb-2">
                            {p.techStack.map((t, j) => (
                              <span key={j} className="badge"
                                style={{
                                  background: SKILL_COLORS[t] || '#e9e9e9',
                                  color: '#222',
                                  fontSize: '0.7rem'
                                }}>
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="d-flex gap-2">
                            {p.githubUrl && (
                              <a href={p.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-outline-secondary">
                                <i className="bi bi-github me-1"></i>Code
                              </a>
                            )}
                            {p.liveUrl && (
                              <a href={p.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-outline-success">
                                <i className="bi bi-box-arrow-up-right me-1"></i>Live
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted">
                    <i className="bi bi-folder-plus" style={{ fontSize: '2rem' }}></i>
                    <p className="mt-2">No projects yet. Add your first project!</p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;