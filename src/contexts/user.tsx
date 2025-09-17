import { createContext, useEffect, useState, type ReactNode } from "react";
import { auth, db } from "../firebase/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  updateProfile
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { toast } from "react-hot-toast";
import { listarAlunos, listarCursos, listarMatriculas } from "../services/api"; // adicione listarMatriculas

type userData = {
  nome: string;
  idade: number;
  email: string;
};

type ContextDataProps = {
  user: userData | null;
  register: (nome: string, idade: number, email: string, senha: string) => Promise<void>;
  login: (email: string, senha: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;

  alunosCount: number;
  setAlunosCount: (count: number) => void;

  cursosCount: number;
  setCursosCount: (count: number) => void;

  matriculasCount: number;
  setMatriculasCount: (count: number) => void;
};

export const UserContext = createContext({} as ContextDataProps);

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [user, setUser] = useState<userData | null>(null);
  const [loading, setLoading] = useState(true);
  const [alunosCount, setAlunosCount] = useState(0);
  const [cursosCount, setCursosCount] = useState(0);
  const [matriculasCount, setMatriculasCount] = useState(0);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const docRef = doc(db, "users", firebaseUser.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setUser({
            nome: data.nome,
            idade: data.idade,
            email: data.email
          });
        } else {
          setUser({
            nome: firebaseUser.displayName || "",
            idade: 0,
            email: firebaseUser.email!
          });
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Busca contadores iniciais do backend
  useEffect(() => {
    async function fetchCounts() {
      try {
        const [alunosRes, cursosRes, matriculasRes] = await Promise.all([
          listarAlunos(),
          listarCursos(),
          listarMatriculas()
        ]);
        setAlunosCount(alunosRes.data.length);
        setCursosCount(cursosRes.data.length);
        setMatriculasCount(matriculasRes.data.length);
      } catch (error) {
        console.error("Erro ao buscar contadores:", error);
      }
    }
    fetchCounts();
  }, []);

  async function register(nome: string, idade: number, email: string, senha: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      await updateProfile(userCredential.user, { displayName: nome });

      await setDoc(doc(db, "users", userCredential.user.uid), {
        nome,
        idade,
        email
      });

      setUser({ nome, idade, email });
      toast.success("Cadastro realizado com sucesso");
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        toast.error("Esse email já foi cadastrado");
      } else {
        console.error(error);
        toast.error("Erro no cadastro!");
      }
    }
  }

  async function login(email: string, senha: string) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      const docRef = doc(db, "users", userCredential.user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setUser({
          nome: data.nome,
          idade: data.idade,
          email: data.email
        });
      } else {
        setUser({
          nome: userCredential.user.displayName || "",
          idade: 0,
          email: userCredential.user.email!
        });
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Erro no login!");
      throw error;
    }
  }

  async function logout() {
    await signOut(auth);
    setUser(null);
  }

  return (
    <UserContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        loading,
        alunosCount,
        setAlunosCount,
        cursosCount,
        setCursosCount,
        matriculasCount,
        setMatriculasCount
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
