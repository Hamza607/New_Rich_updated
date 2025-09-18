import axios from "./axiosConfig";
class CreatorPanelService {
  async getCreatorPanelHome(endpoint: string, params: any) {
    try {
      const response = await axios.get(endpoint, { params });
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async getCreatorPanelData(endpoint: string, ) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async getSaveModal(endpoint: string, formaData: any) {
    try {
      const response = await axios.post(endpoint, formaData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to create course:", error);
      throw error;
    }
  }

  async getFollowers(endpoint: string, params: any) {
    try {
      const response = await axios.get(endpoint, { params });
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async getFollowing(endpoint: string, params: any) {
    try {
      const response = await axios.get(endpoint, { params });
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async getFollowUser(endpoint: string, params: any) {
    try {
      const response = await axios.post(endpoint, params);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async getUnFollowUser(endpoint: string, params: any) {
    try {
      const response = await axios.post(endpoint, params);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  // New function to handle course creation

  async createCourse(endpoint: string, courseData: any) {
    try {
      const response = await axios.post(endpoint, courseData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to create course:", error);
      throw error;
    }
  }

  // New function to update handle course
  async updateCourse(endpoint: string, courseData: any) {
    try {
      const response = await axios.post(endpoint, courseData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to update course:", error);
      throw error;
    }
  }
  async updatePriceSubscription(endpoint: string, data: any) {
    try {
      const response = await axios.post(endpoint, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to update course:", error);
      throw error;
    }
  }
  async claimProfile(endpoint: string, data: any) {
    try {
      const response = await axios.post(endpoint, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Failed to update course:", error);
      throw error;
    }
  }
 
}

export const creatorPanelService = new CreatorPanelService();
