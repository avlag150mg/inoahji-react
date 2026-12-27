import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/data.json';
import './Mannequin.css';

const categories = ['ALL', 'TOPS', 'BOTTOMS', 'JACKETS', 'SHOES', 'ACCESSORIES'];
const extraProducts = [
  { id: 'hoodie', name: 'Ritual Oversized Hoodie', price: 190, img: 'assets/hoodie.svg', category: 'TOPS' },
  { id: 'cross', name: 'Silver Cross Necklace', price: 65, img: 'assets/portrait.jpg', category: 'ACCESSORIES' },
];
const categoryFor = (id) => ({ tee: 'TOPS', trouser: 'BOTTOMS', blazer: 'JACKETS', boots: 'SHOES' }[id] || 'ACCESSORIES');
const allProducts = [
  ...(productsData.products || []).map(p => ({ ...p, category: categoryFor(p.id) })),
  ...extraProducts,
];

const money = value => `$${Number(value || 0).toFixed(0)}`;

export default function Mannequin() {
  const [category, setCategory] = useState('ALL');
  const [selected, setSelected] = useState(['tee', 'trouser', 'boots']);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('inoahji-saved-looks') || '[]'); }
    catch { return []; }
  });
  const [notice, setNotice] = useState('');
  const [turn, setTurn] = useState(0);
  const [lookName, setLookName] = useState('NO ROYALTY / LOOK 001');

  const visibleProducts = useMemo(
    () => category === 'ALL' ? allProducts : allProducts.filter(p => p.category === category),
    [category]
  );
  const outfit = allProducts.filter(p => selected.includes(p.id));
  const total = outfit.reduce((sum, p) => sum + Number(p.price), 0);

  const toggleProduct = id => {
    setSelected(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]);
    setNotice('');
  };
  const saveLook = () => {
    if (!outfit.length) { setNotice('ADD A PIECE BEFORE SAVING YOUR LOOK.'); return; }
    const next = [{ id: Date.now(), name: lookName, items: selected, total }, ...saved].slice(0, 8);
    setSaved(next);
    localStorage.setItem('inoahji-saved-looks', JSON.stringify(next));
    setNotice('LOOK SAVED TO YOUR SHOWROOM.');
  };
  const addToCart = () => {
    if (!outfit.length) { setNotice('YOUR OUTFIT IS EMPTY.'); return; }
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem('inoahji-cart') || '[]'); } catch { cart = []; }
    const next = [...cart, ...outfit.map(p => ({ id: p.id, name: p.name, price: p.price, img: p.img }))];
    localStorage.setItem('inoahji-cart', JSON.stringify(next));
    setNotice(`${outfit.length} PIECE${outfit.length === 1 ? '' : 'S'} ADDED TO YOUR LOCAL CART.`);
  };
  const loadLook = look => {
    setSelected(look.items);
    setLookName(look.name);
    setNotice('SAVED LOOK LOADED.');
  };

  return (
    <main className="fittingRoom">
      <div className="fittingRoom__topline">
        <div>
          <p className="fittingRoom__eyebrow">iNOAHJI / DIGITAL ATELIER</p>
          <h1>VIRTUAL <em>MANNEQUIN</em></h1>
          <p className="fittingRoom__sub">YOUR SILHOUETTE. <span>YOUR RULES.</span></p>
        </div>
        <div className="fittingRoom__edition">PRIVATE SHOWROOM <b>№ 001</b></div>
      </div>

      <div className="fittingRoom__workspace">
        <aside className="wardrobePanel">
          <div className="panelHeading"><span>THE WARDROBE</span><small>{visibleProducts.length} PIECES</small></div>
          <div className="wardrobeCategories">
            {categories.map(item => (
              <button key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
          <div className="wardrobeGrid">
            {visibleProducts.map(product => {
              const active = selected.includes(product.id);
              return (
                <button key={product.id} className={`wardrobeItem ${active ? 'is-selected' : ''}`} onClick={() => toggleProduct(product.id)} aria-pressed={active}>
                  <span className="wardrobeItem__image"><img src={`/${product.img}`} alt={product.name}/><i>{active ? '−' : '+'}</i></span>
                  <span className="wardrobeItem__name">{product.name}</span>
                  <span className="wardrobeItem__price">{money(product.price)}</span>
                </button>
              );
            })}
          </div>
          <p className="wardrobeHint">SELECT A PIECE TO ADD OR REMOVE IT FROM YOUR LOOK.</p>
        </aside>

        <section className="mannequinStage" aria-label="Mannequin preview">
          <div className="stageArch" />
          <div className="stageCross">✝</div>
          <div className="stageMeta"><span>360° PREVIEW</span><span>DRAG THE SILHOUETTE</span></div>
          <div className="mannequinOrbit"><span>iNOAHJI</span></div>
          <img className="mannequinFigure" src="/assets/mannequin-base.png" alt="Full-body iNOAHJI digital mannequin" style={{ transform: `translateX(-50%) rotateY(${turn}deg)` }} />
          <div className="stageControls">
            <button onClick={() => setTurn(v => Math.max(-18, v - 6))} aria-label="Turn mannequin left">←</button>
            <span>{turn === 0 ? 'FRONT VIEW' : turn < 0 ? 'LEFT ANGLE' : 'RIGHT ANGLE'}</span>
            <button onClick={() => setTurn(v => Math.min(18, v + 6))} aria-label="Turn mannequin right">→</button>
          </div>
          <div className="stageLookName">{lookName}</div>
          <div className="selectedChips">
            {outfit.map(p => <span key={p.id}>{p.name}</span>)}
          </div>
        </section>

        <aside className="outfitPanel">
          <div className="panelHeading"><span>YOUR OUTFIT</span><small>({outfit.length})</small></div>
          <label className="lookNameField">LOOK TITLE<input value={lookName} onChange={e => setLookName(e.target.value)} maxLength={42}/></label>
          <div className="outfitList">
            {outfit.length ? outfit.map(p => (
              <div className="outfitRow" key={p.id}>
                <div className="outfitRow__thumb"><img src={`/${p.img}`} alt=""/></div>
                <div className="outfitRow__details"><strong>{p.name}</strong><span>{money(p.price)}</span></div>
                <button onClick={() => toggleProduct(p.id)} aria-label={`Remove ${p.name}`}>×</button>
              </div>
            )) : <p className="emptyOutfit">YOUR LOOK IS WAITING. CHOOSE YOUR FIRST PIECE.</p>}
          </div>
          <div className="outfitTotal"><span>TOTAL</span><strong>{money(total)}</strong></div>
          <button className="fittingButton fittingButton--primary" onClick={addToCart}>♧ &nbsp; ADD OUTFIT TO CART <span>↗</span></button>
          <button className="fittingButton" onClick={saveLook}>♧ &nbsp; SAVE LOOK</button>
          {notice && <p className="fittingNotice" role="status">{notice}</p>}
          <div className="savedLooks">
            <div className="panelHeading"><span>SAVED LOOKS</span><small>{saved.length}</small></div>
            {saved.length ? saved.slice(0, 3).map(look => (
              <button className="savedLook" key={look.id} onClick={() => loadLook(look)}>
                <span className="savedLook__mark">№</span><span>{look.name}</span><small>{money(look.total)}</small>
              </button>
            )) : <p className="emptySaved">YOUR ARCHIVE IS EMPTY. SAVE A LOOK TO KEEP IT HERE.</p>}
          </div>
          <Link className="backToStore" to="/store">← RETURN TO COLLECTION</Link>
        </aside>
      </div>
      <div className="fittingRoom__manifesto"><span>CREATE WITHOUT PERMISSION.</span><span>iNOAHJI DIGITAL ATELIER / MMXXVI</span></div>
    </main>
  );
}
