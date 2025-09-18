import axios from "./axiosConfig";
class SuggestionService {
  // baseUrl = "https://api.newrich.com/api";

  async getSuggestion() {
    try {
      // const response = await axios.get(`/front/training_suggestions`);
      const response = await axios.get(`/front/app_data`);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch suggestion:", error);
      throw error;
    }
  }

  async getTopTrends() {
    try {
      const response = await axios.get(`/front/top_trends`);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch suggestion:", error);
      throw error;
    }
  }

  async getTrendingTags() {
    try {
      const response = await axios.get(`/front/trending_tags`);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch suggestion:", error);
      throw error;
    }
  }
  async getSuggestionUser() {
    try {
      const response = await axios.get(`/suggestion_user/1`);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch suggestion user:", error);
      throw error;
    }
  }
}

export const suggestionService = new SuggestionService();
