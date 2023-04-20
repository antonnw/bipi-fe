import axios from "axios";

import { BASE_URL } from "../config/config";
const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;

export async function getSaved(query) {
  try {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    const articles = await axios.get(`${BASE_URL}/articles` + query)
    .then((response) => {return response.data});
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}