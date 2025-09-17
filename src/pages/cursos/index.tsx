import { useState, useEffect, useContext } from "react";
import { listarCursos, deletarCurso, pesquisarCursos, type Curso } from "../../services/api";
import { Identife } from "../../components/identife";
import styles from "./curso.module.css";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../contexts/user";
import { BiSearch } from "react-icons/bi";

export function Cursos() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [termo, setTermo] = useState("");
  const navigate = useNavigate();
  const { setCursosCount, cursosCount } = useContext(UserContext); // podemos usar o mesmo contador global

  async function fetchCursos() {
    try {
      const res = await listarCursos();
      setCursos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    try {
      if (!termo.trim()) return fetchCursos();
      const res = await pesquisarCursos(termo);
      setCursos(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Deseja deletar este curso?")) return;
    try {
      await deletarCurso(id);
      setCursos(cursos.filter(c => c.id !== id));
      setCursosCount(cursosCount - 1); // atualiza o contador global
    } catch (err) {
      console.error(err);
    }
  }

  function createCurso() {
    navigate("/cursos/criar");
  }

  useEffect(()=>{
    fetchCursos();
  }, []);

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <Identife/>
      <section className={styles.container}>
        <h1>Lista de Cursos</h1>
        <div className={styles.searchContainer}>
          <input value={termo} onChange={e => setTermo(e.target.value)} placeholder="Buscar curso..." />
          <button onClick={handleSearch}><BiSearch size={35} /></button>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Descrição</th>
              <th>Carga Horária</th>
              <th>Funções</th>
            </tr>
          </thead>
          <tbody>
            {cursos.map(curso => (
              <tr key={curso.id}>
                <td data-label="ID">{curso.id}</td>
                <td data-label="Título">{curso.titulo}</td>
                <td data-label="Descrição">{curso.descricao}</td>
                <td data-label="Carga Horária">{curso.cargaHoraria}</td>
                <td data-label="Funções">
                  <button onClick={() => navigate(`/cursos/editar/${curso.id}`)}>Editar</button>
                  <button onClick={() => handleDelete(curso.id!)}>Deletar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <button className={styles.button} onClick={createCurso}>Criar Curso</button>
    </div>
  );
}
