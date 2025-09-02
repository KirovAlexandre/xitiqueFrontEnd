import React from "react";

export default function GrupoCard({ grupo, onDetalhes, onParticipar }) {
  return (
    <div className="col-md-4 mb-4">
      {/* Div externa com sombra */}
      <div className="p-3 shadow-lg rounded-3" style={{ backgroundColor: "#fff" }}>
        <div className="card h-100 border-0">
          <div className="card-body d-flex flex-column">
            <h5 className="card-title">{grupo.nome}</h5>
            <p className="card-text text-muted">{grupo.descricao}</p>

            <ul className="list-unstyled small mb-3">
              <li><strong>Limite:</strong> {grupo.limite}</li>
              <li><strong>Valor:</strong> {grupo.valor} MZN</li>
            </ul>

            <div className="mt-auto d-flex justify-content-between">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => onDetalhes(grupo)}
              >
                Ver Detalhes
              </button>
              <button
                className="btn btn-success btn-sm"
                onClick={() => onParticipar(grupo)}
              >
                Participar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
