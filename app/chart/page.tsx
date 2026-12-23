'use client';

import { useState } from 'react';

export default function ChartPage() {
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    place: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Chart calculation coming soon. Data: ' + JSON.stringify(form));
  };

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Create Your Birth Chart</h1>
      <p style={{ marginBottom: '2rem', opacity: 0.8 }}>
        Enter accurate birth details. Time and place are required for a proper Jyotish chart.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: 400 }}>
        <label>
          Name
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', background: '#1a1a1f', border: '1px solid #333', color: '#fff', borderRadius: 4 }}
            required
          />
        </label>

        <label>
          Birth Date
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', background: '#1a1a1f', border: '1px solid #333', color: '#fff', borderRadius: 4 }}
            required
          />
        </label>

        <label>
          Birth Time
          <input
            type="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', background: '#1a1a1f', border: '1px solid #333', color: '#fff', borderRadius: 4 }}
            required
          />
        </label>

        <label>
          Birth Place (city, country)
          <input
            type="text"
            placeholder="e.g. Mumbai, India"
            value={form.place}
            onChange={(e) => setForm({ ...form, place: e.target.value })}
            style={{ display: 'block', width: '100%', padding: '0.5rem', marginTop: '0.25rem', background: '#1a1a1f', border: '1px solid #333', color: '#fff', borderRadius: 4 }}
            required
          />
        </label>

        <button type="submit" style={{ marginTop: '1rem' }}>
          Calculate Chart
        </button>
      </form>

      <p style={{ marginTop: '2rem', fontSize: '0.85rem', opacity: 0.6 }}>
        Next steps: integrate Auth.js for login, add a Jyotish calculation library, and store charts for logged-in users.
      </p>
    </div>
  );
}
