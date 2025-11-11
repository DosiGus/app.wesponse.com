export default function Home() {
  return (
    <main style={{maxWidth: 760, margin: "80px auto", fontFamily: "Inter, system-ui"}}>
      <h1>Wesponde App Dashboard</h1>
      <p>Placeholder für Login & Flow-Builder (MVP). Meta-Integration folgt nach Verifizierung.</p>
      <p style={{marginTop: 16}}>
        <a href="/login" style={{padding:"10px 14px", border:"1px solid #ddd", borderRadius:8, textDecoration:"none"}}>
          Login
        </a>
      </p>
    </main>
  );
}
