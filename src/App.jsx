import { Route, Routes } from "react-router-dom";

import { Home, Notes } from "./pages";
import { Navbar, Footer, ModalAuth } from "./components";
import { Articles } from "./pages/Articles";

function App() {
  return (
    <div className="App">
      <Navbar />
      <ModalAuth />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
