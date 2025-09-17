import { useContext } from "react";
import styles from './identife.module.css';
import { UserContext } from "../../contexts/user";
import { BiUser } from 'react-icons/bi';
import { useNavigate } from "react-router-dom";


interface IdentifeProps{
  quantidadeAlunos?: number;
  quantidadeCursos?: number;
  quantidadeMatriculas?: number;
}

export function Identife({ }: IdentifeProps) {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();
  const { cursosCount, alunosCount, matriculasCount } = useContext(UserContext);

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  // Se user ainda não carregou, mostra carregando
  if (!user) return <div>Carregando...</div>;

  return (
    <div className={styles.main}>
      <section className={styles.container}>
        <div>
            <div className={styles.cabecalho}>
              <BiUser size={60} color="white" />
              <h2 className={styles.usuario}>{user.nome}</h2>
            </div>
            <h3 className={styles.infos}>{user.email}</h3>
            <h3 className={styles.infos}>Idade: {user.idade}</h3>
            <button className={styles.button} onClick={handleLogout}>Sair</button>
        </div>
        <div className={styles.quantidade}>
            <p>Cursos: {cursosCount}</p>
            <p>Alunos: {alunosCount} </p>
            <p>Matriculas: {matriculasCount}</p>
        </div>
      </section>
    </div>
  );
}
