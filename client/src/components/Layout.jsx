import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f6f9",
        width: "100%"
      }}
    >
      <Navbar />

      <div
        style={{
          width: "100%",
          padding: "60px 80px",
          boxSizing: "border-box"
        }}
      >
        {children}
      </div>
    </div>
  );
}