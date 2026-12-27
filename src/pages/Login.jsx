import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');
  const submit = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 1) {
      setNotice('Enter a valid email and password.');
      return;
    }
    setNotice('Your details are ready. Sign-in will work after the authentication API is connected.');
  };
  return (
    <main className="authPage">
      <header className="authHeader">
        <Link to="/" className="authLogo">iNOAHJI</Link>
        <nav className="authNav"><Link to="/about">ABOUT</Link><Link to="/#collection">COLLECTION</Link><Link to="/#campaign">CAMPAIGN</Link><Link to="/contact">CONTACT</Link></nav>
        <Link to="/register" className="authSignIn">REGISTER</Link>
      </header>
      <section className="authLayout">
        <div className="authVisual"><div className="authVisualLabel">iNOAHJI<br/>MEMBERSHIP<br/>MMXXVI</div><div className="authVisualCaption">THE HOUSE OF iNOAHJI</div></div>
        <div className="authFormSide"><div className="authFormWrap authLoginWrap">
          <div className="authEyebrow"><span /> MEMBER ACCESS</div>
          <h1><em>Welcome back</em><br/>iNOAHJI</h1>
          <p className="authIntro">ENTER THE HOUSE. CONTINUE YOUR EXPERIENCE.</p>
          <form className="registerForm" onSubmit={submit}>
            <label className="authField"><span className="fieldIcon">✉</span><input type="email" autoComplete="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /></label>
            <label className="authField"><span className="fieldIcon">♙</span><input type="password" autoComplete="current-password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} /></label>
            <button className="createAccountButton" type="submit">SIGN IN <span>⟶</span></button>
            {notice && <p className="authNotice" role="status">{notice}</p>}
          </form>
          <p className="authBottomText">New to iNOAHJI? <Link to="/register">Create account</Link></p>
        </div></div>
      </section>
    </main>
  );
}
