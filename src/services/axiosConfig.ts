
import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.newrich.com/api",
  // baseURL: "http://newrich-api.local/api",
  // baseURL: import.meta.env.VITE_REACT_APP_BASE_URL,
});

instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => response, // Return successful response
  (error) => {
    if (error.response?.status === 401) {
      console.error("Unauthorized! Clearing local storage and redirecting to login...");
      
      // Clear local storage
      localStorage.removeItem("authToken");
      localStorage.removeItem("currentUser");
    }
    // const status = error.response?.status;
    // const message = error.response?.data?.message || "";

    // if (status === 401 && message.toLowerCase().includes("token expired")) {
    //   console.error("Token expired. Clearing local storage and redirecting to login...");

    //   // Only clear if token is truly expired
    //   localStorage.removeItem("authToken");
    //   localStorage.removeItem("currentUser");

      // You can also redirect to login page if needed
      // window.location.href = "/login";
    // }
    return Promise.reject(error);
  }
);

export default instance;
