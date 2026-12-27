import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.getElementById('nav-toggle')?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);
  const goCampaign = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') navigate('/#campaign');
    else document.getElementById('campaign')?.scrollIntoView({ behavior: 'smooth' });
  };
  const goCollection = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMenuOpen(false);
    if (location.pathname !== '/') navigate('/#collection');
    else document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <header className="siteHeader">
      <div className="siteHeader__inner">
        <Link className="siteLogo" to="/">iNOAHJI</Link>
        <nav className="siteNav" aria-label="Main navigation">
          <Link to="/about">ABOUT</Link>
          <a href="/#collection" onClick={goCollection}>COLLECTION</a>
          <a href="/#campaign" onClick={goCampaign}>CAMPAIGN</a>
        </nav>
        <div className="siteHeader__right">
          <Link to="/contact">CONTACT</Link>
          <Link to="/store">STORE <span>↗</span></Link>
        </div>
        <button id="nav-toggle" className="navToggle" type="button" aria-label="Toggle menu" aria-controls="mobile-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}><i/><i/></button>
      </div>
      <nav id="mobile-navigation" className="mobileNav" aria-label="Mobile navigation" hidden={!menuOpen}>
        <Link to="/about">ABOUT</Link><a href="/#collection" onClick={goCollection}>COLLECTION</a>
        <a href="/#campaign" onClick={goCampaign}>CAMPAIGN</a><Link to="/contact">CONTACT</Link><Link to="/store">STORE</Link>
      </nav>
    </header>
  );
}
