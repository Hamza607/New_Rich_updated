import axios from "./axiosConfig";
class MessageService {
  async getMessage() {
    try {
      const response = await axios.get(`/front/chat/threads`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async getContact() {
    try {
      // const response = await axios.get(`/front/chat/contacts`);
      const response = await axios.get(`/front/chat/chat_contacts`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to contact data show:", error);
      throw error;
    }
  }
  async getMessageById(id: any) {
    try {
      const response = await axios.get(`/front/chat/thread/messages/${id}`);
      return response.data.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async getFollowers(id: any) {
    try {
      const response = await axios.get(`/front/user_followers/${id}`);
      return response.data;
    } catch (error) {
      console.error("Failed to get follower data:", error);
      throw error;
    }
  }
  async uploadFile(data: any) {
    try {
      const response = await axios.post(
        `/front/chat/thread/message/upload_file`,
        data
      );

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async createFollowerThread(data: any) {
    try {
      const response = await axios.post(`/front/chat/thread/create`, data);

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async createThread() {
    try {
      const response = await axios.post(`/front/chat/thread/create`);

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  // async blockUserChat(data: any) {
  //   try {
  //     const response = await axios.post(`/front/block_users`, data);
  //     console.log("the threadss data", response.data);

  //     return response.data;
  //   } catch (error) {
  //     console.error("Failed to post data:", error);
  //     throw error;
  //   }
  // }
  async userPinned(data: any) {
    try {
      const response = await axios.post(`/front/chat/thread/create`, data);

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async pinnedUpdate(id: any, data: any) {
    try {
      const response = await axios.post(
        `/front/chat/threads/update/${id}`,
        data
      );

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async sendMessage(data: any) {
    try {
      const response = await axios.post(
        `/front/chat/thread/message/create`,
        data
      );

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
  async deleteThreadMessage(id: any) {
    try {
      const response = await axios.delete(`/front/chat/threads/delete/${id}`);

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }

  async deleteMessage(msgId: any) {
    try {
      const response = await axios.delete(
        `/front/chat/thread/message/delete/${msgId}`
      );

      return response.data;
    } catch (error) {
      console.error("Failed to post data:", error);
      throw error;
    }
  }
}

export const messageService = new MessageService();
