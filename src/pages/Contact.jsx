import React, { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };
  return (
    <main style={{ paddingTop: 92 }}>
      <section className="section" style={{ minHeight: '70vh' }}>
        <div className="container">
          <h1 className="sectionTitle">CONTACT</h1>
          <p className="small">Це демо-форма. Пізніше підключимо відправку.</p>
          <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} style={{ marginTop: 18, maxWidth: 560 }}>
            <div className="contactFields">
              <label>Name<input className="input" name="name" autoComplete="name" placeholder="Name" required /></label>
              <label>Email<input className="input" name="email" autoComplete="email" placeholder="Email" type="email" required /></label>
            </div>
            <label className="contactMessage">Message
              <textarea
                className="input"
                name="message"
                style={{ width: '100%', minHeight: 140 }}
                placeholder="Message"
                required
              />
            </label>
            <button className="input" style={{ marginTop: 12, cursor: 'pointer' }} type="submit">
              Send
            </button>
            <p className="small" role="status">{submitted ? 'Демо-режим: повідомлення не надіслано. Відправку ще не підключено.' : ''}</p>
          </form>
        </div>
      </section>
    </main>
  );
}
