import React, {
  createContext,
  useState,
  useEffect,
  ReactNode,
  useContext,
} from "react";
// import { suggestionService } from "../services/SuggestionService";
import { feedService } from "../services/FeedService";
import { bookmarkService } from "../services/BookmarkService";
import { notificationService } from "../services/NotificationService";
import { useAuth } from "./AuthContext";

// Interfaces
// interface Suggestion {
//   id: number;
//   title: string;
//   body: string;
// }

interface Feed {
  user: any;
  file_upload: any;
  id: number;
  title: string;
  body: string;
}
interface Bookmark {
  user: any;
  file_upload: any;
  id: number;
  title: string;
  body: string;
}
// interface SuggestionUser {
//   id: number;
//   title: string;
//   body: string;
// }

interface HomeContextType {
  // suggestions: Suggestion[];
  feed: Feed[];
  // tipsData: Feed[];
  bookmarkData: any[];
  notificationData: Bookmark[];
  // suggestionUser: SuggestionUser[];
  postImage: string;
  postUploadFile: (data: string) => Promise<any>;
  fetchFeed: (page: number, tag: any, courseRef: any, type? :any ) => void | any;
  fetchBookmark: (page: number, type: any) => void | any;
  // getTipsFunction: () => void | any;
  fetchNotification: () => void | any;
  loading: boolean;
  error: Error | null;
}

// Default values
const defaultValue: HomeContextType = {
  // suggestions: [],
  postImage: "",
  // suggestionUser: [],
  feed: [],
  // tipsData: [],
  bookmarkData: [],
  notificationData: [],
  loading: true,
  error: null,
  postUploadFile: async (data) => void data,
  fetchFeed: () => void {},
  fetchNotification: () => void {},
  // getTipsFunction: () => void {},
  fetchBookmark: () => void {},
};

// Creating context
export const HomeContext = createContext<HomeContextType>(defaultValue);

// Provider props interface
interface HomeProviderProps {
  children: ReactNode;
}

export const HomeProvider: React.FC<HomeProviderProps> = ({ children }) => {
  // const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [feed, setFeed] = useState<Feed[]>([]);
  const [bookmarkData, setBookmarkData] = useState<Bookmark[]>([]);
  const [notificationData, setNotificationData] = useState<Bookmark[]>([]);
  // const [suggestionUser, setSuggestionUser] = useState<Suggestion[]>([]);
  const [postImage, setPostImage] = useState("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const { currentUser } = useAuth();
  // const [tipsData, setTipsData] = useState<any[]>([]);

  // Fetch suggestions
  // const fetchSuggestions = async () => {
  //   try {
  //     const suggestionData = await suggestionService.getSuggestion();
  //     setSuggestions(suggestionData);
  //   } catch (err: any) {
  //     setError(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const fetchSuggestionUser = async () => {
  //   try {
  //     const data = await suggestionService.getSuggestionUser();
  //     setSuggestionUser(data);
  //     console.log("getSuggestionUser collected successfully ", data);
  //   } catch (err: any) {
  //     setError(err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // Fetch feed
  const fetchFeed = async (page: number, tag: any, courseRef: any,type: any) => {
    try {
      const feedData = await feedService.getFeed(page, tag, courseRef, type);
      setFeed(feedData);
      return feedData;
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  const fetchBookmark = async (page: number, type: any) => {
    try {
      const data = await bookmarkService.getBookmark(page, type);
      setBookmarkData(data);
      return data;
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  const fetchNotification = async () => {
    setLoading(true);
    try {
      const data = await notificationService.getNotification();
      setNotificationData(data);
      return data;
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };
  const postUploadFile = async (data: string): Promise<any> => {
    try {
      const result = await feedService.uploadFile(data);
      setPostImage(result?.data?.db_value);
      return result;
    } catch (error) {
      console.error("error", error);
    }
  };
  // const getTipsFunction = async () => {
  //   try {
  //     const response = await userPanelService.getTipsData();
  //     setTipsData(response.data.data);
  //   } catch (error) {
  //     console.log("something went wrong");
  //   }
  // };

  useEffect(() => {
    if (currentUser) {
      // fetchSuggestions();
      // fetchSuggestionUser();
      fetchNotification();
      // getTipsFunction();
    }
  }, []);

  return (
    <HomeContext.Provider
      value={{
        // suggestions,
        // suggestionUser,
        postUploadFile,
        postImage,
        feed,
        loading,
        error,
        fetchFeed,
        fetchBookmark,
        bookmarkData,
        notificationData,
        fetchNotification,
        // tipsData,
        // getTipsFunction,
      }}
    >
      {children}
    </HomeContext.Provider>
  );
};

// Custom hook to use HomeContext
export const useHome = (): HomeContextType => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHome must be used within a HomeProvider");
  }
  return context;
};
