import { useContext, useState } from "react"
import { UserContext } from "../../../contexts/user"
import { Identife } from "../../../components/identife"
import styles from './createAluno.module.css'
import { toast } from "react-hot-toast"
import { salvarAluno, type AlunoProps } from "../../../services/api"
import { useNavigate } from "react-router-dom"

export function CreateAluno() {
  const navigate = useNavigate()
  const { alunosCount } = useContext(UserContext)

  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [dataNascimento, setDataNascimento] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const alunoData: AlunoProps = {
      nome: nome.trim(),
      email: email.trim(),
      dataNascimento, // formato YYYY-MM-DD
    }

    try {
      await salvarAluno(alunoData)
      toast.success("Aluno criado com sucesso")
      navigate("/alunos")
    } catch (error: any) {
      console.error("Erro detalhado:", error.response?.data || error.message)
      toast.error("Erro ao criar aluno. Verifique os campos e tente novamente.")
    }
  }

  return (
    <div>
      <Identife quantidadeAlunos={alunosCount} />
      <section className={styles.container}>
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit}>
            <h1>Criar Aluno</h1>
            <h2>Preencha corretamente os dados do Aluno</h2>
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

            <button type="submit" className={styles.submitButton}>Criar Aluno</button>
          </form>
        </div>
      </section>
    </div>
  )
}
