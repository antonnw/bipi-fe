import { Link, Outlet } from "react-router-dom";
import { Navbar, Footer, ModalAuth } from "./";
import { useContext } from "react";
import AuthContext from "./shared/AuthContext";

export function Layout(props) {
  const { user } = useContext(AuthContext);
  return (
    <div className="layout pb-0 mb-0">
      <Navbar />
      <ModalAuth />
      <Outlet />
      <Footer />
    </div>
  );
}
