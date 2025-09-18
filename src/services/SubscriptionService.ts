import axios from "./axiosConfig";
class SubscriptionService {
  async handleSubscription(data: any) {
    try {
      const response = await axios.post(`/`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async getSubscription(endpoint: string) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to get data:", error);
      throw error;
    }
  }
  async getActiveSubscription(endpoint: string) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to get data:", error);
      throw error;
    }
  }
  async getEbooks(endpoint: string) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to get data:", error);
      throw error;
    }
  }
  async deleteCourse(endpoint: string) {
    try {
      const response = await axios.delete(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to update course:", error);
      throw error;
    }
  }
}

export const subscriptionService = new SubscriptionService();
