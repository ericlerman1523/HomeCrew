"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Paywall } from "@/components/Paywall";
import { signOut } from "@/lib/auth";

type Family = { id: string; name: string; subscription_status: string | null };

export default function AppHome() {
  const [loading, setLoading] = useState(true);
  const [family, setFamily] = useState<Family | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        window.location.href = "/auth/login";
        return;
      }

      const { data, error } = await supabase
        .from("families")
        .select("id,name,subscription_status")
        .eq("owner_user_id", auth.user.id)
        .maybeSingle();

      if (error) setError(error.message);
      setFamily(data as any);
      setLoading(false);
    })();
  }, []);

  if (loading) return <div className="container"><p>Loading…</p></div>;
  if (error) return <div className="container"><p style={{color:"#D0021B"}}>{error}</p></div>;

  const isActive = family?.subscription_status === "active" || family?.subscription_status === "trialing";

  return (
    <div className="container">
      <div className="nav">
        <div style={{fontWeight:800}}>HomeCrew App</div>
        <div style={{display:"flex", gap:12, alignItems:"center"}}>
          <a href="/pricing">Billing</a>
          <button className="btn btn-secondary" onClick={async()=>{ await signOut(); window.location.href="/"; }}>Logout</button>
        </div>
      </div>

      {!family && (
        <div className="card">
          <h2 style={{marginTop:0}}>Create your family</h2>
          <p className="small">Run supabase/schema.sql, then add a Create Family form to insert a families row.</p>
        </div>
      )}

      {family && !isActive && <Paywall />}

      {family && isActive && (
        <>
          <div className="card">
            <h2 style={{marginTop:0}}>Welcome, {family.name}</h2>
            <p className="small">Subscription: {family.subscription_status ?? "none"}</p>
          </div>

          <div className="row" style={{marginTop:12}}>
            <div className="card" style={{flex:"1 1 320px"}}>
              <h3>Chores</h3>
              <p className="small">Build CRUD + assignments next.</p>
            </div>
            <div className="card" style={{flex:"1 1 320px"}}>
              <h3>Approvals</h3>
              <p className="small">Approve submitted chores and award points.</p>
            </div>
            <div className="card" style={{flex:"1 1 320px"}}>
              <h3>Rewards</h3>
              <p className="small">Create rewards and allow redemption.</p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
