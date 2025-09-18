import axios from "./axiosConfig";
class SettingService {
  async handleUserProfile(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async handleStream(data: any) {
    try {
      const response = await axios.post("/user_settings", data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async handleCancelSubscription() {
    try {
      const response = await axios.get("/front/cancel_membership");
      return response;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async handleNotification(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async handlePrivacy(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async handleStripe(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async MasspayPayout(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async MasspayAddBank(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async MasspayEdit(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
}

export const settingService = new SettingService();
