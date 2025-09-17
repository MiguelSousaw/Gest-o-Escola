// src/pages/matriculas/createMatricula.tsx
import { useContext, useState, useEffect } from "react";
import { UserContext } from "../../../contexts/user";
import { Identife } from "../../../components/identife";
import styles from './createMatricula.module.css';
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import {
  listarAlunos,
  listarCursos,
  criarMatricula,
  type AlunoProps,
  type Curso,
} from "../../../services/api";

export function CreateMatricula() {
  const navigate = useNavigate();
  const { matriculasCount, setMatriculasCount } = useContext(UserContext);

  const [alunos, setAlunos] = useState<AlunoProps[]>([]);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [alunoId, setAlunoId] = useState<number | "">("");
  const [cursoId, setCursoId] = useState<number | "">("");
  const [dataMatricula, setDataMatricula] = useState<string>("");
  const [valorPago, setValorPago] = useState<string>(""); // armazenar como string

  useEffect(() => {
    async function fetchData() {
      try {
        const alunosResponse = await listarAlunos();
        const cursosResponse = await listarCursos();
        setAlunos(alunosResponse.data);
        setCursos(cursosResponse.data);
      } catch (error) {
        console.error("Erro ao buscar alunos ou cursos:", error);
        toast.error("Erro ao carregar alunos ou cursos.");
      }
    }
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!alunoId || !cursoId || !dataMatricula || valorPago.trim() === "") {
      toast.error("Preencha todos os campos.");
      return;
    }

    const valorPagoNumber = parseFloat(valorPago);
    if (isNaN(valorPagoNumber)) {
      toast.error("Valor pago inválido");
      return;
    }

    const matriculaData = {
      alunoId: Number(alunoId),
      cursoId: Number(cursoId),
      dataMatricula,
      valorPago: valorPagoNumber, // envia como número real
    };

    console.log("Dados da matrícula:", matriculaData);

    try {
      await criarMatricula(matriculaData);
      setMatriculasCount(matriculasCount + 1);
      toast.success("Matrícula criada com sucesso");
      navigate("/matriculas");
    } catch (error: any) {
      console.error("Erro ao criar matrícula:", error.response?.data || error.message);
      toast.error("Erro ao criar matrícula. Verifique os campos.");
    }
  };

  return (
    <div>
      <Identife quantidadeMatriculas={matriculasCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Criar Matrícula</h1>
            <h2>Preencha todos os dados da matrícula</h2>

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
                onChange={(e) => setValorPago(e.target.value)}
                min={0}
                step={0.01}
              />
            </div>

            <button type="submit" className={styles.submitButton}>
              Criar Matrícula
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
