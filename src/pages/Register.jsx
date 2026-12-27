import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');

  const update = (event) => {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
    setErrors(current => ({ ...current, [event.target.name]: '' }));
    setNotice('');
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.password.length < 8) next.password = 'Use at least 8 characters.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setNotice('Your details are valid. Account creation will be enabled when the registration API is connected.');
    }
  };

  return (
    <main className="authPage">
      <header className="authHeader">
        <Link to="/" className="authLogo">iNOAHJI</Link>
        <nav className="authNav" aria-label="Main navigation">
          <Link to="/about">ABOUT</Link><Link to="/#collection">COLLECTION</Link><Link to="/#campaign">CAMPAIGN</Link><Link to="/contact">CONTACT</Link>
        </nav>
        <Link to="/login" className="authSignIn">SIGN IN</Link>
      </header>

      <section className="authLayout">
        <div className="authVisual" aria-label="Monochrome classical sculpture editorial image">
          <div className="authVisualLabel">iNOAHJI<br/>REGISTRATION<br/>MMXXVI</div>
          <div className="authVisualCaption">THE HOUSE OF iNOAHJI</div>
        </div>

        <div className="authFormSide">
          <div className="authFormWrap">
            <div className="authEyebrow"><span /> CREATE ACCOUNT</div>
            <h1><em>Register at</em><br/>iNOAHJI</h1>
            <p className="authIntro">JOIN THE HOUSE. ACCESS COLLECTIONS,<br className="desktopBreak"/> EXCLUSIVE RELEASES, AND PERSONALIZED EXPERIENCE.</p>

            <form className="registerForm" onSubmit={submit} noValidate>
              <label className={`authField ${errors.fullName ? 'hasError' : ''}`}>
                <span className="fieldIcon">♙</span>
                <input name="fullName" autoComplete="name" placeholder="Full Name" required value={form.fullName} onChange={update} aria-label="Full Name" />
              </label>
              {errors.fullName && <small className="fieldError">{errors.fullName}</small>}
              <label className={`authField ${errors.email ? 'hasError' : ''}`}>
                <span className="fieldIcon">✉</span>
                <input name="email" type="email" autoComplete="email" placeholder="Email" required value={form.email} onChange={update} aria-label="Email" />
              </label>
              {errors.email && <small className="fieldError">{errors.email}</small>}
              <label className={`authField ${errors.password ? 'hasError' : ''}`}>
                <span className="fieldIcon">♙</span>
                <input name="password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Password" required value={form.password} onChange={update} aria-label="Password" />
                <button type="button" className="passwordToggle" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'HIDE' : 'SHOW'}</button>
              </label>
              {errors.password && <small className="fieldError">{errors.password}</small>}
              <label className={`authField ${errors.confirmPassword ? 'hasError' : ''}`}>
                <span className="fieldIcon">♙</span>
                <input name="confirmPassword" type={showConfirm ? 'text' : 'password'} autoComplete="new-password" placeholder="Confirm Password" required value={form.confirmPassword} onChange={update} aria-label="Confirm Password" />
                <button type="button" className="passwordToggle" onClick={() => setShowConfirm(v => !v)}>{showConfirm ? 'HIDE' : 'SHOW'}</button>
              </label>
              {errors.confirmPassword && <small className="fieldError">{errors.confirmPassword}</small>}
              <button className="createAccountButton" type="submit">CREATE ACCOUNT <span aria-hidden="true">⟶</span></button>
              {notice && <p className="authNotice" role="status">{notice}</p>}
            </form>

            <div className="authDivider"><span /> OR REGISTER WITH <span /></div>
            <div className="socialRegister">
              <button type="button" onClick={() => setNotice('Google sign-up will be available after OAuth is configured.')}>G <small>GOOGLE</small></button>
              <button type="button" onClick={() => setNotice('Apple sign-up will be available after OAuth is configured.')}>● <small>APPLE</small></button>
            </div>
            <p className="authBottomText">Already have an account? <Link to="/login">Sign in</Link></p>
          </div>
        </div>
      </section>
    </main>
  );
}
