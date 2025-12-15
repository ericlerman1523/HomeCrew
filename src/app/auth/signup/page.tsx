"use client";
import { useState } from "react";
import { signUp } from "@/lib/auth";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const { error } = await signUp(email, password);
    if (error) return setMsg(error.message);
    setMsg("Account created. Check email if confirmation is enabled, then login.");
  }

  return (
    <div className="container">
      <div className="nav"><a href="/">← Home</a><a href="/auth/login">Login</a></div>
      <h1>Create your account</h1>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:420}}>
        <label className="small">Email</label>
        <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <div style={{height:12}} />
        <label className="small">Password</label>
        <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <div style={{height:16}} />
        <button className="btn btn-primary" type="submit">Sign up</button>
        {msg && <p className="small">{msg}</p>}
      </form>
    </div>
  );
}
