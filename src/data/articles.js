import axios from "axios";

export async function getArticles(query) {
  try {
    const articles = await axios.get(`https://f941-114-125-108-49.ngrok.io/articles?` + query).then((response) => {
      return response.data;
    });
    return articles;
  } catch (error) {
    console.log(error.response.data);
    return error.response.data;
  }
}
