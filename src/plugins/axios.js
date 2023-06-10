import axios from "axios";
import { BASE_URL } from "../config/config";

axios.defaults.baseURL = BASE_URL;

export default axios;
