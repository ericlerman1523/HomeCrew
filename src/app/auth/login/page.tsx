"use client";
import { useState } from "react";
import { signIn } from "@/lib/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const { error } = await signIn(email, password);
    if (error) return setMsg(error.message);
    window.location.href = "/app";
  }

  return (
    <div className="container">
      <div className="nav"><a href="/">← Home</a><a href="/auth/signup">Sign up</a></div>
      <h1>Login</h1>
      <form className="card" onSubmit={onSubmit} style={{maxWidth:420}}>
        <label className="small">Email</label>
        <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <div style={{height:12}} />
        <label className="small">Password</label>
        <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <div style={{height:16}} />
        <button className="btn btn-primary" type="submit">Login</button>
        {msg && <p className="small" style={{color:"#D0021B"}}>{msg}</p>}
      </form>
      <p className="small">Kid login? Use: <a href="/kid">/kid</a></p>
    </div>
  );
}
