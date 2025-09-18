// import React, {
//   createContext,
//   useState,
//   useEffect,
//   ReactNode,
//   useContext,
// } from "react";
// import { feedService } from "../services/FeedService";

// interface Feed {
//   id: number;
//   title: string;
//   body: string;
// }

// interface FeedContextType {
//   feed: Feed[];
//   loading: boolean;
//   error: Error | null;
// }

// const defaultValue: FeedContextType = {
//   feed: [],
//   loading: true,
//   error: null,
// };

// export const FeedContext = createContext<FeedContextType>(defaultValue);

// interface FeedProviderProps {
//   children: ReactNode;
// }

// export const FeedProvider: React.FC<FeedProviderProps> = ({ children }) => {
//   const [feed, setFeed] = useState<Feed[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<Error | null>(null);

//   const fetchFeed = async () => {
//     try {
//       const data = await feedService.getFeed();
//       setFeed(data);
//       console.log("feed collected successfully ", data);
//     } catch (err: any) {
//       setError(err);
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     fetchFeed();
//   }, []);

//   return (
//     <FeedContext.Provider value={{ feed, loading, error }}>
//       {children}
//     </FeedContext.Provider>
//   );
// };

// export const useFeed = (): FeedContextType => {
//   const context = useContext(FeedContext);
//   if (!context) {
//     throw new Error("useFeed must be used within an AuthProvider");
//   }
//   return context;
// };
