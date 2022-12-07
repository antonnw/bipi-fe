import { Route, Routes } from "react-router-dom";

import { Home, Articles, Article, Notes, News, Favorite, UserArticles, NewsList, Settings, Notification, UserPosts, Statistic} from "./pages";
import { Navbar, Footer, ModalAuth } from "./components";

function App() {
  return (
    <div className="App">
      <Navbar />
      <ModalAuth />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/articles/:id" element={<Article />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/news" element={<News />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/user-articles" element={<UserArticles />} />
        <Route path="/news-list" element={<NewsList />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/Notification" element={<Notification />} />
        <Route path="/User-posts" element={<UserPosts />} />
        <Route path="/Statistic" element={<Statistic />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
