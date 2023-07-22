import axios from "../plugins/axios";
import { setHeaderToken } from "../utils/auth";

export async function register(data) {
  try {
    const user = await axios.post(`auth/register`, data).then((response) => {
      return response.data;
    });
    return user;
  } catch (error) {
     // console.log(error.response.data);
    return error.response.data;
  }
}
