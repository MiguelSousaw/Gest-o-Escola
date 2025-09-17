// src/components/PrivateRoute.tsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "../../contexts/user";
import type { ReactNode } from "react";

interface PrivateRouteProps {
  children: ReactNode;
}

export function PrivateRoute({ children }: PrivateRouteProps) {
  const { user, loading} = useContext(UserContext);

  if (loading) {
    // Enquanto o Firebase verifica o login, mostra algo neutro
    return <p>Carregando...</p>;
  }

  if (!user) {
    // Redireciona para a página de login se não estiver logado
    return <Navigate to="/" replace />;
  }

  // Renderiza o conteúdo protegido
  return <>{children}</>;
}
