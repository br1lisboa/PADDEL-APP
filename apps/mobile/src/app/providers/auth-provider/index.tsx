import { createContext, useContext, useState } from "react";
import { UserEntity } from "../../../features/auth/domain/user.entity";
import { removeToken, saveToken } from "../../../shared/api/token-manager";
import { useQueryClient } from "@tanstack/react-query";

type SignInType = {
  userData: UserEntity;
  token: string;
};

type AuthContextType = {
  user: UserEntity | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: ({ userData, token }: SignInType) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserEntity | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const queryClient = useQueryClient();

  async function signIn({ userData, token }: SignInType) {
    try {
      await saveToken(token);
      setUser(userData);
    } catch (error) {
      console.warn(error);
    }
  }

  async function signOut() {
    try {
      await removeToken();
      queryClient.clear();
      setUser(null);
    } catch (error) {
      console.warn(error);
    }
  }

  // useEffect(() => {
  //   setIsLoading(true);
  //   try {
  //   } catch (error) {
  //   } finally {
  //     setIsLoading(false);
  //   }
  // }, []);

  return (
    <AuthContext
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext>
  );
};

export const useAuth = () => {
  const autContext = useContext(AuthContext);

  if (!autContext) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }

  return autContext;
};

export default AuthProvider;
