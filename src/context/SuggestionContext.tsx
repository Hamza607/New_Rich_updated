// import React, {
//   createContext,
//   useState,
//   useEffect,
//   ReactNode,
//   useContext,
// } from "react";
// import { suggestionService } from "../services/SuggestionService";

// interface Suggestion {
//   id: number;
//   title: string;
//   body: string;
// }
// interface SuggestionUser {
//   id: number;
//   title: string;
//   body: string;
// }

// interface SuggestionContextType {
//   Suggestion: Suggestion[];
//   suggestionUser: SuggestionUser[];
//   loading: boolean;
//   error: Error | null;
// }

// const defaultValue: SuggestionContextType = {
//   Suggestion: [],
//   suggestionUser: [],
//   loading: true,
//   error: null,
// };

// export const SuggestionContext =
//   createContext<SuggestionContextType>(defaultValue);

// interface SuggestionProviderProps {
//   children: ReactNode;
// }

// export const SuggestionProvider: React.FC<SuggestionProviderProps> = ({
//   children,
// }) => {
//   const [Suggestion, setSuggestion] = useState<Suggestion[]>([]);
//   const [suggestionUser, setSuggestionUser] = useState<Suggestion[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<Error | null>(null);

//   const fetchSuggestion = async () => {
//     try {
//       const data = await suggestionService.getSuggestion();
//       setSuggestion(data);
//       console.log("Suggestion collected successfully ", data);
//     } catch (err: any) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   const fetchSuggestionUser = async () => {
//     try {
//       const data = await suggestionService.getSuggestionUser();
//       setSuggestionUser(data);
//       console.log("getSuggestionUser collected successfully ", data);
//     } catch (err: any) {
//       // setError(err);
//     } finally {
//       // setLoading(false);
//     }
//   };
//   useEffect(() => {
//     fetchSuggestion();
//     fetchSuggestionUser();
//   }, []);

//   return (
//     <SuggestionContext.Provider
//       value={{ Suggestion, suggestionUser, loading, error }}
//     >
//       {children}
//     </SuggestionContext.Provider>
//   );
// };

// export const useSuggestion = (): SuggestionContextType => {
//   const context = useContext(SuggestionContext);
//   if (!context) {
//     throw new Error("useSuggestion must be used within an AuthProvider");
//   }
//   return context;
// };
