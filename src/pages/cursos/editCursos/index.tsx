import { useParams, useNavigate } from "react-router-dom";
import { Identife } from "../../../components/identife";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/user";
import styles from "./editCursos.module.css";
import { atualizarCurso, listarCursos } from "../../../services/api";
import { toast } from "react-hot-toast";

export function EditCurso() {
  const { id } = useParams();
  const { cursosCount } = useContext(UserContext);
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [cargaHoraria, setCargaHoraria] = useState("");

  async function fetchCurso() {
    if (!id) return;
    try {
      const response = await listarCursos();
      const curso = response.data.find((c: { id: number }) => c.id === Number(id));
      if (curso) {
        setNome(curso.titulo);
        setDescricao(curso.descricao);
        setCargaHoraria(String(curso.cargaHoraria));
      } else {
        toast.error("Curso não encontrado");
        navigate("/cursos");
      }
    } catch (error: any) {
      console.error("Erro ao buscar curso:", error.response?.data || error.message);
      toast.error("Erro ao buscar curso");
    }
  }

  useEffect(() => {
    fetchCurso();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;

    const cursoAtualizado = {
      titulo: nome.trim(),
      descricao: descricao.trim(),
      cargaHoraria: Number(cargaHoraria),
    };

    try {
      await atualizarCurso(Number(id), cursoAtualizado);
      toast.success("Curso atualizado com sucesso!");
      navigate("/cursos");
    } catch (error: any) {
      console.error("Erro ao atualizar curso:", error.response?.data || error.message);
      toast.error("Erro ao atualizar curso. Verifique os campos e tente novamente.");
    }
  }

  return (
    <div>
      <Identife quantidadeCursos={cursosCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Editar Curso</h1>
            <h2>Altere os dados do curso de ID ({id})</h2>

            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Nome"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
                <input type="text" placeholder="Descrição" required value={descricao} onChange={(e) => setDescricao(e.target.value)} />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="number"
                placeholder="Carga Horária"
                required
                value={cargaHoraria}
                onChange={(e) => setCargaHoraria(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Atualizar
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
