export default function UsersTable({ users }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
      <thead>
        <tr>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Nome</th>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Número</th>
          <th style={{ border: "1px solid #ddd", padding: "8px" }}>Bairro</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={index}>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.nome}</td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.numero}</td>
            <td style={{ border: "1px solid #ddd", padding: "8px" }}>{user.bairro}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
