import axios from "./axiosConfig";
class ForYouService {
  async getCategories() {
    try {
      const response = await axios.get(`/front/for_you_categories`);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async getFeedForyou(id: any, searchData: any, limit: any) {
    try {
      const response = await axios.post(
        `/front/for_you_trainings?search=${searchData}&limit=${limit}`,
        id
      );
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
}

export const forYouService = new ForYouService();
