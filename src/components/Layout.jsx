import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar, Footer, ModalAuth, TopNavigation, BottomNavigation, BottomMenu } from "./";

export function Layout(props) {
  const [isBottomMenuVisible, setBottomMenuVisibility] = useState(false);

  const toggleBottomMenuVisibility = () => {
    setBottomMenuVisibility(!isBottomMenuVisible)
  };

  const closeBottomMenu = () => {
    setBottomMenuVisibility(false)
  };

  return (
    <div className="layout pb-0 mb-0">
      <Navbar toggleBottomMenuVisibility={toggleBottomMenuVisibility} />
      <ModalAuth />
      <Outlet />
      <Footer isVisible={isBottomMenuVisible} onClose={closeBottomMenu} />
    </div>
  );
}
