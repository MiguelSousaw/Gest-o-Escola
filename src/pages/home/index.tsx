import { useContext, useState } from "react"
import {UserContext} from '../../contexts/user'
import styles from './home.module.css'
import {Link, useNavigate} from 'react-router-dom'
import { toast } from "react-hot-toast";

export function Home(){
    const {register} = useContext(UserContext)
    const navigate = useNavigate()

    const [senha, setSenha] = useState("")
    const [nome, setNome] = useState("")
    const [idade, setIdade] = useState(0)
    const [email, setEmail] = useState("")

    async function handleRegister(){
        try {
            await register(nome, idade, email, senha);
            navigate("/alunos")
        } catch (error: any) {
            if (error.code === "auth/email-already-in-use") {
                toast.error("Este email já está cadastrado!");
            } else {
                console.error(error);
                toast.error("Erro no cadastro!");
            }
        }

        setEmail("")
        setSenha("")
    }
    return(
        <div className={styles.div}>
            <section className={styles.container}>
                <h1>Seja bem vindo</h1>
                <p>Acesso Banco Escola</p>

                <input type="text" placeholder="Digite seu nome" 
                value={nome}
                onChange={(e) => setNome(e.target.value)} required/>

                <input type="number" placeholder="Digite sua idade"
                value={idade}
                onChange={(e) => setIdade(Number(e.target.value))} required
                />

                <input type="email" placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} required
                />

                <input type="password" name="senha" id="senha" 
                placeholder="Senha"
                value={senha}
                onChange={(e)=> setSenha(e.target.value)} required
                />

                <button onClick={handleRegister}>Cadastrar</button>
                <p className={styles.logintext}>Já possuo cadastro | <Link to="/login" className={styles.linkLogin}>Log-in</Link></p>
            </section>
        </div>
    )
}