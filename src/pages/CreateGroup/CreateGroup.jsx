import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import MainLayout from "../../components/Layout/MainLayout";

export default function GrupoForm() {
  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    limite: "",
    valor: "",
    dataInicio: "",
    dataFim: "",
    periodicidade: "",
    metodoPagamento: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
     <MainLayout>
    <div className="container md-5">
      <div className="card shadow p-4">
        <h4 className="mb-4 text-success">Criar Grupo</h4>
        <form onSubmit={handleSubmit}>
          {/* Linha 1 */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Nome do Grupo</label>
              <input
                type="text"
                className="form-control"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Descrição</label>
              <input
                type="text"
                className="form-control"
                name="descricao"
                value={form.descricao}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Linha 2 */}
          <div className="row mb-3">
            <div className="col-md-4">
              <label className="form-label">Limite de Integrantes</label>
              <input
                type="number"
                className="form-control"
                name="limite"
                value={form.limite}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Valor Mensal (MZN)</label>
              <input
                type="number"
                className="form-control"
                name="valor"
                value={form.valor}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Periodicidade</label>
              <select
                className="form-select"
                name="periodicidade"
                value={form.periodicidade}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option value="diaria">Diária</option>
                <option value="semanal">Semanal</option>
                <option value="mensal">Mensal</option>
              </select>
            </div>
          </div>

          {/* Linha 3 */}
          <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Data de Início</label>
              <input
                type="date"
                className="form-control"
                name="dataInicio"
                value={form.dataInicio}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
             <label className="form-label">Método de Pagamento</label>
              <select
                className="form-select"
                name="metodoPagamento"
                value={form.metodoPagamento}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option value="mpesa">M-Pesa</option>
                <option value="emola">E-Mola</option>
                <option value="mkesh">mKesh</option>
              </select>
            </div>
          </div>

          {/* Linha 4 */}
           <div className="row mb-3">
            <div className="col-md-6">
              <label className="form-label">Data de Início</label>
              <input
                type="date"
                className="form-control"
                name="dataInicio"
                value={form.dataInicio}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
             <label className="form-label">Método de Pagamento</label>
              <select
                className="form-select"
                name="metodoPagamento"
                value={form.metodoPagamento}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                <option value="mpesa">M-Pesa</option>
                <option value="emola">E-Mola</option>
                <option value="mkesh">mKesh</option>
              </select>
            </div>
          </div>


          <button type="submit" className="btn btn-success w-10">
            Criar Grupo
          </button>
        </form>
      </div>
    </div>
      </MainLayout>
  );
}
