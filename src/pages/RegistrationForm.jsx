import React, { useState } from 'react';
import { User, Mail, Phone, Lock, CheckCircle, AlertTriangle } from 'lucide-react';

const InputField = ({ label, icon: Icon, type, name, value, onChange, error, placeholder }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
    <label style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-muted)' }}>{label}</label>
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: error ? 'var(--error)' : 'var(--text-muted)' }}>
        <Icon size={18} />
      </div>
      <input 
        type={type} 
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{ 
          width: '100%', 
          paddingLeft: '3rem',
          borderColor: error ? 'var(--error)' : 'var(--surface-border)'
        }}
      />
    </div>
    {error && <p style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '0.25rem' }}>{error}</p>}
  </div>
);

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email format is invalid';
    }

    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid phone number';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSuccess(true);
      // Reset after success
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ fullName: '', email: '', phone: '', password: '' });
      }, 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '4rem auto', padding: '0 1rem' }}>
      <div className="glass-panel" style={{ padding: '2.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Create Account</h2>
          <p style={{ color: 'var(--text-muted)' }}>Join our exclusive community today</p>
        </div>

        {isSuccess ? (
          <div className="animate-fade-in" style={{ textAlign: 'center', padding: '2rem 0' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <CheckCircle size={40} color="var(--success)" />
            </div>
            <h3 style={{ color: 'var(--success)', marginBottom: '1rem' }}>Registration Successful!</h3>
            <p style={{ color: 'var(--text-muted)' }}>We've sent a verification email to {formData.email}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <InputField 
              label="Full Name" 
              icon={User} 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              placeholder="Muhammad Ali"
            />
            <InputField 
              label="Email Address" 
              icon={Mail} 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              placeholder="hello@example.com"
            />
            <InputField 
              label="Phone Number" 
              icon={Phone} 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              error={errors.phone}
              placeholder="+1 (234) 567-890"
            />
            <InputField 
              label="Password" 
              icon={Lock} 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              placeholder="••••••••"
            />

            <button 
              type="submit"
              className="glass-panel"
              style={{ 
                width: '100%', 
                padding: '1rem', 
                background: 'var(--primary)', 
                color: 'white', 
                fontWeight: 600, 
                fontSize: '1rem',
                marginTop: '1rem',
                border: 'none',
                boxShadow: '0 4px 15px rgba(147, 51, 234, 0.3)'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              Sign Up
            </button>
          </form>
        )}
      </div>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        Already have an account? <span style={{ color: 'var(--primary)', fontWeight: 500, cursor: 'pointer' }}>Log In</span>
      </p>
    </div>
  );
};

export default RegistrationForm;
