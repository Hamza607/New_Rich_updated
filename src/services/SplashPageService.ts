import axios from "./axiosConfig";
class SplashScreenService {
  async submitForm(data: any) {
    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }
    try {
      const response = await axios.post(
        `https://staging.automatedclients.com/api/ingest`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            "x-access-token": "8kCBg4KSFcA2YRvs",
            Accept: "application/json",
            "app-id": "21",
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error("Error Sumbmitting form!", error);
      throw error;
    }
  }

  async getEarlyAccess(data: any) {
    const formData = new FormData();
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        formData.append(key, data[key]);
      }
    }
    try {
      const response = await fetch("https://newrich.com/includes/api.php", {
        method: "POST",
        body: formData,
        // credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json(); // Convert response to JSON
      return data;
    } catch (error) {
      console.error("Error Submitting Form!", error);
      throw error;
    }
  }

  async checkUserSession() {
    try {
      const response = await fetch("https://newrich.com/includes/api.php", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching data!", error);
      throw error;
    }
  }

  // async bannerService() {
  //   try {
  //     const response = await fetch("https://crm.newrich.com/get_banner/course_ref", {
  //       method: 'GET',
  //       credentials: "include",
  //     });

  //     if (!response.ok) {
  //       throw new Error(`HTTP error! Status: ${response.status}`);
  //     }

  //     const data = await response.json();
  //     return data;
  //   } catch (error) {
  //     console.error("Error fetching data!", error);
  //     throw error;
  //   }
  // }
  async getBannerData(title: any) {
    try {
      const response = await axios.get(`/front/get_banner/${title}`);

      return response.data;
    } catch (error) {
      console.error("Error Sumbmitting form!", error);
      throw error;
    }
  }
}

export const splashScreenService = new SplashScreenService();
