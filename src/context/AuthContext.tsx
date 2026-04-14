import { useReducer } from "react";
import type { ReactNode } from "react";
import type { User, Role } from "../types";
import {
  AuthContext,
  type AuthState,
  type AuthAction,
} from "./AuthContextValue";

const initialState: AuthState = {
  user: null,
  role: null,
  token: null,
  isAuthenticated: false,
};

// reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };
    case "LOGIN":
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
      };
    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
};

// provider

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const setRole = (role: Role) => {
    dispatch({ type: "SET_ROLE", payload: role });
  };
  const login = (user: User, token: string) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    dispatch({ type: "LOGIN", payload: { user, token } });
  };
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch({ type: "LOGOUT" });
  };
  return (
    <AuthContext.Provider value={{ state, setRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
