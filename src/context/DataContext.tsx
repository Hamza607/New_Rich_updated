import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { suggestionService } from "../services/SuggestionService";
import { userSettingService } from "../services/UserSettingService";
import { useAuth } from "./AuthContext";

interface DataContextType {
  suggestionData: any[];
  topTrendsData: any[];
  plansData: any[];
  fetchSuggestion: () => Promise<void>;
  handleFetchPlans: () => Promise<void>;
  loading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const DataContextProvider: React.FC<AuthProviderProps> = ({
  children,
}) => {
  const [suggestionData, setSuggestionData] = useState<any[]>(() => {
    const storedData = sessionStorage.getItem("suggestionData");
    return storedData ? JSON.parse(storedData) : [];
  });
  const [topTrendsData, setTopTrendsData] = useState<any[]>(() => {
    const storedData = sessionStorage.getItem("topTrendsData");
    return storedData ? JSON.parse(storedData) : [];
  });
  const [plansData, setPlansData] = useState<any[]>(() => {
    const storedData = sessionStorage.getItem("plansData");
    return storedData ? JSON.parse(storedData) : [];
  });
  console.log("🚀 ~ DataContextProvider ~ plansData:", plansData)
  const [loading, setLoading] = useState<boolean>(true);
  const { currentUser } = useAuth();

  const handleFetchPlans = async () => {
    try {
      const response = await userSettingService.handleMembershipPlans();
      setPlansData(response);
      sessionStorage.setItem("plansData", JSON.stringify(response));
      return response;
    } catch (error) {
      console.error("Error fetching membership plans:", error);
    }
  };

  const fetchSuggestion = async () => {
    try {
      const response = await suggestionService.getSuggestion();
      const suggestions = response.data.suggestions;
      const trending = response.data.trending;

      setSuggestionData(suggestions);
      setTopTrendsData(trending);

      // Store in sessionStorage
      sessionStorage.setItem("suggestionData", JSON.stringify(suggestions));
      sessionStorage.setItem("topTrendsData", JSON.stringify(trending));
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    }
  };

  useEffect(() => {
    if (currentUser) {
      const fetchData = async () => {
        setLoading(true);
        const storedSuggestionData = sessionStorage.getItem("suggestionData");
        const storedTopTrendsData = sessionStorage.getItem("topTrendsData");

        if (!storedSuggestionData || !storedTopTrendsData) {
          await fetchSuggestion();
        }
        setLoading(false);
      };
      fetchData();
      const storedPlansData = sessionStorage.getItem("plansData");
      if (!storedPlansData) {
        handleFetchPlans();
      }
    }
  }, [currentUser]);

  // useEffect(() => {
  //   if (currentUser) {
  //     handleFetchPlans();
  //   }
  // }, []);

  // useEffect(() => {
  //   const storedPlansData = sessionStorage.getItem("plansData");
  //   if (!storedPlansData) {
  //     handleFetchPlans();
  //   }
  // }, []);

  return (
    <DataContext.Provider
      value={{
        suggestionData,
        topTrendsData,
        fetchSuggestion,
        loading,
        handleFetchPlans,
        plansData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useDataContext = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useDataContext must be used within an AuthProvider");
  }
  return context;
};
