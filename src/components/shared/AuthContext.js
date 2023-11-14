import axios from "axios";
import { createContext, useState } from "react";
import jwt_decode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config/config";

const AuthContext = createContext();
export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (localStorage.getItem("tokens")) {
      let tokens = JSON.parse(localStorage.getItem("tokens"));
       // console.log(tokens)
      return jwt_decode(tokens.data.access_token);
    }
    return null;
  });

  const navigate = useNavigate();
  const login = async (payload) => {
    const res = await axios.post(`${BASE_URL}/auth/login`, payload);
    localStorage.setItem("tokens", JSON.stringify(res.data));
    axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.data.access_token}`;
    if (res.code !== 200) {
    }
    setUser(() => jwt_decode(res.data.data.access_token));

    // navigate("/");
  };
  const logout = async () => {
    // invoke the logout API call, for our NestJS API no logout API

    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("tokens");
    setUser(null);
    // navigate("/");
  };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export default AuthContext;
