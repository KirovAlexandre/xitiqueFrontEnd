export default function InfoCard({ title, value }) {
  return (
    <div style={{
      background: "#ffffff",
      padding: "20px",
      borderRadius: "12px",
      flex: "1",
      margin: "10px",
      textAlign: "center",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "pointer"
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.15)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
    }}
    >
      <h3 style={{ fontSize: "1rem", color: "#555", marginBottom: "10px" }}>{title}</h3>
      <p style={{ fontSize: "2rem", fontWeight: "bold", margin: 0, color: "#111" }}>{value}</p>
    </div>
  );
}
