import { createContext } from "react";
import type { User, Role } from "../types";

export interface AuthState {
  user: User | null;
  role: Role | null;
  token: string | null;
  isAuthenticated: boolean;
}

export type AuthAction =
  | { type: "SET_ROLE"; payload: Role }
  | { type: "LOGIN"; payload: { user: User; token: string } }
  | { type: "LOGOUT" };

export interface AuthContextType {
  state: AuthState;
  setRole: (role: Role) => void;
  login: (user: User, token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
