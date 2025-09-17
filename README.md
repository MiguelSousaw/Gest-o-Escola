# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# 🎓 Sistema de Gestão Escolar

Este projeto é um **Sistema de Gestão Escolar** que oferece uma interface web moderna e intuitiva para administração de cursos, matrículas e alunos. O **front-end** foi desenvolvido em **React**, com integração completa à **API REST** para manipulação de dados em tempo real.

---

## 🚀 Tecnologias Utilizadas

### Front-end
- [React](https://reactjs.org/) com **Hooks** e **Context API**
- [React Router](https://reactrouter.com/) para navegação entre páginas
- [Axios](https://axios-http.com/) para requisições HTTP
- [TailwindCSS](https://tailwindcss.com/) para estilização responsiva
- [React Hot Toast](https://react-hot-toast.com/) para notificações

### Back-end (API)
- **Node.js / Express** ou outra tecnologia usada (ajuste aqui conforme sua API real)
- **MySQL** para persistência de dados
- Endpoints RESTful para cursos, alunos e matrículas

---

## 🖼️ Funcionalidades do Front-end

- **Autenticação de usuários** (login e logout usando Context API e Firebase/Auth se aplicável).  
- **Painel administrativo** para:
  - Criar, listar, editar e excluir **Cursos**.
  - Gerenciar **Alunos** (cadastro e atualização de informações).
  - Gerenciar **Matrículas** (vincular alunos a cursos).
- **Dashboard dinâmico** com contadores atualizados automaticamente (ex.: número de cursos).  
- Interface **responsiva** para dispositivos móveis e desktop.

---

## 🔗 Integração com a API

O front-end consome a API REST para todas as operações de dados:

| Operação            | Método | Endpoint                      | Descrição                             |
|---------------------|--------|-------------------------------|--------------------------------------|
| Listar cursos       | GET    | `/api/cursos`                 | Retorna todos os cursos              |
| Criar curso         | POST   | `/api/cursos`                 | Adiciona um novo curso               |
| Atualizar curso     | PUT    | `/api/cursos/:id`             | Atualiza os dados de um curso        |
| Deletar curso       | DELETE | `/api/cursos/:id`             | Remove um curso                      |
| Listar alunos       | GET    | `/api/alunos`                 | Retorna todos os alunos              |
| Criar matrícula     | POST   | `/api/matriculas`             | Cria vínculo entre aluno e curso     |

⚙️ **Axios** é utilizado para enviar requisições. Exemplo:
```javascript
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export const getCursos = async () => {
  const response = await axios.get(`${API_URL}/cursos`);
  return response.data;
};

