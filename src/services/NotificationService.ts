import axios from "./axiosConfig";
class NotificationService {
  async getNotification() {
    try {
      const response = await axios.get(`/front/notifications`);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async markAllNotification() {
    try {
      const response = await axios.put(`/front/read_notifications`);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async markOneNotification(id: any) {
    try {
      const response = await axios.put(`/front/read_notification/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
}

export const notificationService = new NotificationService();
