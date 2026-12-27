import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main style={{ paddingTop: 92 }}>
      <section className="section" style={{ minHeight: '70vh' }}>
        <div className="container">
          <h1 className="sectionTitle">404 — PAGE NOT FOUND</h1>
          <Link to="/">Back to home</Link>
        </div>
      </section>
    </main>
  );
}
