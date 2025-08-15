"use client";

import { useState } from 'react';

/**
 * The Apply page allows people to request assistance if they cannot afford to leave the United States.
 * It duplicates the assistance form from the Donate page for convenience. Applications are stored
 * in the Supabase `assistance_applications` table via the /api/applications endpoint.
 */
export default function ApplyPage() {
  const [application, setApplication] = useState({ name: '', email: '', reason: '', amount: '' });
  const [applicationStatus, setApplicationStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setApplicationStatus(null);
    try {
      const resp = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: application.name.trim(),
          email: application.email.trim(),
          reason: application.reason.trim(),
          amount_requested: application.amount.trim() || undefined,
        }),
      });
      if (resp.ok) {
        setApplicationStatus('Your application has been submitted. We will contact you soon.');
        setApplication({ name: '', email: '', reason: '', amount: '' });
      } else {
        const json = await resp.json();
        setApplicationStatus(json.error || 'An error occurred while submitting your application.');
      }
    } catch (err) {
      setApplicationStatus('An unexpected error occurred.');
    }
    setSubmitting(false);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <h1 className="text-3xl font-bold text-center">Apply for Assistance</h1>
      <p className="text-gray-700 text-center">
        If you are seeking financial help to start your journey abroad, please fill out this
        application. Our partners review applications and will contact you if support is available.
      </p>
      <div className="p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
        <form onSubmit={submitApplication} className="space-y-4">
          <div>
            <label htmlFor="app-name" className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              id="app-name"
              type="text"
              required
              value={application.name}
              onChange={(e) => setApplication({ ...application, name: e.target.value })}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
            />
          </div>
          <div>
            <label htmlFor="app-email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              id="app-email"
              type="email"
              required
              value={application.email}
              onChange={(e) => setApplication({ ...application, email: e.target.value })}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
            />
          </div>
          <div>
            <label htmlFor="app-reason" className="block text-sm font-medium text-gray-700">
              Circumstances and reason for assistance
            </label>
            <textarea
              id="app-reason"
              required
              value={application.reason}
              onChange={(e) => setApplication({ ...application, reason: e.target.value })}
              rows={4}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
            ></textarea>
          </div>
          <div>
            <label htmlFor="app-amount" className="block text-sm font-medium text-gray-700">
              Amount needed (optional)
            </label>
            <input
              id="app-amount"
              type="number"
              min="0"
              step="0.01"
              value={application.amount}
              onChange={(e) => setApplication({ ...application, amount: e.target.value })}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full px-6 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Submit Application'}
          </button>
          {applicationStatus && <p className="text-sm mt-2 text-center text-gray-700">{applicationStatus}</p>}
        </form>
      </div>
    </div>
  );
}