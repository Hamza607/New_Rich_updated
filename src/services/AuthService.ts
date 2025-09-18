// import { CommonNotification } from "../components/CommonNotifications/CommonNotification";
// import axios from "./axiosConfig";
// import failed from "../assets/images/incorrecticon.svg";

// type ForgetPassword = {
//   email?: string;
//   mode?: string;
//   code?: string;
//   password?: string;
//   type: any;
// };
// type RegisterValidateData = {
//   step: string;
//   email?: string;
//   password?: string;
//   first_name?: string;
//   last_name?: string;
//   username?: string;
//   year?: any;
//   month?: any;
//   day?: any;
//   bio?: string;
//   phone?: string;
//   user_id?: string;
//   account_type?: string;
//   image?: string;
//   invite_code_id: any;
//   categories?: Array<[]> | any;
//   course_ref: any;
//   cover_dp?: any;
// };

// class AuthService {
//   private readonly AUTH_TOKEN_KEY = "authToken";
//   private readonly CURRENT_USER_KEY = "currentUser";

//   async login(
//     email: string,
//     password: string
//   ): Promise<{ token: string; currentUser: any }> {
//     try {
//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("password", password);

//       const response = await axios.post("/applogin", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       const { response: currentUser } = response.data;
//       console.log("here is the login response data .", currentUser.token);
//       const token = currentUser.token;
//       if (!token || !currentUser) {
//         console.error("Login failed");
//         throw new Error("Login failed");
//       }

//       localStorage.setItem(this.AUTH_TOKEN_KEY, token);
//       localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(currentUser));

//       return { token, currentUser };
//     } catch (error: any) {
//       if (error.response && error.response.status === 401) {
//         // Assuming 401 is the status code for invalid credentials
//         CommonNotification({
//           title: "Login Failed",
//           message: "Your password is incorrect",
//           iconSrc: failed,
//           color: "#d32f2f",
//         });
//       } else {
//         console.error("Unexpected error:", error);
//         CommonNotification({
//           title: "Error",
//           message: "Given Email/Password is incorrect",
//           iconSrc: failed,
//           color: "#d32f2f",
//         });
//       }
//       console.error("Login error:", error);
//       throw error;
//     }
//   }

//   async logout(): Promise<any> {
//     try {
//       const response = await axios.post("/front/logout");
//       localStorage.removeItem(this.AUTH_TOKEN_KEY);
//       localStorage.removeItem(this.CURRENT_USER_KEY);
//       return response;
//     } catch (error) {
//       CommonNotification({
//         title: "Api Failed",
//         message: "Logout not successfull",
//         color: "red",
//         iconSrc: failed,
//       });
//       console.error("Error fetching data:", error);
//       throw error;
//     }
//   }
//   async inviteCode(data: any) {
//     try {
//       const response = await axios.post("/front/verify_invite_code", data);

//       return response.data;
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       throw error;
//     }
//   }

//   isAuthenticated(): boolean {
//     const token = localStorage.getItem(this.AUTH_TOKEN_KEY);
//     return !!token;
//   }

//   getCurrentUser(): any | null {
//     const user = localStorage.getItem(this.CURRENT_USER_KEY);
//     return user ? JSON.parse(user) : null;
//   }

//   async register(
//     email: string,
//     password: string,
//     userName: string,
//     name: string,
//     role_id: string
//   ): Promise<any> {
//     try {
//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("password", password);
//       formData.append("user_name", userName);
//       formData.append("name", name);
//       formData.append("role_id", role_id);

//       const response = await axios.post("/register_user", formData);

//       return response.data;
//     } catch (error) {
//       console.error("Registration error:", error);
//       throw error;
//     }
//   }

//   async registerValidate(data: RegisterValidateData): Promise<any> {
//     try {
//       let response;

//       if (data.step === "FIFTH") {
//         // Send JSON data if the step is "FIFTH"
//         response = await axios.post("/validate_registration", data);
//       } else {
//         // Otherwise, use FormData
//         const formData = new FormData();
//         for (const [key, value] of Object.entries(data)) {
//           if (value !== undefined) {
//             if (Array.isArray(value)) {
//               formData.append(key, JSON.stringify(value));
//             } else {
//               formData.append(key, value as string | Blob);
//             }
//           }
//         }

//         response = await axios.post("/validate_registration", formData);
//       }

//       return response.data;
//     } catch (error) {
//       console.error("Validation error:", error);
//       throw error;
//     }
//   }

//   // async getInterest() {
//   //   try {
//   //     const response = await axios.get(
//   //       "https://api.newrich.com/api/admin/categories"
//   //     );

//   //     return response.data.data.data;
//   //   } catch (error) {
//   //     console.error("Error fetching data:", error);
//   //     throw error;
//   //   }
//   // }
//   async getInterest() {
//     try {
//       // const token = localStorage.getItem(this.AUTH_TOKEN_KEY);
//       // const response = await axios.get("/admin/categories");
//       const response = await axios.get("/front/categories/grouped");
//       console.log("🚀 ~ AuthService ~ getInterest ~ response:", response);

