import axios from "axios";
import { BASE_URL } from "../config/config";
import { generateTokenPrivate } from "../utils/generateToken";

axios.defaults.headers.common["Private_token"] = generateTokenPrivate();
axios.defaults.baseURL = BASE_URL;

export default axios;
