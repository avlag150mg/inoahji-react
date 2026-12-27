import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="siteFooter">
      <div className="siteFooter__main">
        <div className="siteFooter__brand"><Link to="/">iNOAHJI</Link><p>NEO-GOTHIC TAILORING HOUSE</p></div>
        <div className="siteFooter__column"><h3>EXPLORE</h3><Link to="/store">Collection</Link><Link to="/#campaign">Campaign</Link><Link to="/about">Lookbook</Link></div>
        <div className="siteFooter__column"><h3>SUPPORT</h3><Link to="/contact">Contact</Link><Link to="/contact">Shipping &amp; Returns</Link><Link to="/contact">FAQ</Link></div>
      </div>
      <div className="siteFooter__bottom"><span>© 2026 iNOAHJI. ALL RIGHTS RESERVED.</span><div><Link to="/contact">PRIVACY POLICY</Link><span>/</span><Link to="/contact">TERMS OF SERVICE</Link></div></div>
    </footer>
  );
}
