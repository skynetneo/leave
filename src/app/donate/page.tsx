"use client";

import { useState } from 'react';

export default function DonatePage() {
  // Donation form state
  const [donation, setDonation] = useState({ name: '', email: '', amount: '', message: '' });
  const [donationStatus, setDonationStatus] = useState<string | null>(null);
  const [donationSubmitting, setDonationSubmitting] = useState(false);

  // Application form state
  const [application, setApplication] = useState({ name: '', email: '', reason: '', amount: '' });
  const [applicationStatus, setApplicationStatus] = useState<string | null>(null);
  const [applicationSubmitting, setApplicationSubmitting] = useState(false);

  async function submitDonation(e: React.FormEvent) {
    e.preventDefault();
    setDonationSubmitting(true);
    setDonationStatus(null);
    const amountNumber = parseFloat(donation.amount);
    if (isNaN(amountNumber)) {
      setDonationStatus('Please enter a valid amount.');
      setDonationSubmitting(false);
      return;
    }
    try {
      const resp = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: donation.name.trim(),
          email: donation.email.trim(),
          amount: amountNumber,
          message: donation.message.trim() || undefined,
        }),
      });
      if (resp.ok) {
        setDonationStatus('Thank you! Your pledge has been recorded.');
        setDonation({ name: '', email: '', amount: '', message: '' });
      } else {
        const json = await resp.json();
        setDonationStatus(json.error || 'An error occurred while submitting your donation.');
      }
    } catch (err) {
      setDonationStatus('An unexpected error occurred.');
    }
    setDonationSubmitting(false);
  }

  async function submitApplication(e: React.FormEvent) {
    e.preventDefault();
    setApplicationSubmitting(true);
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
    setApplicationSubmitting(false);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <h1 className="text-3xl font-bold text-center">Support the Journey</h1>
      <p className="text-gray-700 text-center max-w-3xl mx-auto">
        Many people dream of building a new life abroad but lack the financial resources to start the
        process. You can help by pledging a donation. If you are seeking assistance yourself,
        you can submit an application below. These pledges are stored in our database so that
        non‑profit partners can coordinate aid. We do not process payments on this site.
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Donation Form */}
        <div className="p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
          <h2 className="text-2xl font-semibold mb-4">Make a pledge</h2>
          <form onSubmit={submitDonation} className="space-y-4">
            <div>
              <label htmlFor="donation-name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                id="donation-name"
                type="text"
                required
                value={donation.name}
                onChange={(e) => setDonation({ ...donation, name: e.target.value })}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
            </div>
            <div>
              <label htmlFor="donation-email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                id="donation-email"
                type="email"
                required
                value={donation.email}
                onChange={(e) => setDonation({ ...donation, email: e.target.value })}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
            </div>
            <div>
              <label htmlFor="donation-amount" className="block text-sm font-medium text-gray-700">
                Pledge amount (USD)
              </label>
              <input
                id="donation-amount"
                type="number"
                min="1"
                step="0.01"
                required
                value={donation.amount}
                onChange={(e) => setDonation({ ...donation, amount: e.target.value })}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
            </div>
            <div>
              <label htmlFor="donation-message" className="block text-sm font-medium text-gray-700">
                Message (optional)
              </label>
              <textarea
                id="donation-message"
                value={donation.message}
                onChange={(e) => setDonation({ ...donation, message: e.target.value })}
                rows={3}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
              ></textarea>
            </div>
            <button
              type="submit"
              disabled={donationSubmitting}
              className="w-full px-6 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors disabled:opacity-50"
            >
              {donationSubmitting ? 'Submitting…' : 'Submit Pledge'}
            </button>
            {donationStatus && <p className="text-sm mt-2 text-center text-gray-700">{donationStatus}</p>}
          </form>
        </div>
        {/* Assistance Application Form */}
        <div className="p-6 border border-gray-200 rounded-lg shadow-sm bg-white">
          <h2 className="text-2xl font-semibold mb-4">Request assistance</h2>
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
              disabled={applicationSubmitting}
              className="w-full px-6 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors disabled:opacity-50"
            >
              {applicationSubmitting ? 'Submitting…' : 'Submit Application'}
            </button>
            {applicationStatus && <p className="text-sm mt-2 text-center text-gray-700">{applicationStatus}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}