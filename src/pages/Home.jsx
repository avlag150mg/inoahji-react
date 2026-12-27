import React from 'react';
import { Link } from 'react-router-dom';
import StoreGrid from '../components/StoreGrid.jsx';

export default function Home() {
  return (
    <main className="homePage homePage--provocative">
      <section className="hero hero--provocative" id="top" aria-label="iNOAHJI campaign">
        <img className="hero__backdrop" src="/assets/campaign-no-royalty.jpg" alt="iNOAHJI provocative gothic couture campaign" />
        <div className="hero__shade" />
        <div className="hero__campaignMark" aria-hidden="true">NO<br />ROYALTY</div>
        <div className="hero__copy hero__copy--provocative">
          <p className="eyebrow"><span /> CAMPAIGN 001 — SACRED REBELLION</p>
          <h1>WE WERE<br />NEVER MADE<br /><em>TO FIT IN.</em></h1>
          <p className="hero__tagline">NEO-GOTHIC COUTURE / BEAUTIFUL CHAOS / NO ROYALTY</p>
          <Link className="heroAction" to="/store">ENTER THE COLLECTION <span>↗</span></Link>
          <p className="hero__subline">LUXURY WITHOUT PERMISSION.</p>
        </div>
        <Link className="mannequinCard" to="/store" id="campaign" aria-label="Explore the virtual mannequin">
          <div className="mannequinCard__copy">
            <span className="mannequinCard__eyebrow">DIGITAL ATELIER / 001</span>
            <h2>VIRTUAL<br /><em>MANNEQUIN</em></h2>
            <p>Створи власний образ<br />із речей iNOAHJI.</p>
            <span className="mannequinCard__cta">BUILD YOUR LOOK <b>↗</b></span>
          </div>
          <img src="/assets/virtual-mannequin.jpg" alt="Манекен у чорному образі iNOAHJI" />
        </Link>
        <div className="hero__footerline">
          <span>01 <i /> 03</span>
          <span className="hero__footerMotto">FASHION AS AN ACT OF REBELLION</span>
          <span className="hero__cross" aria-hidden="true">✕</span>
        </div>
        <span className="hero__vertical" aria-hidden="true">iNOAHJI — AW / 26</span>
      </section>

      <section className="collectionBlock collectionBlock--provocative" id="collection">
        <div className="sectionHead">
          <div>
            <p className="eyebrow"><span /> THE UNRULY COLLECTION / 001</p>
            <h2>iNOAHJI <em>Does Not Apologize.</em></h2>
          </div>
          <Link to="/store" className="allProducts">ENTER THE ARCHIVE <span>⟶</span></Link>
        </div>
        <StoreGrid />
      </section>

      <section className="manifestoStrip" aria-label="iNOAHJI manifesto">
        <span>SACRED REBELLION</span><i>✳</i><span>BEAUTIFUL CHAOS</span><i>✳</i><span>NO ROYALTY</span><i>✳</i><span>NO PERMISSION</span>
      </section>
    </main>
  );
}
