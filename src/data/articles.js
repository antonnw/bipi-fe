import axios from "axios";

import { BASE_URL } from "../config/config";


export async function getArticles(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/articles?` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}


export async function getCategories(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/categories` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}


export async function getTags(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/tags` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}

export async function getCountries(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/countries` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}
