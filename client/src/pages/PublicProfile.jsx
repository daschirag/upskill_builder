import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';

const PublicProfile = () => {
  const { username } = useParams();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get(`/profile/${username}`);
        setProfile(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Profile not found');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="page-shell page-center">
        <div className="card form-card">
          <h2>{error}</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-grid">
      <section className="card">
        <div className="section-title">
          <div>
            <h2>{profile?.user.username}</h2>
            <p>{profile?.user.bio || 'This user has not shared a bio yet.'}</p>
          </div>
          <span className="badge-pill">Public profile</span>
        </div>

        <div className="stats-row">
          <div className="card">
            <h4>{profile?.projects?.length || 0}</h4>
            <p>Shared projects</p>
          </div>
          <div className="card">
            <h4>{profile?.assessments?.length || 0}</h4>
            <p>Recent assessments</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h3>Recent assessments</h3>
        {profile?.assessments?.length ? (
          <div className="card-grid">
            {profile.assessments.slice(0, 4).map((assessment) => (
              <div key={assessment._id} className="card">
                <h4>{assessment.skill}</h4>
                <p>Score: {assessment.score}%</p>
                <p>{assessment.passed ? 'Passed' : 'Not passed'}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No public assessments available.</p>
        )}
      </section>

      <section className="card">
        <h3>Top projects</h3>
        {profile?.projects?.length ? (
          <div className="card-grid">
            {profile.projects.slice(0, 3).map((project) => (
              <div key={project._id} className="card">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No projects published yet.</p>
        )}
      </section>
    </div>
  );
};

export default PublicProfile;
