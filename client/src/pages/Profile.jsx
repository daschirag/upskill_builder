import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import {
  getProfile, updateProfile,
  createProject, deleteProject
} from '../services/api';
import $ from 'jquery';

const SKILL_OPTIONS = ['JavaScript', 'React', 'Node.js', 'MongoDB', 'CSS', 'Python'];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [successMsg, setSuccessMsg] = useState('');

  // Profile form state
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState([]);
  const [isPublic, setIsPublic] = useState(true);

  // Project form state
  const [projectForm, setProjectForm] = useState({
    title: '', description: '', techStack: '',
    githubUrl: '', liveUrl: ''
  });
  const [addingProject, setAddingProject] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getProfile();
        setProfile(res.data.user);
        setProjects(res.data.projects);
        setBio(res.data.user.bio || '');
        setSkills(res.data.user.skills || []);
        setIsPublic(res.data.user.isPublic);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // jQuery tab animation
  useEffect(() => {
    $('.tab-content-area').hide().fadeIn(300);
  }, [activeTab]);

  const handleSkillChange = (name, level) => {
    setSkills(prev => {
      const exists = prev.find(s => s.name === name);
      if (exists) {
        return prev.map(s => s.name === name ? { ...s, level: Number(level) } : s);
      }
      return [...prev, { name, level: Number(level) }];
    });
  };

  const removeSkill = (name) => {
    setSkills(prev => prev.filter(s => s.name !== name));
  };

  const addSkill = (name) => {
    if (!skills.find(s => s.name === name)) {
      setSkills(prev => [...prev, { name, level: 50 }]);
    }
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      await updateProfile({ bio, skills, isPublic });
      updateUser({ ...user, bio, skills, isPublic });
      setSuccessMsg('Profile updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3000);
      // jQuery success flash
      $('#saveBtn').animate({ opacity: 0.5 }, 200)
        .animate({ opacity: 1 }, 200);
    } catch (err) {
      alert('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();
    setAddingProject(true);
    try {
      const techArray = projectForm.techStack
        .split(',')
        .map(t => t.trim())
        .filter(Boolean);

      const res = await createProject({
        ...projectForm,
        techStack: techArray
      });
      setProjects(prev => [res.data.project, ...prev]);
      setProjectForm({
        title: '', description: '', techStack: '',
        githubUrl: '', liveUrl: ''
      });
      setSuccessMsg('Project added!');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      alert('Failed to add project');
    } finally {
      setAddingProject(false);
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteProject(id);
      setProjects(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      alert('Failed to delete project');
    }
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
        <div className="container" style={{ maxWidth: '800px' }}>

          {/* Page Header */}
          <div className="d-flex align-items-center gap-3 mb-4">
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: 'var(--color-primary)', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
              color: '#fff', fontSize: '1.5rem', fontWeight: 700
            }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)' }}
                className="mb-0">
                {user?.username}
              </h2>
              <p className="text-muted mb-0">{user?.email}</p>
            </div>
            <div className="ms-auto">
              <a
                href={`/profile/${user?.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-success"
              >
                <i className="bi bi-share me-1"></i>
                Public Profile
              </a>
            </div>
          </div>

          {/* Success Message */}
          {successMsg && (
            <div className="alert alert-success py-2 mb-3">
              <i className="bi bi-check-circle me-2"></i>{successMsg}
            </div>
          )}

          {/* Tabs */}
          <div className="d-flex gap-2 mb-4 border-bottom pb-2">
            {['profile', 'projects', 'badges'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`btn btn-sm ${
                  activeTab === tab
                    ? 'btn-primary-custom'
                    : 'btn-outline-secondary'
                }`}
              >
                {tab === 'profile' && <i className="bi bi-person me-1"></i>}
                {tab === 'projects' && <i className="bi bi-folder me-1"></i>}
                {tab === 'badges' && <i className="bi bi-award me-1"></i>}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* ── TAB: PROFILE ── */}
          {activeTab === 'profile' && (
            <div className="tab-content-area skill-card">
              <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                Edit Profile
              </h5>

              {/* Bio */}
              <div className="mb-3">
                <label className="form-label">Bio</label>
                <textarea
                  className="form-control"
                  rows={3}
                  maxLength={200}
                  placeholder="Tell recruiters about yourself..."
                  value={bio}
                  onChange={e => setBio(e.target.value)}
                />
                <small className="text-muted">{bio.length}/200</small>
              </div>

              {/* Visibility */}
              <div className="mb-4">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="publicSwitch"
                    checked={isPublic}
                    onChange={e => setIsPublic(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="publicSwitch">
                    Public Profile (visible to recruiters)
                  </label>
                </div>
              </div>

              {/* Skills */}
              <div className="mb-4">
                <label className="form-label fw-semibold">Skills</label>

                {/* Add skill buttons */}
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {SKILL_OPTIONS.filter(
                    s => !skills.find(sk => sk.name === s)
                  ).map(s => (
                    <button
                      key={s}
                      onClick={() => addSkill(s)}
                      className="btn btn-sm btn-outline-secondary"
                    >
                      <i className="bi bi-plus me-1"></i>{s}
                    </button>
                  ))}
                </div>

                {/* Skill sliders */}
                {skills.map((skill, i) => (
                  <div key={i} className="mb-3 p-3 rounded"
                    style={{ background: 'var(--color-surface)' }}>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="fw-semibold">{skill.name}</span>
                      <div className="d-flex align-items-center gap-2">
                        <span className="badge bg-success">{skill.level}%</span>
                        <button
                          onClick={() => removeSkill(skill.name)}
                          className="btn btn-sm btn-outline-danger py-0"
                        >
                          <i className="bi bi-x"></i>
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="form-range"
                      min="0" max="100" step="5"
                      value={skill.level}
                      onChange={e =>
                        handleSkillChange(skill.name, e.target.value)
                      }
                    />
                  </div>
                ))}
              </div>

              <button
                id="saveBtn"
                className="btn btn-primary-custom"
                onClick={handleSaveProfile}
                disabled={saving}
              >
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check2-circle me-2"></i>
                    Save Profile
                  </>
                )}
              </button>
            </div>
          )}

          {/* ── TAB: PROJECTS ── */}
          {activeTab === 'projects' && (
            <div className="tab-content-area">
              {/* Add Project Form */}
              <div className="skill-card mb-4">
                <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  <i className="bi bi-plus-circle me-2 text-success"></i>
                  Add New Project
                </h5>
                <form onSubmit={handleAddProject}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Project Title *</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. SkillForge Platform"
                        value={projectForm.title}
                        onChange={e => setProjectForm({
                          ...projectForm, title: e.target.value
                        })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">
                        Tech Stack (comma separated)
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="React, Node.js, MongoDB"
                        value={projectForm.techStack}
                        onChange={e => setProjectForm({
                          ...projectForm, techStack: e.target.value
                        })}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Description *</label>
                      <textarea
                        className="form-control"
                        rows={2}
                        maxLength={500}
                        placeholder="Brief description of your project..."
                        value={projectForm.description}
                        onChange={e => setProjectForm({
                          ...projectForm, description: e.target.value
                        })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">GitHub URL</label>
                      <input
                        type="url"
                        className="form-control"
                        placeholder="https://github.com/..."
                        value={projectForm.githubUrl}
                        onChange={e => setProjectForm({
                          ...projectForm, githubUrl: e.target.value
                        })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Live URL</label>
                      <input
                        type="url"
                        className="form-control"
                        placeholder="https://yourproject.com"
                        value={projectForm.liveUrl}
                        onChange={e => setProjectForm({
                          ...projectForm, liveUrl: e.target.value
                        })}
                      />
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary-custom"
                        disabled={addingProject}
                      >
                        {addingProject ? (
                          <>
                            <span className="spinner-border
                              spinner-border-sm me-2"></span>
                            Adding...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-plus-lg me-2"></i>
                            Add Project
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>

              {/* Project List */}
              {projects.length > 0 ? projects.map((p, i) => (
                <div key={i} className="skill-card mb-3">
                  <div className="d-flex justify-content-between
                                  align-items-start">
                    <div>
                      <h6 className="fw-bold mb-1">{p.title}</h6>
                      <p className="text-muted small mb-2">{p.description}</p>
                      <div className="d-flex flex-wrap gap-1 mb-2">
                        {p.techStack.map((t, j) => (
                          <span key={j} className="badge bg-light
                            text-dark border" style={{ fontSize: '0.75rem' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="d-flex gap-2">
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-secondary">
                            <i className="bi bi-github me-1"></i>GitHub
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
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDeleteProject(p._id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              )) : (
                <div className="text-center py-5 text-muted skill-card">
                  <i className="bi bi-folder-plus"
                    style={{ fontSize: '2.5rem' }}></i>
                  <p className="mt-2">No projects yet. Add your first one!</p>
                </div>
              )}
            </div>
          )}

          {/* ── TAB: BADGES ── */}
          {activeTab === 'badges' && (
            <div className="tab-content-area skill-card">
              <h5 className="mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                <i className="bi bi-award me-2 text-success"></i>
                Earned Badges
              </h5>
              {profile?.badges?.length > 0 ? (
                <div className="row g-3">
                  {profile.badges.map((badge, i) => (
                    <div key={i} className="col-6 col-md-3">
                      <div className="badge-item earned">
                        <span className="badge-icon">{badge.icon}</span>
                        <strong>{badge.name}</strong>
                        <span className="badge bg-warning text-dark">
                          {badge.tier}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-muted">
                  <i className="bi bi-award"
                    style={{ fontSize: '2.5rem' }}></i>
                  <p className="mt-2">
                    No badges yet. Take assessments to earn them!
                  </p>
                  <a href="/assessment"
                    className="btn btn-sm btn-primary-custom">
                    Start Assessment
                  </a>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Profile;