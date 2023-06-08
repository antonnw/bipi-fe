import { Outlet } from "react-router-dom";
import { Navbar, Footer, ModalAuth } from "./";


export function Layout(props) {
  return (
    <div className="layout pb-0 mb-0">
      <Navbar />
      <ModalAuth />
      <Outlet />
      <Footer />
    </div>
  );
}
