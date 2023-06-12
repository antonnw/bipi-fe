import axios from "axios";
import * as auth from "../utils/auth";

import { BASE_URL } from "../config/config";

export async function getNotifications(query) {
  try {
    auth.setHeaderToken();
    const articles = await axios.get(`${BASE_URL}/notifications` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}