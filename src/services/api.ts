import axios from 'axios'

const api = axios.create({
  baseURL: "http://localhost:8080" // ajuste conforme seu backend
})

// Tipos
export type Matricula = {
  id?: number // opcional, só existe após criar
  alunoId: number
  cursoId: number
  dataMatricula: string
  valorPago: number
}

export type AlunoProps = {
  id?: number
  nome: string
  email: string
  dataNascimento: string
  matriculas?: Matricula[]
}

export type Curso = {
  id?: number
  titulo: string
  descricao: string
  cargaHoraria: number
  matriculas?: Matricula[]
}

// ALUNOS
export const listarAlunos = () => api.get("/aluno/listar")
export const mostrarAluno = (id: number) => api.get(`/aluno/mostrar/${id}`)
export const salvarAluno = (aluno: AlunoProps) => api.post("/aluno/salvar", aluno, { headers: { "Content-Type": "application/json" } })
export const atualizarAluno = (id: number, aluno: AlunoProps) => api.put(`/aluno/atualizar/${id}`, aluno, { headers: { "Content-Type": "application/json" } })
export const deletarAluno = (id: number) => api.delete(`/aluno/deletar/${id}`)
export const pesquisarAlunos = (termo: string) => api.get(`/aluno/pesquisar?termo=${encodeURIComponent(termo)}`)

// CURSOS
export const listarCursos = () => api.get("/cursos/listar")
export const pesquisarCursos = (termo: string) => api.get(`/cursos/pesquisar?termo=${encodeURIComponent(termo)}`)
export const salvarCurso = (curso: Curso) => api.post("/cursos/salvar", curso)
export const atualizarCurso = (id: number, curso: Curso) => api.put(`/cursos/atualizar/${id}`, curso)
export const deletarCurso = (id: number) => api.delete(`/cursos/deletar/${id}`)

// MATRÍCULAS

export type MatriculaCreate = {
  alunoId: number;      // ID do aluno
  cursoId: number;      // ID do curso
  dataMatricula: string; // yyyy-MM-dd
  valorPago: number;
};


export const listarMatriculas = () => api.get("/matricula/listar")
export const mostrarMatricula = (id: number) => api.get(`/matricula/mostrar/${id}`)

// services/api.ts
export const criarMatricula = async (matriculaData: any) => {
  const response = await api.post('/matricula/salvar', matriculaData, {
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return response.data;
};

export const atualizarMatricula = (id: number, dados: Partial<Matricula>) => api.put(`/matricula/atualizar/${id}`, dados)

export const deletarMatricula = (id: number) => api.delete(`/matricula/deletar/${id}`)
export const pesquisarMatriculas = (termo: string) => api.get(`/matricula/pesquisar?termo=${encodeURIComponent(termo)}`)
