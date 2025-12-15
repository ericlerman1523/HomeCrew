export default function Home() {
  return (
    <div className="container">
      <div className="nav">
        <div style={{display:"flex", gap:10, alignItems:"center"}}>
          <div style={{width:32,height:32,borderRadius:10,background:"#4A90E2"}} />
          <div style={{fontWeight:800}}>HomeCrew</div>
        </div>
        <div style={{display:"flex", gap:14}}>
          <a href="/pricing">Pricing</a>
          <a href="/auth/login">Login</a>
          <a href="/auth/signup">Sign up</a>
        </div>
      </div>

      <div className="card" style={{padding:24, background:"linear-gradient(135deg,#4A90E2,#6BB5FF)", color:"#fff"}}>
        <h1 style={{marginTop:0}}>Chores that actually happen.</h1>
        <p style={{maxWidth:680, opacity:0.95}}>
          HomeCrew helps parents assign chores, approve completion, and reward kids with points — without the daily nagging.
        </p>
        <div className="row">
          <a className="btn btn-primary" href="/auth/signup" style={{textDecoration:"none"}}>Start free trial</a>
          <a className="btn btn-secondary" href="/pricing" style={{textDecoration:"none", color:"#fff", borderColor:"#fff"}}>See pricing</a>
        </div>
      </div>

      <div className="row" style={{marginTop:18}}>
        <div className="card" style={{flex:"1 1 280px"}}>
          <h3>Parent dashboard</h3>
          <p className="small">Assign chores, approve completions, and track points per child.</p>
        </div>
        <div className="card" style={{flex:"1 1 280px"}}>
          <h3>Kid-friendly chores</h3>
          <p className="small">A simple “Today” list with instant feedback and streaks.</p>
        </div>
        <div className="card" style={{flex:"1 1 280px"}}>
          <h3>Rewards marketplace</h3>
          <p className="small">Create custom rewards (screen time, allowance, outings) and let kids redeem points.</p>
        </div>
      </div>

      <div className="card" style={{marginTop:18}}>
        <h2 style={{marginTop:0}}>Built for fast families</h2>
        <ul>
          <li>Recurring chores and simple approvals</li>
          <li>Points ledger (no more “I did it!” debates)</li>
          <li>Subscription billing (Stripe) and secure data (Supabase)</li>
        </ul>
        <p className="small">Need help onboarding your first families? Add an “invite code” flow in v1.1.</p>
      </div>

      <div style={{marginTop:18}} className="small">
        <a href="/legal/privacy">Privacy</a> · <a href="/legal/terms">Terms</a>
      </div>
    </div>
  );
}
