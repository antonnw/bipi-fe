import { Route, Routes } from "react-router-dom";

import { Home, Notes } from "./pages";

function App() {
  return (
    <>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
