import axios from "./axiosConfig";
class CreatorServices {
  // baseUrl = "https://api.newrich.com/api";

  async postBecomeCreator(formData: any) {
    try {
      const response = await axios.post(`/front/become_a_creator`, formData);

      return response.data;
    } catch (error) {
      console.error("Failed to fetch suggestion:", error);
      throw error;
    }
  }
}

export const creatorServices = new CreatorServices();
