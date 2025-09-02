import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/Layout/AuthLayout";
import Button from "../../components/Button/Button";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    navigate("/home");
  }

  return (
    <AuthLayout>
      <div className={styles.form}>
        <h1>Login</h1>
        <Button onClick={handleLogin}>Entrar</Button>
      </div>
    </AuthLayout>
  );
}
