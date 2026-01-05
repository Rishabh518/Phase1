import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        height: "64px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        background: "#fff",
      }}
    >
      <h3>Cloud Uploader</h3>

      <div style={{ display: "flex", gap: "16px" }}>
        <Link to="/">Dashboard</Link>
        <Link to="/uploadfile">Upload</Link>
        <Link to ='/logout'> Logout </Link>
      </div>
    </nav>
  );
}
