import { useContext, useState } from "react";
import { UserContext } from '../../contexts/user';
import { useNavigate } from "react-router-dom";
import styles from './login.module.css';
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

export function Login() {
  const { login } = useContext(UserContext);

  const [senha, setSenha] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    try {
      // Apenas email e senha
      await login(email, senha);
      toast.success("Bem-vindo ao banco escola!");
      navigate('/alunos');
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        toast.error("Email não cadastrado!");
        navigate('/');
      } else if (error.code === "auth/wrong-password") {
        toast.error("Senha incorreta!");
      } else {
        console.error(error);
      }
    }
  }

  return (
    <div className={styles.div}>
      <section className={styles.container}>
        <h1>Login</h1>
        <p>Estávamos esperando você!</p>

        <input
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          name="senha"
          id="senha"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button onClick={handleLogin}>Entrar</button>
        <p className={styles.cadastrotext}>
          Não possuo cadastro | <Link to="/" className={styles.linkcadastro}>Cadastro</Link>
        </p>
      </section>
    </div>
  );
}
