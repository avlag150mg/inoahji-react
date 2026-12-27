import React from 'react';
import { Link } from 'react-router-dom';
import StoreGrid from '../components/StoreGrid.jsx';

export default function Home() {
  return (
    <main className="homePage">
      <section className="hero hero--editorial" id="top">
        <div className="hero__background" aria-hidden="true">
          <img src="/assets/hero-campaign-full.jpg" alt="" />
        </div>
        <div className="hero__shade" aria-hidden="true" />

        <div className="hero__copy">
          <p className="eyebrow"><span /> iNOAHJI / AW26 CAMPAIGN</p>
          <h1>Define your<br /><em>silhouette.</em></h1>
          <p className="hero__tagline">Neo-Gothic Luxury / Old Money / Dark Academia</p>
          <Link className="hero__viewButton" to="/store">VIEW COLLECTION <span>⟶</span></Link>
        </div>

        <Link className="heroMannequin" to="/store" aria-label="Explore the iNOAHJI virtual mannequin">
          <div className="heroMannequin__copy">
            <p>VIRTUAL<br />MANNEQUIN</p>
            <span>Створи власний образ<br />із речей iNOAHJI</span>
          </div>
          <img src="/assets/virtual-mannequin.jpg" alt="Манекен у чорному образі iNOAHJI" />
          <span className="heroMannequin__arrow">⟶</span>
        </Link>

        <div className="hero__pagination" aria-label="Campaign slide">
          <span>01</span><i /> <span>03</span>
        </div>
      </section>

      <section className="collectionBlock" id="collection">
        <div className="sectionHead">
          <div><p className="eyebrow"><span /> NEW COLLECTION</p><h2>iNOAHJI <em>Collection</em></h2></div>
          <Link to="/store" className="allProducts">ДО КАТАЛОГУ <span>⟶</span></Link>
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
          <img src="/assets/virtual-mannequin.jpg" alt="iNOAHJI virtual mannequin wearing a black outfit" />
          <span className="mannequinIndex">01 / 03</span>
        </div>
      </section>
    </main>
  );
}
