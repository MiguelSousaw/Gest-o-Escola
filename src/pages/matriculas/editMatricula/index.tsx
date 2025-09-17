// src/pages/matriculas/editMatricula.tsx
import { useParams, useNavigate } from "react-router-dom";
import { Identife } from "../../../components/identife";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/user";
import styles from "./editMatricula.module.css";
import { toast } from "react-hot-toast";

import {
  listarAlunos,
  listarCursos,
  mostrarMatricula,
  atualizarMatricula,
  type AlunoProps,
  type Curso,
} from "../../../services/api";

export function EditMatricula() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { matriculasCount } = useContext(UserContext);

  const [alunos, setAlunos] = useState<AlunoProps[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [alunoId, setAlunoId] = useState<number | "">("");
  const [cursoId, setCursoId] = useState<number | "">("");
  const [dataMatricula, setDataMatricula] = useState<string>("");
  const [valorPago, setValorPago] = useState<number | "">("");

  // Buscar alunos e cursos
  useEffect(() => {
    async function fetchOptions() {
      try {
        const alunosRes = await listarAlunos();
        const cursosRes = await listarCursos();
        setAlunos(alunosRes.data);
        setCursos(cursosRes.data);
      } catch (error) {
        console.error("Erro ao carregar opções:", error);
        toast.error("Erro ao carregar alunos ou cursos");
      }
    }
    fetchOptions();
  }, []);

  // Buscar matrícula específica
  useEffect(() => {
    async function fetchMatricula() {
      if (!id) return;
      try {
        const res = await mostrarMatricula(Number(id));
        const matricula = res.data;

        // Preenche os selects e inputs
        setAlunoId(matricula.alunoId ?? "");
        setCursoId(matricula.cursoId ?? "");
        setDataMatricula(matricula.dataMatricula ?? "");
        setValorPago(matricula.valorPago ?? "");
      } catch (error) {
        console.error("Erro ao buscar matrícula:", error);
        toast.error("Matrícula não encontrada");
        navigate("/matriculas");
      }
    }
    fetchMatricula();
  }, [id, navigate]);

  // Submissão do formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id || !alunoId || !cursoId || !dataMatricula || valorPago === "") {
      toast.error("Preencha todos os campos");
      return;
    }

    const valorPagoNumber = Number(valorPago);
    if (isNaN(valorPagoNumber)) {
      toast.error("Valor pago inválido");
      return;
    }

    const updatedData = {
      alunoId: Number(alunoId),
      cursoId: Number(cursoId),
      dataMatricula,
      valorPago: valorPagoNumber, // envia como número
    };

    try {
      await atualizarMatricula(Number(id), updatedData);
      toast.success("Matrícula atualizada com sucesso!");
      navigate("/matriculas");
    } catch (error: any) {
      console.error("Erro ao atualizar matrícula:", error.response?.data || error.message);
      toast.error("Erro ao atualizar matrícula. Verifique os campos.");
    }
  };

  return (
    <div>
      <Identife quantidadeMatriculas={matriculasCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Editar Matrícula</h1>
            <h2>Altere os dados da matrícula de ID ({id})</h2>

            <div className={styles.inputGroup}>
              <select
                required
                value={alunoId}
                onChange={(e) => setAlunoId(Number(e.target.value))}
              >
                <option value="">Selecione o aluno</option>
                {alunos.map((a: any) => (
                  <option key={a.id} value={a.id}>
                    {a.nome} ({a.email})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.inputGroup}>
              <select
                required
                value={cursoId}
                onChange={(e) => setCursoId(Number(e.target.value))}
              >
                <option value="">Selecione o curso</option>
                {cursos.map((c: any) => (
                  <option key={c.id} value={c.id}>
                    {c.titulo} (CH: {c.cargaHoraria}h)
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.inputGroup}>
              <input
                type="date"
                required
                value={dataMatricula}
                onChange={(e) => setDataMatricula(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="number"
                required
                placeholder="Valor pago"
                value={valorPago}
                onChange={(e) =>
                  setValorPago(e.target.value === "" ? "" : Number(e.target.value))
                }
                min={0}
                step={0.01}
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Atualizar Matrícula
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
