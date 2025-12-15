"use client";
import { useState } from "react";

export default function KidLogin() {
  const [pin, setPin] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("PIN login is implemented via Supabase + RLS. See docs/AUTH_FLOWS.md");
  }

  return (
    <div className="container">
      <div className="nav"><a href="/">← Home</a><a href="/auth/login">Parent login</a></div>
      <h1>Kid Login</h1>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:420}}>
        <label className="small">Enter your 4–6 digit PIN</label>
        <input className="input" value={pin} onChange={(e)=>setPin(e.target.value)} inputMode="numeric" />
        <div style={{height:16}} />
        <button className="btn btn-primary" type="submit">Continue</button>
        {msg && <p className="small">{msg}</p>}
      </form>
    </div>
  );
}
