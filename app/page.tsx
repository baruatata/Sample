export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        fontFamily: "system-ui, sans-serif",
        textAlign: "center",
      }}
    >
      <meta httpEquiv="refresh" content="0;url=/site.html" />
      <div>
        <p>Inafungua tovuti ya Sample…</p>
        <a href="/site.html" style={{ color: "#dc2626", fontWeight: 700 }}>
          Bonyeza hapa ikiwa haijafunguka
        </a>
      </div>
    </main>
  );
}
