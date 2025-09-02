import { useState } from "react";

export default function UserForm() {
  const [formData, setFormData] = useState({
    nome: "",
    numero: "",
    bairro: ""
  });

  const [errors, setErrors] = useState({});

  // Atualiza os valores do formulário
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validação simples
  const validate = () => {
    const newErrors = {};
    if (!formData.nome.trim()) newErrors.nome = "Nome é obrigatório";
    if (!formData.numero.trim()) newErrors.numero = "Número é obrigatório";
    if (!formData.bairro.trim()) newErrors.bairro = "Bairro é obrigatório";
    return newErrors;
  };

  // Submissão do formulário
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    console.log("Form Data:", formData);
    alert(`Nome: ${formData.nome}\nNúmero: ${formData.numero}\nBairro: ${formData.bairro}`);
    
    // Aqui você poderia chamar sua API para salvar os dados
    // fetch("/api/usuarios", { method: "POST", body: JSON.stringify(formData) })
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto" }}>
      <div style={{ marginBottom: "10px" }}>
        <label>Nome:</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "5px" }}
        />
        {errors.nome && <p style={{ color: "red", margin: "0" }}>{errors.nome}</p>}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Número:</label>
        <input
          type="text"
          name="numero"
          value={formData.numero}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "5px" }}
        />
        {errors.numero && <p style={{ color: "red", margin: "0" }}>{errors.numero}</p>}
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Bairro:</label>
        <input
          type="text"
          name="bairro"
          value={formData.bairro}
          onChange={handleChange}
          style={{ display: "block", width: "100%", padding: "5px" }}
        />
        {errors.bairro && <p style={{ color: "red", margin: "0" }}>{errors.bairro}</p>}
      </div>

      <button type="submit" style={{ padding: "8px 16px" }}>Enviar</button>
    </form>
  );
}
