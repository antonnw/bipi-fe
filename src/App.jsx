import { Route, Routes } from "react-router-dom";

import { Home, Notes, News, PostUser} from "./pages";
import { Navbar, Footer, ModalAuth } from "./components";

function App() {
  return (
    <div className="App">
      <Navbar />
      <ModalAuth />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/news" element={<News />} />
        <Route path="/postuser" element={<PostUser />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
