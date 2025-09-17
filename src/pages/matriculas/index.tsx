import { useState, useEffect, useContext } from "react";
import {
  listarMatriculas,
  deletarMatricula,
  pesquisarMatriculas,
} from "../../services/api";
import { Identife } from "../../components/identife";
import styles from "./matriculas.module.css";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../contexts/user";
import { BiSearch } from "react-icons/bi";

// Tipos
export type Aluno = {
  id: number;
  nome: string;
};

export type Curso = {
  id: number;
  nome: string;
};

export type Matricula = {
  id: number;
  dataMatricula: string;
  valorPago: number;
  aluno: Aluno;
  curso: Curso;
};

// Formata datas vindas do Grails
export function formatData(data: string | undefined): string {
  if (!data) return "Data inválida";
  const d = new Date(data.replace(" ", "T"));
  if (isNaN(d.getTime())) return "Data inválida";
  return `${d.getDate().toString().padStart(2, "0")}/${
    (d.getMonth() + 1).toString().padStart(2, "0")
  }/${d.getFullYear()}`;
}

export function Matriculas() {
  const [matriculas, setMatriculas] = useState<Matricula[]>([]);
  const [loading, setLoading] = useState(true);
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 768);
  const [termo, setTermo] = useState("");
  const navigate = useNavigate();
  const { setMatriculasCount, matriculasCount } = useContext(UserContext);

  // Ajusta largura da tela
  useEffect(() => {
    const handleResize = () => setIsWideScreen(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Busca matrículas
  async function fetchMatriculas() {
    try {
      const response = await listarMatriculas();
      setMatriculas(response.data);
      setMatriculasCount(response.data.length);
    } catch (error) {
      console.error("Erro ao buscar matrículas:", error);
    } finally {
      setLoading(false);
    }
  }

  // Pesquisa
  async function handleSearch() {
    try {
      if (!termo.trim()) {
        fetchMatriculas();
        return;
      }
      const response = await pesquisarMatriculas(termo);
      setMatriculas(response.data);
    } catch (error) {
      console.error("Erro ao pesquisar matrículas:", error);
    }
  }

  // Deletar
  async function handleDelete(id: number) {
    if (!confirm("Tem certeza que deseja deletar esta matrícula?")) return;
    try {
      await deletarMatricula(id);
      setMatriculas(matriculas.filter((m) => m.id !== id));
      setMatriculasCount(matriculasCount - 1);
    } catch (error) {
      console.error("Erro ao deletar matrícula:", error);
    }
  }

  function createMatricula() {
    navigate("/matriculas/criar");
  }

  useEffect(() => {
    fetchMatriculas();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <Identife quantidadeMatriculas={matriculasCount} />
      <section className={styles.container}>
        <h1>Lista de Matrículas</h1>

        <div className={styles.searchContainer}>
          <input
            type="text"
            placeholder="Buscar matrícula..."
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
          />
          <button onClick={handleSearch}>
            <BiSearch size={35} />
          </button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Data</th>
              <th>Valor Pago</th>
              {isWideScreen && <th>Aluno</th>}
              {isWideScreen && <th>Curso</th>}
              <th>Funções</th>
            </tr>
          </thead>
          <tbody>
            {matriculas.map((m) => (
              <tr key={m.id}>
                <td data-label="ID">{m.id}</td>
                <td data-label="Data">{formatData(m.dataMatricula)}</td>
                <td data-label="Valor Pago">R$ {m.valorPago.toFixed(2)}</td>
                {isWideScreen && (
                  <td data-label="Aluno">
                    {m.aluno?.nome} (ID: {m.aluno?.id})
                  </td>
                )}
                {isWideScreen && (
                  <td data-label="Curso">
                    {m.curso?.nome} (ID: {m.curso?.id})
                  </td>
                )}
                <td data-label="Funções">
                  <button onClick={() => navigate(`editar/${m.id}`)}>Editar</button>
                  <button onClick={() => handleDelete(m.id)}>Deletar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <button className={styles.button} onClick={createMatricula}>
        Criar Matrícula
      </button>
    </div>
  );
}
