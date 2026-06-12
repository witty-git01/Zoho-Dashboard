"use client";

import { useState } from "react";

export default function SubscriptionForm() {
  const [url, setUrl] = useState("");
  const [contactCreated, setContactCreated] = useState(false);
  const [contactDeleted, setContactDeleted] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = () => {
    setError("");

    if (!url.trim()) {
      setError("Please enter a webhook URL");
      return;
    }

    try {
      new URL(url);
    } catch {
      setError("Please enter a valid URL");
      return;
    }

    if (!contactCreated && !contactDeleted) {
      setError("Please select at least one event");
      return;
    }

    alert("Subscription added successfully!");
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
        Create Subscription
      </h2>

      <p className="mt-2 text-sm font-medium text-slate-600">
        Configure webhook events and receive updates in real time.
      </p>

      <div className="mt-8">
        <label className="mb-3 block text-sm font-semibold text-slate-800">
          Webhook URL
        </label>

        <input
          type="text"
          placeholder="https://example.com/webhook"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-base font-medium text-slate-900 placeholder:text-slate-400 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
        />
      </div>

      <div className="mt-8">
        <p className="mb-4 text-sm font-semibold text-slate-800">
          Select Events
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => setContactCreated(!contactCreated)}
            className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
              contactCreated
                ? "border-indigo-500 bg-indigo-50 shadow-md"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Contact Created</h3>

              {contactCreated && (
                <span className="text-indigo-600 font-bold">✓</span>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-600">
              Trigger whenever a new contact is created.
            </p>
          </button>

          <button
            type="button"
            onClick={() => setContactDeleted(!contactDeleted)}
            className={`rounded-2xl border p-5 text-left transition-all duration-300 ${
              contactDeleted
                ? "border-indigo-500 bg-indigo-50 shadow-md"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-900">Contact Deleted</h3>

              {contactDeleted && (
                <span className="text-indigo-600 font-bold">✓</span>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-600">
              Trigger whenever a contact is removed.
            </p>
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <button
        onClick={handleSubscribe}
        className="mt-8 rounded-2xl bg-gradient-to-r from-indigo-500 to-blue-500 px-7 py-3.5 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:from-indigo-600 hover:to-blue-600"
      >
        Subscribe
      </button>
    </div>
  );
}
