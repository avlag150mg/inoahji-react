import React from 'react';
import { Link } from 'react-router-dom';
import StoreGrid from '../components/StoreGrid.jsx';

export default function Home() {
  return (
    <main className="homePage">
      <section className="hero" id="top">
        <div className="hero__copy">
          <p className="eyebrow"><span /> COLLECTION / AW26</p>
          <h1>Define your<br /><em>silhouette.</em></h1>
          <p className="hero__tagline">TAILORING / FORM / IDENTITY</p>
          <Link className="goldButton" to="/store">EXPLORE COLLECTION <span>⟶</span></Link>
          <Link className="hero__discover" to="/about">DISCOVER THE BRAND <span>↗</span></Link>
        </div>
        <div className="hero__visual">
          <img src="/assets/inoahji-hero.jpg" alt="iNOAHJI AW26 dark tailoring campaign" />
          <span className="hero__caption">iNOAHJI — CAMPAIGN 001</span>
        </div>
      </section>

      <section className="collectionBlock" id="collection">
        <div className="sectionHead">
          <div><p className="eyebrow"><span /> FEATURED PIECES</p><h2>iNOAHJI <em>Collection</em></h2></div>
          <Link to="/store" className="allProducts">ALL PRODUCTS <span>⟶</span></Link>
        </div>
        <StoreGrid />
      </section>

      <section className="mannequinBlock" id="campaign">
        <div className="mannequinCopy">
          <p className="eyebrow"><span /> DIGITAL SHOWROOM</p>
          <h2>Virtual<br /><em>Mannequin</em></h2>
          <p className="mannequinLead">STYLIZE. &nbsp; COMBINE. &nbsp; VISUALIZE.</p>
          <Link className="outlineGold" to="/store">TRY ON VIRTUALLY <span>⟶</span></Link>
        </div>
        <div className="mannequinVisual">
          <img src="/assets/virtual-mannequin.jpg" alt="iNOAHJI virtual mannequin wearing a black outfit" loading="lazy" decoding="async" />
          <span className="mannequinIndex">01 / 03</span>
        </div>
      </section>
    </main>
  );
}
