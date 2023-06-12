import axios from "axios";
import * as auth from "../utils/auth";

import { BASE_URL } from "../config/config";

export async function getUserProfile(query) {
  try {
    auth.setHeaderToken();
    const user = await axios.get(`${BASE_URL}/users/account/articles` + query).then((response) => {
      return response.data;
    });
    return user;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}

export async function getStatistic(query) {
  try {
    auth.setHeaderToken();
    const user = await axios.get(`${BASE_URL}/users/statistic/articles` + query).then((response) => {
      return response.data;
    });
    return user;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}

export async function getProfile(query) {
  try {
    auth.setHeaderToken();
    const user = await axios.get(`${BASE_URL}/users/setting/profile?=&=&=` + query).then((response) => {
      return response.data;
    });
    return user;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}