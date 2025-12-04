import { useEffect, useMemo, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

type Task = {
  id: string;
  type: string;
  status: string;
  application_id: string;
  due_at: string;
};

const statusColors: Record<string, string> = {
  open: "#f97316",
  pending: "#eab308",
  completed: "#22c55e",
};

export default function TodayDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalTasks = tasks.length;
  const groupedByType = useMemo(
    () =>
      tasks.reduce<Record<string, number>>((acc, t) => {
        acc[t.type] = (acc[t.type] || 0) + 1;
        return acc;
      }, {}),
    [tasks],
  );

  async function fetchTasks() {
    setLoading(true);
    setError(null);

    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const { data, error } = await supabase
        .from("tasks")
        .select("*")
        .gte("due_at", today.toISOString())
        .lt("due_at", tomorrow.toISOString())
        .neq("status", "completed")
        .order("due_at", { ascending: true });

      if (error) throw error;

      setTasks(data || []);
    } catch (err: any) {
      console.error(err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  async function markComplete(id: string) {
    try {
      const { error } = await supabase
        .from("tasks")
        .update({ status: "completed" })
        .eq("id", id);

      if (error) throw error;

      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    } catch (err: any) {
      console.error(err);
      alert("Failed to update task");
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  const pageBackground =
    "linear-gradient(135deg, #0f172a 0%, #020617 40%, #111827 100%)";

  if (loading) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: pageBackground,
          color: "white",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "9999px",
              border: "3px solid rgba(148, 163, 184, 0.5)",
              borderTopColor: "#38bdf8",
              animation: "spin 0.7s linear infinite",
            }}
          />
          <span style={{ fontSize: "0.95rem", letterSpacing: "0.03em" }}>
            Loading today&apos;s tasks...
          </span>
          <style>
            {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
          </style>
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: pageBackground,
        padding: "2rem 1.25rem",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        color: "#e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: 1120,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}
      >
        {/* Header */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "1.8rem",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                color: "white",
                marginBottom: 4,
              }}
            >
              Today&apos;s Tasks
            </h1>
            <p
              style={{
                fontSize: "0.9rem",
                color: "#9ca3af",
              }}
            >
              Review and complete tasks that are due today.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchTasks}
            style={{
              padding: "0.5rem 0.9rem",
              borderRadius: 999,
              border: "1px solid rgba(148, 163, 184, 0.4)",
              background:
                "radial-gradient(circle at top left, #22c55e, #16a34a)",
              color: "white",
              fontSize: "0.85rem",
              fontWeight: 500,
              cursor: "pointer",
              boxShadow:
                "0 10px 25px rgba(34, 197, 94, 0.35), 0 0 0 1px rgba(15,23,42,0.7)",
            }}
          >
            Refresh
          </button>
        </header>

        {/* Summary cards */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "1rem",
          }}
        >
          <div
            style={{
              borderRadius: 16,
              padding: "1rem 1.1rem",
              background:
                "linear-gradient(135deg, rgba(15,23,42,0.9), rgba(15,23,42,0.5))",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              boxShadow: "0 18px 45px rgba(15,23,42,0.9)",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#9ca3af",
                marginBottom: 4,
              }}
            >
              Total Due Today
            </p>
            <p
              style={{
                fontSize: "1.7rem",
                fontWeight: 600,
                color: "white",
              }}
            >
              {totalTasks}
            </p>
          </div>

          <div
            style={{
              borderRadius: 16,
              padding: "1rem 1.1rem",
              background:
                "linear-gradient(135deg, rgba(8,47,73,0.9), rgba(15,23,42,0.7))",
              border: "1px solid rgba(56, 189, 248, 0.4)",
              boxShadow: "0 18px 40px rgba(8,47,73,0.9)",
            }}
          >
            <p
              style={{
                fontSize: "0.75rem",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                color: "#e0f2fe",
                marginBottom: 6,
              }}
            >
              By Type
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.35rem",
              }}
            >
              {Object.keys(groupedByType).length === 0 && (
                <span style={{ fontSize: "0.8rem", color: "#bae6fd" }}>
                  No tasks yet for today.
                </span>
              )}
              {Object.entries(groupedByType).map(([type, count]) => (
                <span
                  key={type}
                  style={{
                    fontSize: "0.8rem",
                    padding: "0.25rem 0.55rem",
                    borderRadius: 999,
                    backgroundColor: "rgba(15, 23, 42, 0.8)",
                    border: "1px solid rgba(148, 163, 184, 0.4)",
                  }}
                >
                  <strong style={{ textTransform: "capitalize" }}>{type}</strong>{" "}
                  <span style={{ color: "#9ca3af" }}>· {count}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Table / empty state */}
        <section
          style={{
            marginTop: "0.5rem",
            borderRadius: 18,
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.95), rgba(15,23,42,0.85))",
            border: "1px solid rgba(148, 163, 184, 0.25)",
            boxShadow:
              "0 22px 60px rgba(15,23,42,1), 0 0 0 1px rgba(15,23,42,0.7)",
            overflow: "hidden",
          }}
        >
          {error && (
            <div
              style={{
                padding: "0.75rem 1rem",
                background:
                  "linear-gradient(90deg, rgba(239,68,68,0.15), transparent)",
                borderBottom: "1px solid rgba(239,68,68,0.4)",
                color: "#fecaca",
                fontSize: "0.85rem",
              }}
            >
              {error}
            </div>
          )}

          {tasks.length === 0 ? (
            <div
              style={{
                padding: "2.25rem 1.75rem",
                textAlign: "center",
              }}
            >
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 500,
                  color: "white",
                  marginBottom: 8,
                }}
              >
                No tasks due today
              </h2>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#9ca3af",
                  marginBottom: 6,
                }}
              >
                You&apos;re all caught up. New tasks scheduled for today will
                appear here automatically.
              </p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "0.9rem",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(15,23,42,0.95), rgba(30,64,175,0.6))",
                    }}
                  >
                    <th style={thStyle}>Type</th>
                    <th style={thStyle}>Application</th>
                    <th style={thStyle}>Due At</th>
                    <th style={thStyle}>Status</th>
                    <th style={thStyle}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t, index) => (
                    <tr
                      key={t.id}
                      style={{
                        backgroundColor:
                          index % 2 === 0
                            ? "rgba(15,23,42,0.9)"
                            : "rgba(15,23,42,0.75)",
                      }}
                    >
                      <td style={tdStyle}>
                        <span
                          style={{
                            padding: "0.18rem 0.55rem",
                            borderRadius: 999,
                            backgroundColor: "rgba(15, 23, 42, 0.9)",
                            border: "1px solid rgba(148, 163, 184, 0.5)",
                            textTransform: "capitalize",
                            fontSize: "0.78rem",
                          }}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        <code
                          style={{
                            backgroundColor: "rgba(15,23,42,0.8)",
                            borderRadius: 8,
                            padding: "0.15rem 0.4rem",
                            fontSize: "0.78rem",
                            color: "#e5e7eb",
                          }}
                        >
                          {t.application_id}
                        </code>
                      </td>
                      <td style={tdStyle}>
                        {new Date(t.due_at).toLocaleString()}
                      </td>
                      <td style={tdStyle}>
                        <span
                          style={{
                            padding: "0.18rem 0.6rem",
                            borderRadius: 999,
                            backgroundColor:
                              statusColors[t.status] || "#6b7280",
                            color: "black",
                            fontSize: "0.78rem",
                            fontWeight: 600,
                            textTransform: "capitalize",
                          }}
                        >
                          {t.status}
                        </span>
                      </td>
                      <td style={tdStyle}>
                        {t.status !== "completed" && (
                          <button
                            type="button"
                            onClick={() => markComplete(t.id)}
                            style={{
                              padding: "0.3rem 0.75rem",
                              borderRadius: 999,
                              border: "1px solid rgba(59, 130, 246, 0.6)",
                              background:
                                "linear-gradient(135deg, #3b82f6, #2563eb)",
                              color: "white",
                              fontSize: "0.8rem",
                              fontWeight: 500,
                              cursor: "pointer",
                              boxShadow:
                                "0 10px 25px rgba(37, 99, 235, 0.45)",
                            }}
                          >
                            Mark Complete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

const thStyle: React.CSSProperties = {
  padding: "0.75rem 0.9rem",
  textAlign: "left",
  fontSize: "0.78rem",
  textTransform: "uppercase",
  letterSpacing: "0.14em",
  color: "#cbd5f5",
  borderBottom: "1px solid rgba(148, 163, 184, 0.4)",
};

const tdStyle: React.CSSProperties = {
  padding: "0.65rem 0.9rem",
  borderBottom: "1px solid rgba(31, 41, 55, 0.9)",
  color: "#e5e7eb",
  verticalAlign: "middle",
  fontSize: "0.86rem",
};
