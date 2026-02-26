import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav
      style={{
        background: "#111827",
        padding: "15px 30px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontWeight: "bold",
          fontSize: "18px"
        }}
      >
        AuctionHub
      </Link>

      <div>
        {user ? (
          <span>Welcome, {user.name}</span>
        ) : (
          <Link
            to="/login"
            style={{
              color: "white",
              textDecoration: "none",
              border: "1px solid white",
              padding: "6px 12px",
              borderRadius: "6px"
            }}
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}