import axios from "axios";
 
const jwtInterceptor = axios.create({});
 
jwtInterceptor.interceptors.request.use((config) => {
  let tokensData = JSON.parse(localStorage.getItem("tokens"));
  config.headers.common["Authorization"] = `bearer ${tokensData.data.access_token}`;
   // console.log(tokensData)
  return config;
});

export default jwtInterceptor;
