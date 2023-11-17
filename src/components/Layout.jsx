import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar, Footer, ModalAuth, TopNavigation, BottomNavigation, BottomMenu } from "./";
import { useMediaQuery } from "react-responsive";


export function Layout(props) {
  const isMobile = useMediaQuery({maxWidth: 767});

  const [isBottomMenuVisible, setBottomMenuVisibility] = useState(false);

  const toggleBottomMenuVisibility = () => {
    setBottomMenuVisibility(!isBottomMenuVisible)
  };

  const closeBottomMenu = () => {
    setBottomMenuVisibility(false)
  };

  return (
    <div className="layout pb-0 mb-0">
      {isMobile ? <TopNavigation toggleBottomMenuVisibility={toggleBottomMenuVisibility} /> : <Navbar /> }
      <ModalAuth />
      <Outlet />
      {isMobile ? <BottomNavigation /> : <Footer />}
      {isMobile && <BottomMenu isVisible={isBottomMenuVisible} onClose={closeBottomMenu} />}
    </div>
  );
}
