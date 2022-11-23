import { Route, Routes } from "react-router-dom";

import { Home, Articles, Article } from "./pages";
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
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
