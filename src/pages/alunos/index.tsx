import { useState, useEffect } from "react";
import { listarAlunos, deletarAluno, pesquisarAlunos } from "../../services/api";
import { Identife } from "../../components/identife";
import styles from "./alunos.module.css";
import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { UserContext } from "../../contexts/user";
import { BiSearch } from "react-icons/bi";

export type Matricula = {
  id: number;
};

export type Aluno = {
  id: number;
  nome: string;
  email: string;
  dataNascimento: string;
  matriculas?: Matricula[];
};

// Função para formatar datas recebidas do Grails
export function formatData(data: string | undefined): string {
  if (!data) return "Data inválida";
  const d = new Date(data.replace(" ", "T"));
  if (isNaN(d.getTime())) return "Data inválida";
  return `${d.getDate().toString().padStart(2, "0")}/${
    (d.getMonth() + 1).toString().padStart(2, "0")
  }/${d.getFullYear()}`;
}

export function Alunos() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 768);
  const [termo, setTermo] = useState(""); // estado para pesquisa
  const navigate = useNavigate();
  const { setAlunosCount, alunosCount } = useContext(UserContext);

  // Atualiza isWideScreen quando a tela é redimensionada
  useEffect(() => {
    const handleResize = () => setIsWideScreen(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Busca os alunos do backend
  async function fetchAlunos() {
    try {
      const response = await listarAlunos();
      setAlunos(response.data);
      setAlunosCount(response.data.length);
    } catch (error) {
      console.error("Erro ao buscar alunos:", error);
    } finally {
      setLoading(false);
    }
  }

  // Função de pesquisa
  async function handleSearch() {
    try {
      if (!termo.trim()) {
        fetchAlunos();
        return;
      }
      const response = await pesquisarAlunos(termo);
      setAlunos(response.data);
    } catch (error) {
      console.error("Erro ao buscar alunos:", error);
    }
  }

  // Deleta um aluno
  async function handleDelete(id: number) {
    if (!confirm("Tem certeza que deseja deletar este aluno?")) return;
    try {
      await deletarAluno(id);
      setAlunos(alunos.filter((a) => a.id !== id));
    } catch (error) {
      console.error("Erro ao deletar aluno:", error);
    }
  }

  function createAluno() {
    navigate("/alunos/criar");
  }

  useEffect(() => {
    fetchAlunos();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <Identife quantidadeAlunos={alunosCount} />
      <section className={styles.container}>
        <h1>Lista de Alunos</h1>

        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Buscar aluno..."
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />
          <button onClick={handleSearch}><BiSearch size={35} /></button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              {isWideScreen && <th>Matriculas</th>}
              <th>Data Nascimento</th>
              <th>Funções</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((aluno) => (
              <tr key={aluno.id}>
                <td data-label="ID">{aluno.id}</td>
                <td data-label="Nome">{aluno.nome}</td>
                <td data-label="Email">{aluno.email}</td>
                {isWideScreen && (
                  <td data-label="Matriculas">
                    {aluno.matriculas?.map((m) => m.id).join(", ") || ""}
                  </td>
                )}
                <td data-label="Data Nascimento">{formatData(aluno.dataNascimento)}</td>
                <td data-label="Funções">
                  <button onClick={() => navigate("editar/" + aluno.id)}>Editar</button>
                  <button onClick={() => handleDelete(aluno.id)}>Deletar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <button className={styles.button} onClick={createAluno}>Criar Aluno</button>
    </div>
  );
}
