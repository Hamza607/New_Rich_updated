import axios from "./axiosConfig";
class BookmarkService {
  // baseUrl = "https://api.newrich.com/api";

  //   async getBookmark(page: any) {
  //     try {
  //       const response = await axios.get(`/user_training_bookmarks`, {
  //         params: {
  //           page: page,
  //         },
  //       });
  //       return response.data.data.data;
  //     } catch (error) {
  //       console.error("Failed to fetch bookmark:", error);
  //       throw error;
  //     }
  //   }
  async getBookmark(page: any, type: any) {
    try {
      const response = await axios.get(`/front/user_training_bookmarks`, {
        params: {
          page: page,
          type: type,
        },
      });

      return response.data.data.data;
    } catch (error) {
      console.error("Failed to fetch bookmark:", error);
      throw error;
    }
  }
  async CreateBookmark(data: any) {
    try {
      const response = await axios.post(`/front/training_bookmarks`, data);
      return response.data.data;
    } catch (error) {
      console.error("Failed to fetch bookmark:", error);
      throw error;
    }
  }
  async DeleteBookmark(id: any) {
    try {
      const response = await axios.delete(`/front/training_bookmarks/${id}`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to delete bookmark:", error);
      throw error;
    }
  }
  async Like(data: any) {
    try {
      const response = await axios.post(`/front/training_likes`, data);
      return response.data.data;
    } catch (error) {
      console.error("Failed to fetch bookmark:", error);
      throw error;
    }
  }
  async UnLike(id: any) {
    try {
      const response = await axios.delete(`/front/training_likes/${id}`);
      return response.data.data.data;
    } catch (error) {
      console.error("Failed to delete bookmark:", error);
      throw error;
    }
  }
}

export const bookmarkService = new BookmarkService();
