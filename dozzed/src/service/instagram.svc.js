import axios from "axios";

const ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
const USER_ID = import.meta.env.VITE_IG_USER_ID;
const BASE_URL = "https://graph.instagram.com";

export const getLatestPosts = async (nextUrl = null) => {
  try {
    if (nextUrl) {
      const response = await axios.get(nextUrl);
      return response.data;
    }

    const response = await axios.get(`${BASE_URL}/${USER_ID}/media`, {
      params: {
        fields: "id,media_type,media_url,thumbnail_url,timestamp",
        access_token: ACCESS_TOKEN,
        limit: 2,
      },
    });

    return response.data;
  } catch (err) {
    console.error("Error fetching Instagram posts:", err);
    throw err;
  }
};
