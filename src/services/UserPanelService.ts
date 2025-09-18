import axios from "./axiosConfig";
class UserPanelService {
  async getEnroll(endPoint: any) {
    try {
      const response = await axios.get(endPoint);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
}

export const userPanelService = new UserPanelService();
