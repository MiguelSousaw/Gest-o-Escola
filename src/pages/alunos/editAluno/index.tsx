import { useParams, useNavigate } from "react-router-dom";
import { Identife } from "../../../components/identife";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/user";
import styles from "./editAluno.module.css";
import { atualizarAluno, listarAlunos } from "../../../services/api";
import { toast } from "react-hot-toast";

export function EditAluno() {
  const { id } = useParams();
  const { alunosCount } = useContext(UserContext);
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  // Busca aluno específico usando listar + find
  async function fetchAluno() {
    if (!id) return;
    try {
      const response = await listarAlunos();
      const aluno = response.data.find((a: { id: number }) => a.id === Number(id));
      if (aluno) {
        setNome(aluno.nome);
        setEmail(aluno.email);
        // Converte a data para o formato yyyy-MM-dd
        const date = new Date(aluno.dataNascimento);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");
        setDataNascimento(`${yyyy}-${mm}-${dd}`);
      } else {
        toast.error("Aluno não encontrado");
        navigate("/alunos");
      }
    } catch (error: any) {
      console.error("Erro ao buscar aluno:", error.response?.data || error.message);
      toast.error("Erro ao buscar aluno");
    }
  }

  useEffect(() => {
    fetchAluno();
  }, [id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!id) return;

    const alunoAtualizado = {
      nome: nome.trim(),
      email: email.trim(),
      dataNascimento: dataNascimento.trim(),
    };

    try {
      await atualizarAluno(Number(id), alunoAtualizado);
      toast.success("Aluno atualizado com sucesso!");
      navigate("/alunos");
    } catch (error: any) {
      console.error("Erro ao atualizar aluno:", error.response?.data || error.message);
      toast.error("Erro ao atualizar aluno. Verifique os campos e tente novamente.");
    }
  }

  return (
    <div>
      <Identife quantidadeAlunos={alunosCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Editar Aluno</h1>
            <h2>Altere os dados do aluno de ID ({id})</h2>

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
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.inputGroup}>
              <input
                type="date"
                placeholder="Data de Nascimento"
                required
                value={dataNascimento}
                onChange={(e) => setDataNascimento(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.submitButton}>Atualizar</button>
          </form>
        </div>
      </section>
    </div>
  );
}
