import MainLayout from "../../components/Layout/MainLayout";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";

export default function Perfil() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <h1>Perfil</h1>
      <p>Informações do usuário...</p>
      <Button onClick={() => navigate("/home")}>Voltar para Home</Button>
    </MainLayout>
  );
}
