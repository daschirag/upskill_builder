import { useEffect, useState } from 'react';
import api from '../services/api';
import Loader from '../components/Loader';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await api.get('/profile');
        setProfile(response.data.user);
        setBio(response.data.user.bio || '');
        setAvatar(response.data.user.avatar || '');
        setIsPublic(response.data.user.isPublic ?? true);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Unable to load profile');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const onSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      const response = await api.put('/profile', { bio, avatar, isPublic });
      setProfile(response.data.user);
      setMessage('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="page-shell">
      <div className="card form-card">
        <h2>Your profile settings</h2>
        <p>Refine your public profile, biography, and sharing preferences.</p>

        {message && <div className="alert success">{message}</div>}
        {error && <div className="alert">{error}</div>}

        <div className="form-field">
          <label>Username</label>
          <input value={profile?.username || ''} disabled />
        </div>
        <div className="form-field">
          <label>Email</label>
          <input value={profile?.email || ''} disabled />
        </div>
        <form onSubmit={onSave}>
          <div className="form-field">
            <label>Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Share something about your journey." />
          </div>
          <div className="form-field">
            <label>Avatar URL</label>
            <input value={avatar} onChange={(e) => setAvatar(e.target.value)} placeholder="Optional image URL" />
          </div>
          <div className="form-field">
            <label>Profile visibility</label>
            <select value={isPublic} onChange={(e) => setIsPublic(e.target.value === 'true')}>
              <option value="true">Public</option>
              <option value="false">Private</option>
            </select>
          </div>
          <button className="btn-primary" type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Profile preview</h3>
        <div className="skill-group">
          <span className="skill-pill">{profile?.username}</span>
          <span className="skill-pill">{profile?.isPublic ? 'Public' : 'Private'}</span>
        </div>
        <p>{bio || 'Start adding a profile description to share your story.'}</p>
      </div>
    </div>
  );
};

export default Profile;
