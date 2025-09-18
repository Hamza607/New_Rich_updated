import axios from "./axiosConfig";
class AffiliateProgramService {

  async getUserReferrals() {
    try {
      const response = await axios.get("/front/user_referrals");
  
      return response.data;
    } catch (error) {
      console.error("Error Sumbmitting form!", error);
      throw error;
    }
  }
  async getAffaliateCommision() {
    try {
      const response = await axios.get("/front/get_affiliate_commission");
  
      return response.data;
    } catch (error) {
      console.error("Error Sumbmitting form!", error);
      throw error;
    }
  }

}

export const affiliateProgramService = new AffiliateProgramService();