//       return response.data.data;
//     } catch (error) {
//       console.error("Error fetching data:", error);
//       throw error;
//     }
//   }

//   async forgetPassword(data: ForgetPassword): Promise<any> {
//     try {
//       const formData = new FormData();
//       console.log("formData1", data);

//       for (const [key, value] of Object.entries(data)) {
//         if (value !== undefined) {
//           formData.append(key, value as string | Blob);

//           console.log("formData", formData);
//         }
//       }
//       // return
//       const response = await axios.post("/appforgetpass", formData);

//       return response.data;
//     } catch (error) {
//       console.error("Validation error:", error);
//       throw error;
//     }
//   }
//   async blockUserChat(data: any) {
//     try {
//       const response = await axios.post(`/front/block_users`, data);
//       console.log("the threadss data", response.data);

//       return response.data;
//     } catch (error) {
//       console.error("Failed to post data:", error);
//       throw error;
//     }
//   }
// }

// export const authService = new AuthService();

import { CommonNotification } from "../components/CommonNotifications/CommonNotification";
import axios from "./axiosConfig";
import failed from "../assets/images/incorrecticon.svg";

type ForgetPassword = {
  email?: string;
  mode?: string;
  code?: string;
  password?: string;
  type?: any;
};

type RegisterValidateData = {
  step: string;
  email?: string;
  password?: string;
  first_name?: string;
  last_name?: string;
  username?: string;
  year?: any;
  month?: any;
  day?: any;
  bio?: string;
  phone?: string;
  user_id?: string;
  account_type?: string;
  image?: string;
  invite_code_id?: any;
  categories?: Array<any> | any;
  course_ref?: any;
  cover_dp?: any;
};

class AuthService {
  private readonly AUTH_TOKEN_KEY = "authToken";
  private readonly CURRENT_USER_KEY = "currentUser";

  async login(email: string, password: string, is_auto_login: boolean): Promise<{ token: string; currentUser: any }> {
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append('is_auto_login', is_auto_login ? 'true' : 'false');

      const response = await axios.post("/applogin", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const { response: currentUser } = response.data;
      const token = currentUser?.token;

      if (!token || !currentUser) {
        throw new Error("Invalid login response");
      }

      localStorage.setItem(this.AUTH_TOKEN_KEY, token);
      localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(currentUser));

      return { token, currentUser };
    } catch (error: any) {
      this.handleLoginError(error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      await axios.post("/front/logout");
    } catch (error) {
      console.error("Logout API failed:", error);
    } finally {
      localStorage.removeItem(this.AUTH_TOKEN_KEY);
      localStorage.removeItem(this.CURRENT_USER_KEY);
    }
  }

  async inviteCode(data: any): Promise<any> {
    try {
      const response = await axios.post("/front/verify_invite_code", data);
      return response.data;
    } catch (error) {
      console.error("Invite code verification failed:", error);
      throw error;
    }
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.AUTH_TOKEN_KEY);
  }

  getCurrentUser(): any | null {
    const user = localStorage.getItem(this.CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  async register(email: string, password: string, userName: string, name: string, role_id: string): Promise<any> {
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("user_name", userName);
      formData.append("name", name);
      formData.append("role_id", role_id);

      const response = await axios.post("/register_user", formData);
      return response.data;
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  }

  async registerValidate(data: RegisterValidateData): Promise<any> {
    try {
      let response;
      if (data.step === "FIFTH") {
        response = await axios.post("/validate_registration", data);
      } else {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
          if (value !== undefined) {
            formData.append(key, Array.isArray(value) ? JSON.stringify(value) : value as string | Blob);
          }
        });
        response = await axios.post("/validate_registration", formData);
      }
      return response.data;
    } catch (error) {
      console.error("Validation error:", error);
      throw error;
    }
  }

  async getInterest(): Promise<any> {
    try {
      const response = await axios.get("/front/categories/grouped");
      return response.data.data;
    } catch (error) {
      console.error("Error fetching interests:", error);
      throw error;
    }
  }

  async forgetPassword(data: ForgetPassword): Promise<any> {
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined) {
          formData.append(key, value as string | Blob);
        }
      });

      const response = await axios.post("/appforgetpass", formData);
      return response.data;
    } catch (error) {
      console.error("Forget password error:", error);
      throw error;
    }
  }

  async blockUserChat(data: any): Promise<any> {
    try {
      const response = await axios.post(`/front/block_users`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to block user:", error);
      throw error;
    }
  }

  private handleLoginError(error: any): void {
    if (error.response?.status === 401) {
      CommonNotification({
        title: "Login Failed",
        message: "Your password is incorrect",
        iconSrc: failed,
        color: "#d32f2f",
      });
    } else {
      CommonNotification({
        title: "Error",
        message: "Given Email/Password is incorrect",
        iconSrc: failed,
        color: "#d32f2f",
      });
    }
    console.error("Login error:", error);
  }
}

export const authService = new AuthService();
