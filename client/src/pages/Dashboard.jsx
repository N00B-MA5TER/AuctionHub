import { useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAuctions() {
      try {
        const res = await API.get("/auctions");
        setAuctions(res.data.auctions);
      } finally {
        setLoading(false);
      }
    }
    fetchAuctions();
  }, []);

  return (
    <Layout>
      <h2 style={{ marginBottom: "30px", fontWeight: "600" }}>
        Live Auctions
      </h2>

      {loading && <p>Loading auctions...</p>}

      {!loading && auctions.length === 0 && (
        <p style={{ color: "#6b7280" }}>
          No auctions available.
        </p>
      )}

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",  // 🔥 Force 3 columns
    gap: "40px"
  }}
>
        {auctions.map((auction) => (
          <div
  key={auction.id}
  style={{
    background: "white",
    padding: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
    transition: "0.2s ease"
  }}
  onMouseEnter={(e) =>
    (e.currentTarget.style.transform = "translateY(-4px)")
  }
  onMouseLeave={(e) =>
    (e.currentTarget.style.transform = "translateY(0)")
  }
>
            <h5>{auction.title}</h5>

            <p style={{ color: "#6b7280" }}>
              ₹{auction.current_highest_bid}
            </p>

            <span
              style={{
                background:
                  auction.status === "ACTIVE"
                    ? "#dcfce7"
                    : "#e5e7eb",
                padding: "4px 8px",
                borderRadius: "6px",
                fontSize: "12px"
              }}
            >
              {auction.status}
            </span>

            <div style={{ marginTop: "15px" }}>
              <Link
                to={`/auction/${auction.id}`}
                style={{
                  textDecoration: "none",
                  background: "#111827",
                  color: "white",
                  padding: "8px 12px",
                  borderRadius: "6px"
                }}
              >
                View Auction
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}