import { Route, Routes } from "react-router-dom";

import { Home, Notes } from "./pages";
import { Navbar, Footer, ModalAuth } from "./components";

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
