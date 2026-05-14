import type { ReactNode } from "react";
import { Navigate } from "react-router-dom"

type UserRole = "admin" | "user";

interface ProtectedRouteProps {
    children: ReactNode,
    allowedRoles: UserRole[];
}

const authMock = {
    isAuthenticated: true,
    user: {
        name: "Usuário Teste",
        role: "admin" as UserRole
    },
}


export function ProtectedRoute({children, allowedRoles}: ProtectedRouteProps) {

    if(!authMock.isAuthenticated) { //Vê se o usuario está autenticado com usuário
        return <Navigate to="/login" replace />
    }

    if(!allowedRoles.includes(authMock.user.role)) { //Faz a verificação de quem está Autenticando
        return <Navigate to="/unauthorized" replace />
    }

    return(
       <> </>
    );
}