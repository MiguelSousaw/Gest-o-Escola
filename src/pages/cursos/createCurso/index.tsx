// src/pages/cursos/createCurso.tsx
import { useContext, useState } from "react";
import { UserContext } from "../../../contexts/user";
import { Identife } from "../../../components/identife";
import styles from './createCurso.module.css'; // você pode copiar o createAluno.module.css
import { toast } from "react-hot-toast";
import { salvarCurso, type Curso } from "../../../services/api";
import { useNavigate } from "react-router-dom";

export function CreateCurso() {
  const navigate = useNavigate();
  const { cursosCount, setCursosCount } = useContext(UserContext); // pode criar cursosCount se quiser

  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [cargaHoraria, setCargaHoraria] = useState<number | "">("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cursoData: Curso = {
      titulo: titulo.trim(),
      descricao: descricao.trim(),
      cargaHoraria: Number(cargaHoraria),
    };

    try {
      await salvarCurso(cursoData);
      setCursosCount(cursosCount + 1); // atualiza o contador global
      toast.success("Curso criado com sucesso");
      navigate("/cursos"); // redireciona para a lista de cursos
    } catch (error: any) {
      console.error("Erro detalhado:", error.response?.data || error.message);
      toast.error("Erro ao criar curso. Verifique os campos e tente novamente.");
    }
  };

  return (
    <div>
      <Identife quantidadeCursos={cursosCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Criar Curso</h1>
            <h2>Preencha corretamente os dados do Curso</h2>

            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Título"
                required
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Descrição"
                required
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="number"
                placeholder="Carga Horária (em horas)"
                required
                value={cargaHoraria}
                onChange={(e) => setCargaHoraria(e.target.value === "" ? "" : Number(e.target.value))}
                min={1}
              />
            </div>

            <button type="submit" className={styles.submitButton}>Criar Curso</button>
          </form>
        </div>
      </section>
    </div>
  );
}
