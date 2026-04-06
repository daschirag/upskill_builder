import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import $ from 'jquery';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    if (user) navigate('/dashboard');
  }, [user, navigate]);

  // jQuery validation on mount
  useEffect(() => {
    $('#loginForm').on('submit', function (e) {
      e.preventDefault();
    });

    // Real-time email validation
    $('#emailInput').on('blur', function () {
      const val = $(this).val();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) {
        $(this).addClass('is-invalid').removeClass('is-valid');
      } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
      }
    });

    // Real-time password validation
    $('#passwordInput').on('blur', function () {
      if ($(this).val().length < 6) {
        $(this).addClass('is-invalid').removeClass('is-valid');
      } else {
        $(this).addClass('is-valid').removeClass('is-invalid');
      }
    });

    return () => {
      $('#emailInput').off('blur');
      $('#passwordInput').off('blur');
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // jQuery animate button
    $('#loginBtn').animate({ opacity: 0.7 }, 200);

    if (!email || !password) {
      setError('Please fill in all fields');
      $('#loginBtn').animate({ opacity: 1 }, 200);
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
      $('#loginBtn').animate({ opacity: 1 }, 200);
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
            Welcome back! Login to your account
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-danger py-2 mb-3" role="alert">
            <i className="bi bi-exclamation-circle me-2"></i>{error}
          </div>
        )}

        {/* Login Form */}
        <form id="loginForm" onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div className="mb-3">
            <label htmlFor="emailInput" className="form-label">
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              id="emailInput"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="invalid-feedback">
              Please enter a valid email address.
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label htmlFor="passwordInput" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="passwordInput"
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="invalid-feedback">
              Password must be at least 6 characters.
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="loginBtn"
            className="btn btn-primary-custom w-100"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"
                  role="status"></span>
                Logging in...
              </>
            ) : (
              <>
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </>
            )}
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center mt-3 mb-0" style={{ fontSize: '0.9rem' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;