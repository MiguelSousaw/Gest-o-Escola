import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/layout";
import {Home} from './pages/home'
import {Alunos} from './pages/alunos'
import {Login} from './pages/login'
import {Cursos} from "./pages/cursos";
import { Matriculas } from "./pages/matriculas";
import { PrivateRoute } from "./components/PrivateRoute";
import { CreateAluno } from "./pages/alunos/createAluno";
import { EditAluno} from "./pages/alunos/editAluno";
import { CreateCurso } from "./pages/cursos/createCurso";
import { EditCurso } from "./pages/cursos/editCursos";
import { CreateMatricula } from "./pages/matriculas/createMatricula";
import { EditMatricula } from "./pages/matriculas/editMatricula";

export const router = createBrowserRouter([
    {
      element: <Layout/>,
      children: [
        {
          path: "/",
          element: <Home />
        }, 
        {
          path: "/alunos",
          element: <PrivateRoute>
            <Alunos />
          </PrivateRoute>
        }, 
        {
          path: "/login", 
          element: 
            <Login />
          
        },
        {
          path: "/cursos",
          element:<PrivateRoute> <Cursos/> </PrivateRoute>
        },
        {
          path: "/matriculas",
          element: <PrivateRoute>
            <Matriculas/>
          </PrivateRoute>
        }, 
        {
          path: "/alunos/criar",
          element: <CreateAluno/>
        },
        {
          path: "/alunos/editar/:id",
          element: <EditAluno/>
        },
        {
          path: "/cursos/criar",
          element: <CreateCurso/>
        }, 
        {
          path: "/cursos/editar/:id",
          element: <EditCurso/>
        }, 
        {
          path: "/matriculas/criar",
          element: <CreateMatricula/>
        },
        {
          path: "/matriculas/editar/:id",
          element: <PrivateRoute>
            <EditMatricula/>
          </PrivateRoute>
        }
      ]
    }
])
