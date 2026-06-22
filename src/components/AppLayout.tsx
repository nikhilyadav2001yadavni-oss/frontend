import { Outlet } from "react-router";
import Footer from "./FooterBar";
import Header from "./Header";

export const AppLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};
