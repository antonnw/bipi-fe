import axios from "axios";
import * as auth from "../utils/auth";
import { BASE_URL } from "../config/config";

export async function getArticles(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/articles` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    // console.log(error.response.data);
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

export async function getCities(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/cities` + query).then((response) => {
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
export async function getProvinces(query) {
  try {
    const articles = await axios.get(`${BASE_URL}/provinces` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}

export async function getContributors(query) {
  try {
    const articles = await axios
      .get(
        `${BASE_URL}/users?limit=6&topContributor=true
    ` + query
      )
      .then((response) => {
        return response.data;
      });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}

export async function getArticlesUser(query) {
  try {
    const articles = await axios
      .get(
        `${BASE_URL}/users` + query
      )
      .then((response) => {
        return response.data;
      });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}

export async function getArticlesFavorite(query) {
  try {
    auth.setHeaderToken();
    const articles = await axios.get(`${BASE_URL}/liked/articles` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}

export async function getArticlesSaved(query) {
  try {
    auth.setHeaderToken();
    const articles = await axios.get(`${BASE_URL}/bookmarked/articles` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    // console.log(error.response.data);
    return error.response.data;
  }
}