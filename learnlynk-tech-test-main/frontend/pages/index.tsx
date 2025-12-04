import Link from "next/link";

export default function Home() {
  const pageBackground =
    "linear-gradient(135deg, #0f172a 0%, #020617 40%, #111827 100%)";

  return (
    <main
      style={{
        minHeight: "100vh",
        background: pageBackground,
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        color: "#e5e7eb",
        padding: "3rem 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "2rem",
        }}
      >
        <header>
          <p
            style={{
              textTransform: "uppercase",
              letterSpacing: "0.4em",
              fontSize: "0.75rem",
              color: "#38bdf8",
              marginBottom: "0.8rem",
            }}
          >
            LearnLynk Tech Test
          </p>
          <h1
            style={{
              fontSize: "3rem",
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "-0.03em",
              marginBottom: "0.5rem",
            }}
          >
            Today&apos;s Task Dashboard
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.65,
              color: "#cbd5f5",
              maxWidth: "60ch",
            }}
          >
            Crafted by <strong style={{ color: "#fca5a5" }}>Anish Kumar</strong>{" "}
            · IIIT Sonepat. View every task that demands attention today and
            close them out with a single click.
          </p>
        </header>

        <section
          style={{
            borderRadius: 24,
            padding: "2rem",
            border: "1px solid rgba(148,163,184,0.35)",
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.95), rgba(2,6,23,0.9))",
            boxShadow:
              "0 25px 70px rgba(15,23,42,0.95), 0 0 0 1px rgba(15,23,42,0.8)",
          }}
        >
          <h2
            style={{
              fontSize: "1.4rem",
              fontWeight: 600,
              color: "white",
              marginBottom: "0.9rem",
            }}
          >
            What you get
          </h2>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1rem",
            }}
          >
            {[
              "Live view of tasks due today",
              "Status filters & quick completion",
              "Supabase-backed data & RLS",
              "Edge Function for secure task creation",
            ].map((feature) => (
              <li
                key={feature}
                style={{
                  padding: "0.9rem 1rem",
                  borderRadius: 16,
                  backgroundColor: "rgba(15,23,42,0.75)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  color: "#cbd5f5",
                  fontSize: "0.95rem",
                }}
              >
                • {feature}
              </li>
            ))}
          </ul>
        </section>

        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Link
            href="/dashboard/today"
            style={{
              padding: "0.9rem 1.6rem",
              borderRadius: 999,
              background: "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: "white",
              fontWeight: 600,
              textDecoration: "none",
              boxShadow: "0 15px 35px rgba(37, 99, 235, 0.45)",
            }}
          >
            Enter Dashboard
          </Link>
          <span style={{ fontSize: "0.9rem", color: "#94a3b8" }}>
            Click to jump straight into the live dashboard.
          </span>
        </div>
      </div>
    </main>
  );
}

