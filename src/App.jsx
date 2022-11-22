import { Route, Routes } from "react-router-dom";

import { Home, Notes } from "./pages";
import { Navbar } from "./components/Navbar/Navbar";
import { Footer } from "./components/footer/Footer";
import { ModalAuth } from "./components/modal-auth/ModalAuth";

function App() {
  return (
    <div className="App">
      <Navbar />
      <ModalAuth />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
