"use client";
export function Paywall() {
  return (
    <div className="card" style={{borderColor:"#F5A623"}}>
      <h2 style={{marginTop:0}}>Upgrade to continue</h2>
      <p className="small">
        Your family subscription is not active. Subscribe to unlock chores, approvals, points, and rewards.
      </p>
      <div className="row">
        <a className="btn btn-primary" href="/pricing" style={{textDecoration:"none"}}>View pricing</a>
        <a className="btn btn-secondary" href="/" style={{textDecoration:"none"}}>Back home</a>
      </div>
    </div>
  );
}
