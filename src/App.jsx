import { Route, Routes, Switch, useLocation } from "react-router-dom";
import { Home, Help, Post, Articles, AfterRegister, Article, Notes, News, Favorite, UserArticles, NewsList, Settings, Notification, UserPosts, Statistic, ArticleList, NotFound, UserProfile, Contributors, Itinenary, ActivityLogs, TopContributors, ForgotPassword, ResetPassword } from "./pages";
import { Navbar, Footer, ModalAuth, Layout } from "./components";
import React, { useReducer, createContext } from "react";
import { redirect } from "@remix-run/router";
import Unauthorized from "./pages/Unauthorized";
import { AuthProvider, RequireAuth } from "./context/Auth";
import { AuthContextProvider } from "./components/shared/AuthContext";
import ProtectedRoute from "./components/shared/ProtectedRoute";

import { motion, AnimatePresence } from "framer-motion";

// context
export const AuthContext = createContext();

// initial state
// before login
const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
};

const reduceer = (state, action) => {
  // fungsi2 yg disimpan di local storage
  switch (action.type) {
    case "LOGIN":
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      localStorage.setItem("token", JSON.stringify(action.payload.user));
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
      };
    case "LOGOUT":
      localStorage.clear();
      return {
        ...state,
        isAuthenticated: false,
        user: action.payload.user,
      };
    default:
      return state;
  }
};

function App() {
  const location = useLocation();

  // panggil reducer
  const [state, dispatch] = useReducer(reduceer, initialState);
  return (
    <div className="App">
      <AuthContextProvider>
        <AnimatePresence>
          <Routes location={location} key={location.pathname}>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/login" element={<ModalAuth />} />
              <Route path="/articles/:id" element={<Article />} />
              <Route path="/articles/:slug" element={<Article />} />
              <Route path="/news" element={<News />} />
              <Route
                path="/favorite/:category"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Favorite />
                  </ProtectedRoute>
                }
              />
              <Route path="/user-articles/:username" element={<UserArticles />} />
              <Route path="/news-list" element={<NewsList />} />
              <Route path="/article-list" element={<ArticleList />} />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Settings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Post />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/post/:id"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Post />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/notification"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Notification />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/Statistic"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <Statistic />
                  </ProtectedRoute>
                }
              />
              <Route path="/after-register" element={<AfterRegister />} />
              <Route path="/itinenary" element={<Itinenary />} />
              <Route path="/contributors" element={<Contributors />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
              <Route path="*" element={<NotFound />} />
              <Route
                path="/user-posts"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <UserPosts />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/user-profile/:username"
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <UserProfile />
                  </ProtectedRoute>
                }
              />
              <Route path="/help" element={<Help />} />
              <Route 
                path="/activity/logs/interaction/:activity" 
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <ActivityLogs />
                  </ProtectedRoute>
                } />
              <Route 
                path="/activity/logs/post/:activity" 
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <ActivityLogs />
                  </ProtectedRoute>
                } />
              <Route 
                path="/activity/logs/profile/:activity" 
                element={
                  <ProtectedRoute accessBy="authenticated">
                    <ActivityLogs />
                  </ProtectedRoute>
                } />
              <Route 
                path={"/top-buddies"}
                element={<TopContributors />} 
                />

              <Route 
                path={"/forget-password"}
                element={<ForgotPassword />} 
                />
              <Route 
                path={"/reset-password/:resetToken"}
                element={<ResetPassword />} 
                />
            </Route>
          </Routes>
        </AnimatePresence>
      </AuthContextProvider>
    </div>
  );
}

export default App;
