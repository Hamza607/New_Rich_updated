import axios from "./axiosConfig";
class ProfileService {
  // async fetchProfile(id: number, type: any) {
  async fetchProfile(id: number, page: number) {
    try {
      // const response = await axios.get(`/front/my_profile/${id}?type=${type}`);
      // const response = await axios.get(`/front/my_profile/${id}?page=${page}`);
      const response = await axios.get(`/front/my_profile/${id}?page=${page}`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to fetch profile data:", error);
      throw error;
    }
  }
  async fetchLikesfollower(id: number) {
    try {
      // const response = await axios.get(`/front/my_profile/${id}?type=${type}`);
      const response = await axios.get(`/front/my_profile/${id}`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to fetch profile data:", error);
      throw error;
    }
  }

  async getProfile(endpoint: string, page: any, filter: any) {
    try {
      const response = await axios.get(endpoint, {
        params: {
          page: page,
          type: filter,
        },
      });
      return response.data.data.data;
    } catch (error) {
      console.error("Failed to fetch Profile:", error);
      throw error;
    }
  }
}

export const profileService = new ProfileService();
