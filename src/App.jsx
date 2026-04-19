import { useEffect, useState } from "react";

const bloodGroups = ["A+", "B+", "O+", "AB+", "A-", "B-", "O-", "AB-"];

function App() {
  const [donors, setDonors] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState({});

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mapped = data.map((user, index) => ({
          ...user,
          bloodGroup: bloodGroups[index % bloodGroups.length],
          available: Math.random() > 0.3,
        }));

        setDonors(mapped);
        setFiltered(mapped);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let result = donors;

    if (selectedGroup) {
      result = result.filter((d) => d.bloodGroup === selectedGroup);
    }

    if (search) {
      result = result.filter((d) =>
        d.address.city.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(result);
  }, [selectedGroup, search, donors]);

  const handleRequest = (id) => {
    setRequests({ ...requests, [id]: true });
  };

  if (loading) {
    return <h2 style={styles.loading}>Loading donors...</h2>;
  }

  return (
    <div style={styles.app}>
      <h1 style={styles.title}>🩸 Blood Donor Finder 🩸</h1>

      <p style={styles.subtitle}>

      </p>

      <h3 style={styles.count}>Total Donors: {filtered.length}</h3>

      {/* Search + Filter */}
      <div style={styles.controls}>
        <input
          type="text"
          placeholder="🔍 Search by city..."
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <select
          onChange={(e) => setSelectedGroup(e.target.value)}
          style={styles.select}
        >
          <option value="">All Blood Groups</option>
          {bloodGroups.map((bg) => (
            <option key={bg}>{bg}</option>
          ))}
        </select>
      </div>

      {/* No Data */}
      {filtered.length === 0 ? (
        <p style={styles.noData}>No donors found 😔</p>
      ) : (
        <div style={styles.grid}>
          {filtered.map((donor) => (
            <div key={donor.id} style={styles.card}>
              <h3 style={styles.name}>{donor.name}</h3>

              <p style={styles.info}>
                🧬 <strong>{donor.bloodGroup}</strong>
              </p>

              <p style={styles.info}>📍 {donor.address.city}</p>

              <p
                style={{
                  ...styles.status,
                  color: donor.available ? "#22c55e" : "#ef4444",
                }}
              >
                {donor.available
                  ? "Available ✅"
                  : "Not Available ❌"}
              </p>

              <button
                onClick={() => handleRequest(donor.id)}
                disabled={requests[donor.id]}
                style={{
                  ...styles.button,
                  background: requests[donor.id]
                    ? "linear-gradient(45deg, #22c55e, #16a34a)"
                    : "linear-gradient(45deg, #ff416c, #ff4b2b)",
                }}
              >
                {requests[donor.id]
                  ? "Request Sent ✅"
                  : "Request Help"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
    padding: "30px",
    fontFamily: "Segoe UI",
  },
  title: {
    textAlign: "center",
    fontSize: "2.5rem",
    marginBottom: "5px",
  },
  subtitle: {
    textAlign: "center",
    color: "#cbd5f5",
    marginBottom: "15px",
  },
  count: {
    textAlign: "center",
    marginBottom: "20px",
  },
  controls: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
    width: "220px",
  },
  select: {
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    padding: "20px",
    transition: "0.3s",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
  },
  name: {
    marginBottom: "10px",
  },
  info: {
    margin: "5px 0",
    color: "#e2e8f0",
  },
  status: {
    marginTop: "10px",
    fontWeight: "bold",
  },
  button: {
    marginTop: "15px",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
    transition: "0.3s",
  },
  loading: {
    textAlign: "center",
    marginTop: "50px",
  },
  noData: {
    textAlign: "center",
    marginTop: "40px",
    fontSize: "1.2rem",
  },
};

export default App;