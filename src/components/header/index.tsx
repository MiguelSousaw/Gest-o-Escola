
import './header.module.css'
import { Link } from 'react-router-dom'
import {BiHome} from 'react-icons/bi'
export function Header(){
    return(
        <header>
            <Link to={'/'}>
                <BiHome size={40}/>
            </Link>
            <div>
                <ul>
                    <Link to={'/alunos'}>Alunos</Link>
                    <Link to={'/cursos'}>Cursos</Link>
                    <Link to={'/matriculas'}>Matriculas</Link>
                </ul>
            </div>
        </header>
    )
}