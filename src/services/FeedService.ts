import axios from "./axiosConfig";
class FeedService {
  // baseUrl = "https://api.newrich.com/api";

  async getFeed(page: any, tag: any, courseRef: any, type: any) {
    try {
      // const response = await axios.get(`/userposts/422`, {
      const response = await axios.get(`/front/feed`, {
        params: {
          course_ref: courseRef ? courseRef : "",
          page: page,
          type: type ? type : "",
          tag: tag ? tag : "",
        },
      });
      const feed = response.data.data.data;
      if (!Array.isArray(feed)) {
        throw new Error("API did not return an array");
      }
      return feed;
    } catch (error) {
      console.error("Failed to fetch feed:", error);
      throw error;
    }
  }

  async getLikesData(userId: any) {
    try {
      // const response = await axios.get(`/userposts/422`, {
      const response = await axios.get(`/front/training_likes`, {
        params: {
          training_id: userId,
        },
      });
      const likesData = response.data.data.data;
      return likesData;
    } catch (error) {
      console.error("Failed to fetch feed:", error);
      throw error;
    }
  }

  async getSearch(search: any) {
    const payload = { search: search };
    try {
      const response = await axios.post(`/front/search`, payload);

      return response;
    } catch (error) {
      console.error("Failed to fetch feed:", error);
      throw error;
    }
  }

  async writePost(data: any) {
    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }
    try {
      const response = await axios.post(`/userposts`, formData);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async createPost(data: any) {
    try {
      const response = await axios.post(`/front/create_post`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async uploadTrainingFile(data: any) {
    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }

    try {
      const response = await axios.post(`/upload_training_files`, formData);
      return response.data;
    } catch (error) {
      console.error("Failed to upload training file:", error);
      throw error;
    }
  }
  async uploadFile(data: any) {
    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }

    try {
      const response = await axios.post(
        `/front/trainings/upload_file`,
        formData
      );
      return response.data;
    } catch (error) {
      console.error("Failed to upload file:", error);
      throw error;
    }
  }
  // async uploadFilePost(data: any) {
  //   try {
  //     const response = await axios.post(`/admin/trainings/upload_file`, data);
  //     return response.data;
  //   } catch (error) {
  //     console.error("Failed to upload file:", error);
  //     throw error;
  //   }
  // }

  async uploadFilePost(data: any) {
    try {
      const response = await axios.post(`/front/trainings/upload_file`, data);
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error(`Unexpected response status: ${response.status}`);
      }
    } catch (error: any) {
      console.error("Failed to upload file:", error.response || error.message);
      throw error;
    }
  }

  async postComment(data: any) {
    try {
      const response = await axios.post(`/front/training_comments`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to upload file:", error);
      throw error;
    }
  }
  async replyComment(data: any) {
    try {
      const response = await axios.post(
        `/front/training_comment_replies`,
        data
      );
      return response.data;
    } catch (error) {
      console.error("Failed to reply comment:", error);
      throw error;
    }
  }
  async commentLike(endpoint: string, data: any) {
    try {
      const response = await axios.post(endpoint, data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async commentUnLike(endpoint: string) {
    //  return console.log("the endpointtttt",endpoint);

    try {
      const response = await axios.delete(endpoint);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async giveaTip(data: any) {
    try {
      const response = await axios.post("/front/tip_users", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async enrollCourse(data: any) {
    try {
      const response = await axios.post("/front/training_enrolls", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  // async purchaseCourse(data: any) {
  //   try {
  //     const response = await axios.post("/front/user_purchases", data);
  //     return response.data;
  //   } catch (error) {
  //     console.error("Failed to like comment:", error);
  //     throw error;
  //   }
  // }

  async followUser(data: any) {
    try {
      const response = await axios.post("/front/follow_users", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async blockedUser(data: any) {
    try {
      const response = await axios.post("/front/block_users", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async reportTraining(data: any) {
    try {
      const response = await axios.post("/front/report_training", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async oneTimePurchase(data: any) {
    try {
      const response = await axios.post("/front/user_purchases", data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async subscripitionPost(data: any, setCurrentUser: any) {
    try {
      const response = await axios.post("/front/save_membership", data);
      if (response) {
        // Get current user from localStorage
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
          const currentUser = JSON.parse(storedUser);

          // Ensure response contains membership details
          if (response.data.current_membership && data.membership_type=== "platform") {
            currentUser.current_membership = response.data.current_membership;
          } else {
            //update has_creator_subscription to 1 in specific course
            console.warn("API response does not contain current_membership");
          }

          // Save updated user back to localStorage
          localStorage.setItem("currentUser", JSON.stringify(currentUser));
          setCurrentUser(currentUser);
        }
      }
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async trainingLesson(id: any) {
    try {
      // const response = await axios.get(`/front/get_training_lessons/${id}`);
      const response = await axios.get(`/front/get_training_content/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async trainingLessonPopup(id: any) {
    try {
      const response = await axios.get(`/front/get_training_lessons/${id}`);
      // const response = await axios.get(`/front/get_training_content/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
  async reviewComment(data: any) {
    try {
      const response = await axios.post(`/front/training_reviews`, data);
      return response.data;
    } catch (error) {
      console.error("Failed to like comment:", error);
      throw error;
    }
  }
}

export const feedService = new FeedService();
