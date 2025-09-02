import MainLayout from "../../components/Layout/MainLayout";
import Button from "../../components/Button/Button";
import { Detail } from "../../components/Details/Detail";
import { useNavigate } from "react-router-dom"; 
import UserForm from "../../components/UserForm/UserForm";
import ChartPlaceholder from "../../components/ChartPlaceholder/ChartPlaceholder";
import UsersTable from "../../components/UsersTable/UsersTable";
import InfoCard from "../../components/InfoCards/InfoCard";
import { useState } from "react";

export default function Home() {
    const [users, setUsers] = useState([
    { nome: "Ana", numero: "123", bairro: "Centro" },
    { nome: "Bruno", numero: "456", bairro: "Zona Sul" },
    { nome: "Carla", numero: "789", bairro: "Norte" },
  ]);
  const navigate = useNavigate();

  return (
        <MainLayout>
          
           <div style={{ display: "flex", marginTop: "80px" }}>
        <InfoCard title="Valor a Receber" value={users.length} />
        <InfoCard title="Próximo Levantamento" value={5} />
        <InfoCard title="Contribuições Pendentes" value={12} />           
      </div>

    <div style={{display:"flex", marginTop:"10px"}}>
      <InfoCard title="Contribuições Feitas" value={12} />        
        <InfoCard title="Gastos Realizados" value={12} />        
        <InfoCard title="Despesas Planeadas" value={12} />
    </div>

      {/* <ChartPlaceholder /> */}
       {/* <h2 style={{ marginTop: "30px" }}>Cadastrar Novo Usuário</h2>
      <UserForm />
        <h2 style={{ marginTop: "30px" }}>Usuários Recentes</h2>
      <UsersTable users={users} /> */}
          {/* <Button onClick={() => navigate("/perfil")}>Ir para Perfil</Button> */}
        </MainLayout>
  );
}
