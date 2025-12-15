"use client";
import { useState } from "react";

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);

  async function startCheckout(priceId: string) {
    try {
      setLoading(priceId);
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } finally {
      setLoading(null);
    }
  }

  const monthly = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_MONTHLY!;
  const yearly = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID_YEARLY!;

  return (
    <div className="container">
      <div className="nav">
        <a href="/">← Home</a>
        <div style={{display:"flex", gap:14}}>
          <a href="/auth/login">Login</a>
          <a href="/auth/signup">Sign up</a>
        </div>
      </div>

      <h1>Pricing</h1>
      <p className="small">Start with a free trial, then choose monthly or annual.</p>

      <div className="row">
        <div className="card" style={{flex:"1 1 320px"}}>
          <h2>$4.99 / month</h2>
          <ul>
            <li>Unlimited family members</li>
            <li>Chores + approvals + points</li>
            <li>Rewards marketplace</li>
          </ul>
          <button className="btn btn-primary" onClick={() => startCheckout(monthly)} disabled={loading !== null}>
            {loading === monthly ? "Loading…" : "Start monthly"}
          </button>
        </div>

        <div className="card" style={{flex:"1 1 320px"}}>
          <h2>$49 / year</h2>
          <ul>
            <li>Everything in monthly</li>
            <li>2 months free</li>
            <li>Priority support</li>
          </ul>
          <button className="btn btn-primary" onClick={() => startCheckout(yearly)} disabled={loading !== null}>
            {loading === yearly ? "Loading…" : "Start annual"}
          </button>
        </div>
      </div>
    </div>
  );
}
