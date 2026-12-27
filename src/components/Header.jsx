import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);
  const goCampaign = (event) => {
    event.preventDefault();
    if (location.pathname !== '/') navigate('/#campaign');
    else document.getElementById('campaign')?.scrollIntoView({ behavior: 'smooth' });
  };
  const goCollection = (event) => {
    event.preventDefault();
    if (location.pathname !== '/') navigate('/#collection');
    else document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <header className="siteHeader">
      <div className="siteHeader__inner">
        <Link className="siteLogo" to="/">iNOAHJI</Link>
        <nav className="siteNav">
          <Link to="/about">ABOUT</Link>
          <a href="/#collection" onClick={goCollection}>COLLECTION</a>
          <a href="/#campaign" onClick={goCampaign}>CAMPAIGN</a>
        </nav>
        <div className="siteHeader__right">
          <Link to="/contact">CONTACT</Link>
          <Link to="/store">STORE <span>↗</span></Link>
            <Link to="/mannequin">MANNEQUIN</Link>
            <Link to="/register">REGISTER</Link>
            <Link to="/mannequin">VIRTUAL MANNEQUIN</Link>
        </div>
        <button className="navToggle" type="button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><i/><i/></button>
      </div>
      {menuOpen && <nav className="mobileNav">
        <Link to="/about">ABOUT</Link><a href="/#collection" onClick={goCollection}>COLLECTION</a>
        <a href="/#campaign" onClick={goCampaign}>CAMPAIGN</a><Link to="/contact">CONTACT</Link><Link to="/store">STORE</Link><Link to="/mannequin">MANNEQUIN</Link>
      </nav>}
    </header>
  );
}
