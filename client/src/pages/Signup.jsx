import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import $ from 'jquery';

const Signup = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  // jQuery real-time validation
  useEffect(() => {
    $('#usernameInput').on('input', function () {
      const val = $(this).val();
      if (val.length < 3 || val.length > 20) {
        $(this).addClass('is-invalid').removeClass('is-valid');
        $('#usernameHelp').text('Username must be 3-20 characters');
      } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
        $('#usernameHelp').text('');
      }
    });

    $('#signupEmail').on('blur', function () {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test($(this).val())) {
        $(this).addClass('is-invalid').removeClass('is-valid');
      } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
      }
    });

    $('#signupPassword').on('input', function () {
      const len = $(this).val().length;
      const strength = len < 6 ? 'Weak' : len < 10 ? 'Medium' : 'Strong';
      const color = len < 6 ? 'danger' : len < 10 ? 'warning' : 'success';
      $('#strengthText')
        .text(`Password strength: ${strength}`)
        .removeClass('text-danger text-warning text-success')
        .addClass(`text-${color}`);
    });

    return () => {
      $('#usernameInput').off('input');
      $('#signupEmail').off('blur');
      $('#signupPassword').off('input');
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.username || !form.email || !form.password) {
      setError('Please fill in all fields');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await signup(form.username, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        {/* Logo */}
        <div className="text-center mb-4">
          <a href="/" className="skillforge-logo">
            Skill<span>Forge</span>
          </a>
          <p className="text-muted mt-2" style={{ fontSize: '0.9rem' }}>
            Create your developer profile today
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-danger py-2 mb-3" role="alert">
            <i className="bi bi-exclamation-circle me-2"></i>{error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Username */}
          <div className="mb-3">
            <label htmlFor="usernameInput" className="form-label">
              Username
            </label>
            <input
              type="text"
              className="form-control"
              id="usernameInput"
              name="username"
              placeholder="e.g. adhavan_dev"
              value={form.username}
              onChange={handleChange}
              required
            />
            <small id="usernameHelp" className="text-danger"></small>
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="signupEmail" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              id="signupEmail"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
            <div className="invalid-feedback">
              Please enter a valid email.
            </div>
          </div>

          {/* Password */}
          <div className="mb-2">
            <label htmlFor="signupPassword" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="signupPassword"
              name="password"
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
            <small id="strengthText" className="text-muted"></small>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary-custom w-100 mt-3"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"
                  role="status"></span>
                Creating account...
              </>
            ) : (
              <>
                <i className="bi bi-person-plus me-2"></i>
                Create Account
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center mt-3 mb-0" style={{ fontSize: '0.9rem' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;