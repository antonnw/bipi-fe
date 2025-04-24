import axios from "axios";
import { BASE_URL } from "../config/config";
import { generateTokenPrivate } from "../utils/generateToken";

// axios.defaults.headers.common["private_token"] = generateTokenPrivate();
// axios.defaults.baseURL = BASE_URL;

const api = axios.create({
  baseURL: BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    const token = generateTokenPrivate();
    if (token) {
      config.headers['xtoken'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


export default api;
