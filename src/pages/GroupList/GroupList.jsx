import React, { useState } from "react";
import GroupCard from "../../components/GroupCard/GroupCard";
import MainLayout from "../../components/Layout/MainLayout";

const GruposPage = () => {
  const [grupos, setGrupos] = useState([
    { id: 1, nome: "Xitique dos Amigos", descricao: "Grupo de poupança mensal", limite: 10, valor: 500 },
    { id: 2, nome: "Xitique da Família", descricao: "Para emergências", limite: 8, valor: 1000 },
    { id: 3, nome: "Xitique Empresarial", descricao: "Colaboradores da empresa", limite: 15, valor: 2000 }
  ]);

  const handleJoin = (id) => {
    alert(`Pedido de entrada enviado para o grupo ${id}`);
  };

  const handleView = (id) => {
    alert(`Visualizar detalhes do grupo ${id}`);
  };

  return (
    <MainLayout>
    <div className="container mt-4">
      <h4 className="mb-4">Grupos de Xitique</h4>
      <div className="row">
        {grupos.map((g) => (
          <GroupCard 
            key={g.id} 
            grupo={g} 
            onJoin={handleJoin} 
            onView={handleView} 
          />
        ))}
      </div>
    </div>
    </MainLayout>
  );
};

export default GruposPage;
