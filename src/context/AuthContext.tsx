import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { authService } from "../services/AuthService";
// import success from "../assets/images/success.png";
// import { CommonNotification } from "../components/CommonNotifications/CommonNotification";

interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: any;
  currentUser: any | null;
  setCurrentUser: any | null;
  login: (email: string, password: string, is_auto_login?: boolean) => Promise<void>;
  logout: () => void;
  interest: [] | any;
  loading: any;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [interest, setInterest] = useState<[] | null>([]);
  const [loading, setLoading] = useState<boolean>(true); // Added loading state

  const login = async (email: string, password: string, is_auto_login?: boolean): Promise<void> => {
    try {
      const { currentUser } = await authService.login(email, password, is_auto_login ?? false);
      setIsAuthenticated(true);
      setCurrentUser(currentUser); // Store the currentUser data in state

      // Persist currentUser to localStorage
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      // CommonNotification({
      //   title: "Login Successfully",
      //   message: "User has been logged in",
      //   iconSrc: success,
      //   color: "green",
      // });
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const logout = async () => {
    try {
      const response = await authService.logout();
      setIsAuthenticated(false);
      setCurrentUser(null);
      // Clear session storage
      sessionStorage.removeItem("suggestionData");
      sessionStorage.removeItem("topTrendsData");
      sessionStorage.removeItem("plansData");

      return response;
    } catch (error: any) {
      if (error.status === 401) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("currentUser");
        // Also clear session storage on 401 error
        sessionStorage.removeItem("suggestionData");
        sessionStorage.removeItem("topTrendsData");
        sessionStorage.removeItem("plansData");
      }
    }
  };

  useEffect(() => {
    // On initial load, check for currentUser in localStorage
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setLoading(false); // Set loading to false after checking
  }, []);

  const getInterestData = async () => {
    try {
      const result = await authService.getInterest();
      setInterest(result);
    } catch (error) {
      console.error("Failed to fetch interests:", error);
    }
  };

  useEffect(() => {
    getInterestData();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        interest,
        currentUser,
        setCurrentUser,
        login,
        logout,
        loading,
      }}
    >
      {loading ? null : children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
